/**
 * LocalProgressRepository.ts
 *
 * Implementació local de ProgressRepository amb IndexedDB nativa (TEC-04, DAT-01).
 * Sense biblioteques de tercers.
 *
 * Esquema IndexedDB (versió 1):
 *   events      keyPath: event_id      — append-only
 *   cardState   keyPath: card_id       — projecció d'estats de targetes
 *   openErrors  keyPath: event_id      — projecció d'errors (error_logged/resolved)
 *   settings    keyPath: _key          — { _key:'singleton', ...AppSettings }
 *   meta        keyPath: _key          — { _key:'singleton', schema_version, device_id }
 */

import { openDb, idbRequest, StoreName } from './db';
import { ProgressRepository } from './ProgressRepository';
import {
  ProgressEvent,
  CardReviewedPayload,
  CardState,
  ReconstructedCardState,
  DbMeta,
  PersistedError,
  AppSettings,
  BackupFile,
  DeviceId,
  DEFAULT_SETTINGS,
  ErrorLoggedPayload,
  ErrorResolvedPayload,
} from '../types/persistence';
import {
  addLocalDays,
  createInitialSrsState,
  LocalDateString,
  MIN_EASE_FACTOR,
  scheduleCard,
  SrsCardState,
} from '../domain/srs/Scheduler';
import {
  ratingToCardLevel,
  reconstructCardState,
  resolveCardReviewDate,
} from '../domain/srs/reconstruct';

/** Versió d'esquema actual de la còpia de seguretat. */
const BACKUP_SCHEMA_VERSION = 1 as const;
/** Versió de migració de les projeccions SRS a `cardState`. */
export const SRS_PROJECTION_VERSION = 1 as const;
const SETTINGS_KEY = 'singleton';
const META_KEY = 'singleton';
let _initTail: Promise<void> = Promise.resolve();

/** Genera un UUID v4 simple (crypto.randomUUID si disponible, sinó Math.random). */
function generateUUID(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback per entorns sense crypto.randomUUID (p. ex. alguns entorns de test)
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

/** Valida en temps d'execució el payload d'un event `card_reviewed`. */
function assertValidCardReviewedPayload(
  payload: unknown,
  eventId: string
): asserts payload is CardReviewedPayload {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error(`L'event card_reviewed '${eventId}' no té un payload vàlid.`);
  }
  const p = payload as Record<string, unknown>;
  if (typeof p.card_id !== 'string' || p.card_id.trim().length === 0) {
    throw new Error(`L'event card_reviewed '${eventId}' no té un card_id vàlid.`);
  }
  if (p.rating !== 1 && p.rating !== 2 && p.rating !== 3 && p.rating !== 4) {
    throw new Error(
      `L'event card_reviewed '${eventId}' té un rating invàlid (${String(p.rating)}). Valors permesos: 1, 2, 3 o 4.`
    );
  }
}

/** Valida si un valor és una data local `YYYY-MM-DD` existent al calendari. */
function isValidLocalDate(value: unknown): value is LocalDateString {
  if (typeof value !== 'string') return false;
  try {
    addLocalDays(value, 0);
    return true;
  } catch {
    return false;
  }
}

/** Comprova que un objecte (potencialment llegit de IDB sense garanties de tipus) contingui tots els camps SRS vàlids i complets. */
export function hasCompleteSrsState(state: unknown): state is ReconstructedCardState {
  if (!state || typeof state !== 'object' || Array.isArray(state)) return false;
  const s = state as Record<string, unknown>;
  if (
    typeof s.repetitions !== 'number' ||
    !Number.isInteger(s.repetitions) ||
    s.repetitions < 0
  ) {
    return false;
  }
  if (
    typeof s.interval_days !== 'number' ||
    !Number.isInteger(s.interval_days) ||
    s.interval_days < 0
  ) {
    return false;
  }
  if (
    typeof s.ease_factor !== 'number' ||
    !Number.isFinite(s.ease_factor) ||
    s.ease_factor < MIN_EASE_FACTOR
  ) {
    return false;
  }
  if (
    typeof s.lapses !== 'number' ||
    !Number.isInteger(s.lapses) ||
    s.lapses < 0
  ) {
    return false;
  }
  if (s.due_date !== null && !isValidLocalDate(s.due_date)) {
    return false;
  }
  if (s.last_review_date !== null && !isValidLocalDate(s.last_review_date)) {
    return false;
  }
  if (
    s.last_day_outcome !== null &&
    s.last_day_outcome !== 'positive' &&
    s.last_day_outcome !== 'negative' &&
    s.last_day_outcome !== 'both'
  ) {
    return false;
  }
  return true;
}

/** Serialització canònica i determinista per comparar el contingut estructural de dos events. */
function canonicalizeValue(value: unknown): string {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => (item === undefined ? 'null' : canonicalizeValue(item))).join(',')}]`;
  }
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj)
    .filter((k) => obj[k] !== undefined)
    .sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalizeValue(obj[k])}`).join(',')}}`;
}

function areEventsEqual(a: ProgressEvent, b: ProgressEvent): boolean {
  return canonicalizeValue(a) === canonicalizeValue(b);
}

/** Reconstrueix la projecció `PersistedError` d'un error a partir de l'historial combinat. */
function reconstructErrorProjection(
  errorId: string,
  events: readonly ProgressEvent[]
): PersistedError | null {
  const loggedEvent = events.find(
    (ev) => ev.event_type === 'error_logged' && ev.event_id === errorId
  );
  if (!loggedEvent) {
    return null;
  }

  const loggedTs = Date.parse(loggedEvent.timestamp);
  const payload = loggedEvent.payload as ErrorLoggedPayload;
  const resolvedEvents = events
    .filter(
      (ev) =>
        ev.event_type === 'error_resolved' &&
        (ev.payload as ErrorResolvedPayload | undefined)?.error_event_id === errorId &&
        Date.parse(ev.timestamp) >= loggedTs
    )
    .sort((a, b) => {
      const tsDiff = Date.parse(a.timestamp) - Date.parse(b.timestamp);
      if (tsDiff !== 0) return tsDiff;
      if (a.event_id < b.event_id) return -1;
      if (a.event_id > b.event_id) return 1;
      return 0;
    });

  const latestResolved =
    resolvedEvents.length > 0 ? resolvedEvents[resolvedEvents.length - 1] : null;

  return {
    event_id: loggedEvent.event_id,
    rule_id: payload.rule_id,
    subject: payload.subject,
    error_type: payload.error_type,
    title: payload.title,
    note: payload.note,
    logged_at: loggedEvent.timestamp,
    resolved: latestResolved !== null,
    resolved_at: latestResolved !== null ? latestResolved.timestamp : null,
  };
}

export class LocalProgressRepository implements ProgressRepository {
  // ── Inicialització ──────────────────────────────────────────────────────────

  /**
   * Inicialitza la BD: crea la clau `meta` i `settings` si no existeixen i executa
   * la migració històrica SRS si cal. Serialitza crides concurrents per evitar
   * obrir múltiples connexions abans que `openDb()` desi la referència compartida.
   */
  async init(): Promise<void> {
    const run = _initTail.then(() => this._doInit());
    _initTail = run.catch(() => {});
    return run;
  }

  private async _doInit(): Promise<void> {
    const db = await openDb();

    // Comprova si ja hi ha meta
    const existingMeta = await idbRequest(
      db.transaction('meta', 'readonly').objectStore('meta').get(META_KEY)
    );

    if (!existingMeta) {
      const device_id: DeviceId = generateUUID();
      await this._putSingletonTx(db, 'meta', {
        _key: META_KEY,
        schema_version: BACKUP_SCHEMA_VERSION,
        device_id,
      });
    }

    // Comprova si ja hi ha settings
    const existingSettings = await idbRequest(
      db.transaction('settings', 'readonly').objectStore('settings').get(SETTINGS_KEY)
    );

    if (!existingSettings) {
      await this._putSingletonTx(db, 'settings', {
        _key: SETTINGS_KEY,
        ...DEFAULT_SETTINGS,
      });
    }

    await this._migrateSrsProjectionsIfNeeded(db);
  }

  /**
   * Executa la migració històrica única de projeccions SRS dins d'una única
   * transacció `readwrite` sobre `meta`, `events` i `cardState` (sense `await`
   * intermedios), garantint atomicidad i absència de curses entre pestanyes.
   */
  private async _migrateSrsProjectionsIfNeeded(db: IDBDatabase): Promise<void> {
    const metaRead = await idbRequest<(DbMeta & { _key: string }) | undefined>(
      db.transaction('meta', 'readonly').objectStore('meta').get(META_KEY)
    );
    if (
      metaRead?.srs_projection_version !== undefined &&
      metaRead.srs_projection_version >= SRS_PROJECTION_VERSION
    ) {
      return;
    }

    const tx = db.transaction(['meta', 'events', 'cardState'], 'readwrite');
    let capturedError: unknown = null;
    const done = this._awaitTx(tx, () => capturedError);

    const metaStore = tx.objectStore('meta');
    const eventsStore = tx.objectStore('events');
    const cardStore = tx.objectStore('cardState');

    const metaReq = metaStore.get(META_KEY);
    metaReq.onsuccess = () => {
      const currentMeta = metaReq.result as (DbMeta & { _key: string }) | undefined;
      if (
        currentMeta?.srs_projection_version !== undefined &&
        currentMeta.srs_projection_version >= SRS_PROJECTION_VERSION
      ) {
        return;
      }

      let allEvents: ProgressEvent[] | null = null;
      let allCards: unknown[] | null = null;

      const tryApplyMigration = () => {
        if (allEvents === null || allCards === null) return;
        try {
          const eventsByCard = new Map<string, ProgressEvent[]>();
          for (const ev of allEvents) {
            if (ev.event_type === 'card_reviewed') {
              const cardId = (ev.payload as { card_id?: unknown } | null)?.card_id;
              if (typeof cardId === 'string' && cardId.length > 0) {
                let list = eventsByCard.get(cardId);
                if (!list) {
                  list = [];
                  eventsByCard.set(cardId, list);
                }
                list.push(ev);
              }
            }
          }

          // Reconstrueix totes les targetes amb historial card_reviewed
          // (tant incompletes com sense projecció prèvia).
          for (const [cardId, cardEvents] of eventsByCard.entries()) {
            const reconstructed = reconstructCardState(cardId, cardEvents);
            cardStore.put(reconstructed);
          }

          // Completa registres orfes en cardState sense events associats.
          for (const rawCard of allCards) {
            // Cada registre pot ser un estat antic de IDB sense camps SRS complets.
            // Accedim amb seguretat als camps mínims necessaris.
            const r = rawCard as Record<string, unknown>;
            const cardId = typeof r.card_id === 'string' ? r.card_id : undefined;
            if (!cardId) continue;
            if (eventsByCard.has(cardId)) continue;
            if (!hasCompleteSrsState(rawCard)) {
              const completedOrphan: CardState = {
                ...createInitialSrsState(),
                card_id: cardId,
                level: (r.level as CardState['level']) ?? 'nova',
                last_reviewed_at: typeof r.last_reviewed_at === 'string' ? r.last_reviewed_at : null,
                review_count: typeof r.review_count === 'number' ? r.review_count : 0,
              };
              cardStore.put(completedOrphan);
            }
          }

          const updatedMeta: DbMeta & { _key: string } = {
            _key: META_KEY,
            schema_version: currentMeta?.schema_version ?? BACKUP_SCHEMA_VERSION,
            device_id: currentMeta?.device_id ?? generateUUID(),
            srs_projection_version: SRS_PROJECTION_VERSION,
          };
          metaStore.put(updatedMeta);
        } catch (err) {
          capturedError = err;
          tx.abort();
        }
      };

      const eventsReq = eventsStore.getAll();
      eventsReq.onsuccess = () => {
        allEvents = eventsReq.result as ProgressEvent[];
        tryApplyMigration();
      };

      const cardsReq = cardStore.getAll();
      cardsReq.onsuccess = () => {
        allCards = cardsReq.result as unknown[];
        tryApplyMigration();
      };
    };

    return done;
  }

  /** Espera la finalització d'una transacció IndexedDB gestionant complete, error i abort de forma única. */
  private _awaitTx(
    tx: IDBTransaction,
    getCapturedError?: () => unknown
  ): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      let settled = false;
      const settle = (fn: () => void) => {
        if (settled) return;
        settled = true;
        fn();
      };
      tx.oncomplete = () => settle(resolve);
      tx.onerror = () =>
        settle(() =>
          reject(
            getCapturedError?.() ??
              tx.error ??
              new Error('Error en la transacció IndexedDB.')
          )
        );
      tx.onabort = () =>
        settle(() =>
          reject(
            getCapturedError?.() ??
              tx.error ??
              new Error('Transacció IndexedDB avortada.')
          )
        );
    });
  }

  private async _putSingletonTx(
    db: IDBDatabase,
    store: StoreName,
    value: object
  ): Promise<void> {
    const tx = db.transaction(store, 'readwrite');
    const done = this._awaitTx(tx);
    tx.objectStore(store).put(value);
    return done;
  }

  // ── Meta (device_id) ────────────────────────────────────────────────────────

  async getDeviceId(): Promise<DeviceId> {
    const db = await openDb();
    const meta = await idbRequest<{ _key: string; device_id: string } | undefined>(
      db.transaction('meta', 'readonly').objectStore('meta').get(META_KEY)
    );
    return meta?.device_id ?? 'unknown';
  }

  // ── Events ──────────────────────────────────────────────────────────────────

  async appendEvent(event: ProgressEvent): Promise<void> {
    if (event.event_type === 'card_reviewed') {
      assertValidCardReviewedPayload(event.payload, event.event_id);
    }

    const db = await openDb();

    // Comprova idempotència
    const existing = await idbRequest(
      db.transaction('events', 'readonly').objectStore('events').get(event.event_id)
    );
    if (existing) return; // ja existeix, no fem res

    // Escriu l'event i actualitza les projeccions en la mateixa transacció
    const stores: StoreName[] = ['events', 'cardState', 'openErrors'];
    const tx = db.transaction(stores, 'readwrite');
    const done = this._awaitTx(tx);

    try {
      tx.objectStore('events').add(event);
      this._applyProjection(tx, event);
    } catch (err) {
      done.catch(() => {});
      tx.abort();
      throw err;
    }

    return done;
  }

  /** Actualitza les projeccions (cardState, openErrors) per a un event donat. */
  private _applyProjection(tx: IDBTransaction, event: ProgressEvent): void {
    if (event.event_type === 'card_reviewed') {
      const payload = event.payload as import('../types/persistence').CardReviewedPayload;
      const cardStore = tx.objectStore('cardState');

      // Llegeix l'estat actual i l'actualitza amb el motor SRS
      const getReq = cardStore.get(payload.card_id);
      getReq.onsuccess = () => {
        const current: CardState | undefined = getReq.result;
        const currentSrs: SrsCardState =
          current !== undefined && hasCompleteSrsState(current)
            ? {
                repetitions: current.repetitions,
                interval_days: current.interval_days,
                ease_factor: current.ease_factor,
                lapses: current.lapses,
                due_date: current.due_date,
                last_review_date: current.last_review_date,
                last_day_outcome: current.last_day_outcome,
              }
            : createInitialSrsState();

        const reviewDate = resolveCardReviewDate(event);
        const nextSrs = scheduleCard(currentSrs, payload.rating, reviewDate);

        const updated: CardState = {
          card_id: payload.card_id,
          level: ratingToCardLevel(payload.rating),
          last_reviewed_at: event.timestamp,
          review_count: (current?.review_count ?? 0) + 1,
          ...nextSrs,
        };
        cardStore.put(updated);
      };
    }

    if (event.event_type === 'error_logged') {
      const payload = event.payload as import('../types/persistence').ErrorLoggedPayload;
      const errStore = tx.objectStore('openErrors');
      const newError: PersistedError = {
        event_id: event.event_id,
        rule_id: payload.rule_id,
        subject: payload.subject,
        error_type: payload.error_type,
        title: payload.title,
        note: payload.note,
        logged_at: event.timestamp,
        resolved: false,
        resolved_at: null,
      };
      errStore.put(newError);
    }

    if (event.event_type === 'error_resolved') {
      const payload = event.payload as import('../types/persistence').ErrorResolvedPayload;
      const errStore = tx.objectStore('openErrors');

      const getReq = errStore.get(payload.error_event_id);
      getReq.onsuccess = () => {
        if (getReq.result) {
          errStore.put({
            ...getReq.result,
            resolved: true,
            resolved_at: event.timestamp,
          });
        }
      };
    }
  }

  async listEvents(since?: string): Promise<ProgressEvent[]> {
    const db = await openDb();
    const all = await idbRequest<ProgressEvent[]>(
      db.transaction('events', 'readonly').objectStore('events').getAll()
    );
    const sorted = all.sort((a, b) => a.timestamp.localeCompare(b.timestamp));
    if (!since) return sorted;
    return sorted.filter((e) => e.timestamp > since);
  }

  // ── Targetes ────────────────────────────────────────────────────────────────

  async getCardState(cardId: string): Promise<CardState | null> {
    const db = await openDb();
    const result = await idbRequest<CardState | undefined>(
      db.transaction('cardState', 'readonly').objectStore('cardState').get(cardId)
    );
    return result ?? null;
  }

  async upsertCardState(state: CardState): Promise<void> {
    const { card_id } = state;
    if (!hasCompleteSrsState(state)) {
      throw new Error(
        `upsertCardState: l'estat de la targeta '${card_id}' no conté tots els camps SRS vàlids.`
      );
    }
    const db = await openDb();
    const tx = db.transaction('cardState', 'readwrite');
    const done = this._awaitTx(tx);
    tx.objectStore('cardState').put(state);
    return done;
  }

  async listCardStates(): Promise<CardState[]> {
    const db = await openDb();
    return idbRequest<CardState[]>(
      db.transaction('cardState', 'readonly').objectStore('cardState').getAll()
    );
  }

  async listDueCardStates(today: LocalDateString): Promise<CardState[]> {
    // Valida la data local; addLocalDays llança si el format o la data és invàlid.
    addLocalDays(today, 0);
    const db = await openDb();
    const all = await idbRequest<CardState[]>(
      db.transaction('cardState', 'readonly').objectStore('cardState').getAll()
    );
    return all
      .filter(
        (state) =>
          hasCompleteSrsState(state) &&
          typeof state.due_date === 'string' &&
          state.due_date <= today
      )
      .sort((a, b) => {
        // Ambdós due_date són strings (garantit pel filtre anterior)
        const dateDiff = (a.due_date as string).localeCompare(b.due_date as string);
        if (dateDiff !== 0) return dateDiff;
        return a.card_id < b.card_id ? -1 : a.card_id > b.card_id ? 1 : 0;
      });
  }

  // ── Errors ──────────────────────────────────────────────────────────────────

  async listErrors(): Promise<PersistedError[]> {
    const db = await openDb();
    const all = await idbRequest<PersistedError[]>(
      db.transaction('openErrors', 'readonly').objectStore('openErrors').getAll()
    );
    // Ordenats per data descendent (més recents primer)
    return all.sort((a, b) => b.logged_at.localeCompare(a.logged_at));
  }

  async upsertError(error: PersistedError): Promise<void> {
    const db = await openDb();
    const tx = db.transaction('openErrors', 'readwrite');
    const done = this._awaitTx(tx);
    tx.objectStore('openErrors').put(error);
    return done;
  }

  // ── Configuració ────────────────────────────────────────────────────────────

  async getSettings(): Promise<AppSettings> {
    const db = await openDb();
    const record = await idbRequest<({ _key: string } & AppSettings) | undefined>(
      db.transaction('settings', 'readonly').objectStore('settings').get(SETTINGS_KEY)
    );
    if (!record) return { ...DEFAULT_SETTINGS };
    const { _key: _, ...settings } = record;
    return settings as AppSettings;
  }

  async updateSettings(settings: AppSettings): Promise<void> {
    const db = await openDb();
    const tx = db.transaction('settings', 'readwrite');
    const done = this._awaitTx(tx);
    tx.objectStore('settings').put({ _key: SETTINGS_KEY, ...settings });
    return done;
  }

  // ── Exportació i importació (DAT-02) ─────────────────────────────────────

  async exportAll(): Promise<BackupFile> {
    const [events, settings, device_id] = await Promise.all([
      this.listEvents(),
      this.getSettings(),
      this.getDeviceId(),
    ]);

    return {
      schema_version: BACKUP_SCHEMA_VERSION,
      app: 'Nivell PAU 2027',
      exported_at: new Date().toISOString(),
      device_id,
      events,
      settings,
    };
  }

  async importAll(rawBackup: unknown): Promise<{ imported: number; skipped: number }> {
    // ── Validació ────────────────────────────────────────────────────────────
    // La validació es fa COMPLETAMENT abans de tocar la BD.
    // Si falla qualsevol comprovació, es llança un error i NO es modifica res.

    if (!rawBackup || typeof rawBackup !== 'object' || Array.isArray(rawBackup)) {
      throw new Error('El fitxer no conté un objecte JSON vàlid.');
    }

    const backup = rawBackup as Record<string, unknown>;

    if (backup.schema_version !== BACKUP_SCHEMA_VERSION) {
      throw new Error(
        `Versió d'esquema desconeguda (${String(backup.schema_version)}). ` +
        `Aquesta aplicació suporta la versió ${BACKUP_SCHEMA_VERSION}.`
      );
    }

    if (backup.app !== 'Nivell PAU 2027') {
      throw new Error(
        "El fitxer no correspon a una còpia de seguretat de Nivell PAU 2027."
      );
    }

    const hasEvents = Array.isArray(backup.events);
    const hasLegacyErrors = Array.isArray(backup.errors);

    if (!hasEvents && !hasLegacyErrors) {
      throw new Error("El fitxer ha de contenir un array 'events' (o 'errors' del format anterior).");
    }

    const VALID_EVENT_TYPES = new Set([
      'card_reviewed',
      'error_logged',
      'error_resolved',
      'session_completed',
      'settings_changed',
    ]);

    const normalizedEvents: ProgressEvent[] = [];

    if (hasEvents) {
      const eventsArr = backup.events as unknown[];
      for (let i = 0; i < eventsArr.length; i++) {
        const ev = eventsArr[i] as Record<string, unknown> | null;
        if (!ev || typeof ev !== 'object') {
          throw new Error(`L'event a la posició ${i} no és un objecte vàlid.`);
        }
        if (typeof ev.event_id !== 'string' || !ev.event_id) {
          throw new Error(`L'event a la posició ${i} no té event_id vàlid.`);
        }
        if (typeof ev.timestamp !== 'string' || !ev.timestamp || Number.isNaN(Date.parse(ev.timestamp))) {
          throw new Error(`L'event '${ev.event_id}' no té timestamp vàlid.`);
        }
        if (typeof ev.event_type !== 'string' || !VALID_EVENT_TYPES.has(ev.event_type)) {
          throw new Error(`L'event '${ev.event_id}' no té un event_type vàlid.`);
        }
        if (!ev.payload || typeof ev.payload !== 'object') {
          throw new Error(`L'event '${ev.event_id}' no té payload vàlid.`);
        }
        if (ev.event_type === 'card_reviewed') {
          assertValidCardReviewedPayload(ev.payload, ev.event_id);
        }
        normalizedEvents.push(ev as unknown as ProgressEvent);
      }
    } else if (hasLegacyErrors) {
      // Compatibilitat amb còpies de seguretat de l'hito 1 ({ errors: ErrorLogEntry[] })
      const deviceId = await this.getDeviceId();
      const legacyArr = backup.errors as unknown[];
      for (let i = 0; i < legacyArr.length; i++) {
        const err = legacyArr[i] as Record<string, unknown> | null;
        if (!err || typeof err !== 'object') {
          throw new Error(`L'error a la posició ${i} no és un objecte vàlid.`);
        }
        if (typeof err.id !== 'string' || !err.id || typeof err.title !== 'string' || typeof err.rule_id !== 'string') {
          throw new Error(`L'error a la posició ${i} no té els camps obligatoris (id, rule_id, title).`);
        }
        const ts = typeof err.timestamp === 'string' && err.timestamp
          ? new Date(err.timestamp.replace(' ', 'T')).toISOString()
          : new Date().toISOString();
        const subject = err.subject === 'BIOLOGIA' || err.subject === 'MATEMATIQUES' ? err.subject : 'QUIMICA';
        const validTypes = ['concepte', 'calcul', 'unitats', 'formulacio', 'terminologia', 'lectura_dades'];
        const errorType = validTypes.includes(String(err.error_type))
          ? (err.error_type as ErrorLoggedPayload['error_type'])
          : 'concepte';

        const logEventId = `legacy-${err.id}`;
        normalizedEvents.push({
          event_id: logEventId,
          device_id: deviceId,
          timestamp: ts,
          schema_version: 1,
          event_type: 'error_logged',
          payload: {
            rule_id: err.rule_id,
            subject,
            error_type: errorType,
            title: err.title,
            note: typeof err.note === 'string' ? err.note : '',
          } satisfies ErrorLoggedPayload,
        });

        if (err.resolved === true) {
          normalizedEvents.push({
            event_id: `legacy-resolved-${err.id}`,
            device_id: deviceId,
            timestamp: ts,
            schema_version: 1,
            event_type: 'error_resolved',
            payload: {
              error_event_id: logEventId,
            } satisfies ErrorResolvedPayload,
          });
        }
      }
    }

    if (backup.settings !== undefined && (backup.settings === null || typeof backup.settings !== 'object' || Array.isArray(backup.settings))) {
      throw new Error("El camp 'settings' ha de ser un objecte o estar absent.");
    }

    // ── Deduplicació i conflictes dins del propi backup ──────────────────────
    let skipped = 0;
    const dedupedBackupEvents: ProgressEvent[] = [];
    const seenInBackup = new Map<string, ProgressEvent>();

    for (const ev of normalizedEvents) {
      const prev = seenInBackup.get(ev.event_id);
      if (prev) {
        if (!areEventsEqual(prev, ev)) {
          throw new Error(
            `Conflicte dins la còpia de seguretat per a l'event '${ev.event_id}': contingut diferent.`
          );
        }
        skipped++;
        continue;
      }
      seenInBackup.set(ev.event_id, ev);
      dedupedBackupEvents.push(ev);
    }

    // ── Importació atòmica en una única transacció readwrite ──────────────────
    const db = await openDb();
    const tx = db.transaction(['events', 'cardState', 'openErrors', 'settings'], 'readwrite');
    let capturedError: unknown = null;
    const done = this._awaitTx(tx, () => capturedError);

    const eventsStore = tx.objectStore('events');
    const cardStore = tx.objectStore('cardState');
    const errStore = tx.objectStore('openErrors');
    const settingsStore = tx.objectStore('settings');

    const hasIncomingSettings = Boolean(backup.settings && typeof backup.settings === 'object');
    let existingEvents: ProgressEvent[] | null = null;
    let existingSettingsRecord: ({ _key: string } & AppSettings) | undefined | null =
      hasIncomingSettings ? null : undefined;
    let imported = 0;

    const tryCommitImport = () => {
      if (existingEvents === null || (hasIncomingSettings && existingSettingsRecord === null)) {
        return;
      }

      try {
        const existingById = new Map<string, ProgressEvent>();
        for (const ev of existingEvents) {
          existingById.set(ev.event_id, ev);
        }

        const newEventsToInsert: ProgressEvent[] = [];
        for (const ev of dedupedBackupEvents) {
          const existingEv = existingById.get(ev.event_id);
          if (existingEv) {
            if (!areEventsEqual(existingEv, ev)) {
              throw new Error(
                `Conflicte amb les dades del dispositiu per a l'event '${ev.event_id}': contingut diferent.`
              );
            }
            skipped++;
            continue;
          }
          newEventsToInsert.push(ev);
        }

        const affectedCardIds = new Set<string>();
        const affectedErrorIds = new Set<string>();

        for (const ev of newEventsToInsert) {
          if (ev.event_type === 'card_reviewed') {
            const cardId = (ev.payload as CardReviewedPayload).card_id;
            affectedCardIds.add(cardId);
          } else if (ev.event_type === 'error_logged') {
            affectedErrorIds.add(ev.event_id);
          } else if (ev.event_type === 'error_resolved') {
            const errId = (ev.payload as ErrorResolvedPayload).error_event_id;
            affectedErrorIds.add(errId);
          }
        }

        const combinedEvents = [...existingEvents, ...newEventsToInsert];

        // Agrupa i reconstrueix totes les targetes afectades sobre l'historial combinat
        const reconstructedCards: CardState[] = [];
        if (affectedCardIds.size > 0) {
          const eventsByCard = new Map<string, ProgressEvent[]>();
          for (const ev of combinedEvents) {
            if (ev.event_type === 'card_reviewed') {
              const cardId = (ev.payload as CardReviewedPayload | undefined)?.card_id;
              if (cardId && affectedCardIds.has(cardId)) {
                let list = eventsByCard.get(cardId);
                if (!list) {
                  list = [];
                  eventsByCard.set(cardId, list);
                }
                list.push(ev);
              }
            }
          }

          for (const cardId of affectedCardIds) {
            const cardEvents = eventsByCard.get(cardId) ?? [];
            reconstructedCards.push(reconstructCardState(cardId, cardEvents));
          }
        }

        // Reconstrueix els errors afectats sobre l'historial combinat
        const reconstructedErrors: PersistedError[] = [];
        if (affectedErrorIds.size > 0) {
          const eventsByError = new Map<string, ProgressEvent[]>();
          for (const ev of combinedEvents) {
            if (ev.event_type === 'error_logged' && affectedErrorIds.has(ev.event_id)) {
              let list = eventsByError.get(ev.event_id);
              if (!list) {
                list = [];
                eventsByError.set(ev.event_id, list);
              }
              list.push(ev);
            } else if (ev.event_type === 'error_resolved') {
              const errId = (ev.payload as ErrorResolvedPayload | undefined)?.error_event_id;
              if (errId && affectedErrorIds.has(errId)) {
                let list = eventsByError.get(errId);
                if (!list) {
                  list = [];
                  eventsByError.set(errId, list);
                }
                list.push(ev);
              }
            }
          }

          for (const errorId of affectedErrorIds) {
            const errProjection = reconstructErrorProjection(
              errorId,
              eventsByError.get(errorId) ?? []
            );
            if (errProjection) {
              reconstructedErrors.push(errProjection);
            }
          }
        }

        // Totes les validacions i reconstruccions han tingut èxit: escrivim atòmicament
        for (const ev of newEventsToInsert) {
          eventsStore.add(ev);
        }
        for (const card of reconstructedCards) {
          cardStore.put(card);
        }
        for (const err of reconstructedErrors) {
          errStore.put(err);
        }

        if (hasIncomingSettings) {
          const s = backup.settings as Partial<AppSettings>;
          const baseSettings: AppSettings = existingSettingsRecord
            ? {
                weeklyHoursTarget: existingSettingsRecord.weeklyHoursTarget,
                examYear: existingSettingsRecord.examYear,
                ...(existingSettingsRecord.planner ? { planner: existingSettingsRecord.planner } : {}),
              }
            : { ...DEFAULT_SETTINGS };
          const plannerToSave =
            s.planner && typeof s.planner === 'object' ? s.planner : baseSettings.planner;
          settingsStore.put({
            _key: SETTINGS_KEY,
            weeklyHoursTarget:
              typeof s.weeklyHoursTarget === 'number'
                ? s.weeklyHoursTarget
                : baseSettings.weeklyHoursTarget,
            examYear:
              typeof s.examYear === 'number' ? s.examYear : baseSettings.examYear,
            ...(plannerToSave ? { planner: plannerToSave } : {}),
          });
        }

        imported = newEventsToInsert.length;
      } catch (err) {
        capturedError = err;
        tx.abort();
      }
    };

    const eventsReq = eventsStore.getAll();
    eventsReq.onsuccess = () => {
      existingEvents = eventsReq.result as ProgressEvent[];
      tryCommitImport();
    };

    if (hasIncomingSettings) {
      const settingsReq = settingsStore.get(SETTINGS_KEY);
      settingsReq.onsuccess = () => {
        existingSettingsRecord = settingsReq.result as
          | ({ _key: string } & AppSettings)
          | undefined;
        tryCommitImport();
      };
    }

    await done;
    return { imported, skipped };
  }
}

/** Instància singleton del repositori local. */
export const localRepo = new LocalProgressRepository();
