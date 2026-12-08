import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  LocalProgressRepository,
  SRS_PROJECTION_VERSION,
  hasCompleteSrsState,
} from '../LocalProgressRepository';
import { closeDb, deleteDb, openDb } from '../db';
import {
  recordCardReview,
  recordErrorLogged,
  recordErrorResolved,
  recordSessionCompleted,
} from '../eventFactory';
import { DEFAULT_SETTINGS, CardReviewedPayload, CardState, DbMeta, ProgressEvent } from '../../types/persistence';
import { addLocalDays, formatLocalDate, LocalDateString, SrsCardState } from '../../domain/srs/Scheduler';
import { reconstructCardState } from '../../domain/srs/reconstruct';

describe('LocalProgressRepository (IndexedDB)', () => {
  let repo: LocalProgressRepository;

  beforeEach(async () => {
    await deleteDb();
    repo = new LocalProgressRepository();
    await repo.init();
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await deleteDb();
  });

  it('no guarda dades DEMO automàticament en inicialitzar', async () => {
    const [events, errors, cardStates, settings] = await Promise.all([
      repo.listEvents(),
      repo.listErrors(),
      repo.listCardStates(),
      repo.getSettings(),
    ]);

    expect(events).toEqual([]);
    expect(errors).toEqual([]);
    expect(cardStates).toEqual([]);
    expect(settings).toEqual(DEFAULT_SETTINGS);
  });

  it('crea, guarda i recupera registres (error, targeta, sessió) després de tancar i reobrir la BD', async () => {
    const errorId = await recordErrorLogged({
      rule_id: 'QUI-B1-LEWIS',
      subject: 'QUIMICA',
      error_type: 'concepte',
      title: 'Parells solitaris omesos',
      note: 'Aigua sense parells a O',
    });

    await recordCardReview({
      card_id: 'CARD-QUI-001',
      content_version: '1.0',
      rating: 3,
    });

    await recordSessionCompleted({
      session_type: 'micro_5',
      duration_minutes: 5,
      items_worked: 4,
    });

    // Simula tancar i tornar a obrir l'aplicació (recàrrega de pàgina)
    closeDb();
    const reopenedRepo = new LocalProgressRepository();
    await reopenedRepo.init();

    const errors = await reopenedRepo.listErrors();
    expect(errors).toHaveLength(1);
    expect(errors[0].event_id).toBe(errorId);
    expect(errors[0].title).toBe('Parells solitaris omesos');
    expect(errors[0].resolved).toBe(false);

    const cardState = await reopenedRepo.getCardState('CARD-QUI-001');
    expect(cardState).not.toBeNull();
    expect(cardState?.level).toBe('be');
    expect(cardState?.review_count).toBe(1);

    const events = await reopenedRepo.listEvents();
    expect(events).toHaveLength(3);
  });

  it('actualitza registres existents (resoldre error, nou repàs de targeta, configuració)', async () => {
    const errorId = await recordErrorLogged({
      rule_id: 'BIO-X-PEDIGRI',
      subject: 'BIOLOGIA',
      error_type: 'lectura_dades',
      title: 'Herència lligada al sexe',
      note: '',
    });

    await recordErrorResolved(errorId);
    await recordCardReview({ card_id: 'CARD-BIO-001', content_version: '1.0', rating: 2 });
    await recordCardReview({ card_id: 'CARD-BIO-001', content_version: '1.0', rating: 4 });
    await repo.updateSettings({ weeklyHoursTarget: 6, examYear: 2027 });

    closeDb();
    const reopened = new LocalProgressRepository();
    await reopened.init();

    const errors = await reopened.listErrors();
    expect(errors[0].resolved).toBe(true);
    expect(errors[0].resolved_at).not.toBeNull();

    const card = await reopened.getCardState('CARD-BIO-001');
    expect(card?.level).toBe('facil');
    expect(card?.review_count).toBe(2);

    const settings = await reopened.getSettings();
    expect(settings.weeklyHoursTarget).toBe(6);
  });

  it('exporta còpia de seguretat amb les dades persistides i la reimporta de forma idempotent', async () => {
    await recordErrorLogged({
      rule_id: 'QUI-B2-TERMOQ',
      subject: 'QUIMICA',
      error_type: 'unitats',
      title: 'kJ vs J',
      note: 'Convertir ΔS',
    });
    await repo.updateSettings({ weeklyHoursTarget: 4, examYear: 2027 });

    const backup = await repo.exportAll();
    expect(backup.schema_version).toBe(1);
    expect(backup.app).toBe('Nivell PAU 2027');
    expect(backup.events).toHaveLength(1);
    expect(backup.settings.weeklyHoursTarget).toBe(4);

    // Esborra la BD i importa la còpia
    await deleteDb();
    const freshRepo = new LocalProgressRepository();
    await freshRepo.init();

    const firstImport = await freshRepo.importAll(backup);
    expect(firstImport).toEqual({ imported: 1, skipped: 0 });

    // Re-importar la mateixa còpia ha de ser idempotent
    const secondImport = await freshRepo.importAll(backup);
    expect(secondImport).toEqual({ imported: 0, skipped: 1 });

    // Simula recàrrega després d'importar
    closeDb();
    const afterReload = new LocalProgressRepository();
    await afterReload.init();

    const errors = await afterReload.listErrors();
    expect(errors).toHaveLength(1);
    expect(errors[0].title).toBe('kJ vs J');

    const settings = await afterReload.getSettings();
    expect(settings.weeklyHoursTarget).toBe(4);
  });

  it('manté compatibilitat amb còpies de seguretat del format anterior (errors)', async () => {
    const legacyBackup = {
      schema_version: 1,
      app: 'Nivell PAU 2027',
      exported_at: '2026-11-29T10:00:00.000Z',
      errors: [
        {
          id: 'ERR-001',
          rule_id: 'QUI-B1-LEWIS',
          subject: 'QUIMICA',
          error_type: 'concepte',
          title: 'Error antic importat',
          note: 'Nota antiga',
          timestamp: '2026-11-28 17:30',
          resolved: true,
        },
      ],
    };

    const result = await repo.importAll(legacyBackup);
    expect(result.imported).toBe(2); // error_logged + error_resolved

    const errors = await repo.listErrors();
    expect(errors).toHaveLength(1);
    expect(errors[0].title).toBe('Error antic importat');
    expect(errors[0].resolved).toBe(true);
  });

  it('rebutja còpies corruptes o invàlides sense esborrar ni modificar les dades existents', async () => {
    await recordErrorLogged({
      rule_id: 'QUI-FORM-ORG',
      subject: 'QUIMICA',
      error_type: 'formulacio',
      title: 'Dada existent protegida',
      note: '',
    });

    await expect(repo.importAll(null)).rejects.toThrow();
    await expect(repo.importAll({ schema_version: 99, app: 'Nivell PAU 2027', events: [] })).rejects.toThrow();
    await expect(repo.importAll({ schema_version: 1, app: 'Altra App', events: [] })).rejects.toThrow();
    await expect(
      repo.importAll({
        schema_version: 1,
        app: 'Nivell PAU 2027',
        events: [{ event_id: 'bad' }],
      })
    ).rejects.toThrow();

    // Les dades existents continuen intactes
    const errors = await repo.listErrors();
    expect(errors).toHaveLength(1);
    expect(errors[0].title).toBe('Dada existent protegida');
  });

  it('recordCardReview afegeix review_date coherent amb timestamp i inicialitza tots els camps SRS', async () => {
    await recordCardReview({
      card_id: 'CARD-SRS-001',
      content_version: '1.0',
      rating: 3, // Bé -> q=4
    });

    const events = await repo.listEvents();
    expect(events).toHaveLength(1);
    const ev = events[0];
    const payload = ev.payload as CardReviewedPayload;
    expect(payload.review_date).toBe(formatLocalDate(new Date(ev.timestamp)));

    const expectedDue = addLocalDays(payload.review_date!, 1);
    const card = await repo.getCardState('CARD-SRS-001');
    expect(card).not.toBeNull();
    expect(card).toMatchObject({
      card_id: 'CARD-SRS-001',
      level: 'be',
      review_count: 1,
      repetitions: 1,
      interval_days: 1,
      ease_factor: 2.5,
      lapses: 0,
      due_date: expectedDue,
      last_review_date: payload.review_date,
      last_day_outcome: 'positive',
    });
  });

  it('calcula el segon encert (6 dies) i els repassos anticipats des de la data real del repàs', async () => {
    const ev1: ProgressEvent = {
      event_id: 'srs-ev-1',
      device_id: 'dev-1',
      timestamp: '2026-11-01T10:00:00.000Z',
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: 'CARD-SRS-002',
        content_version: '1.0',
        rating: 3,
        review_date: '2026-11-01',
      },
    };
    const ev2: ProgressEvent = {
      event_id: 'srs-ev-2',
      device_id: 'dev-1',
      timestamp: '2026-11-02T10:00:00.000Z',
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: 'CARD-SRS-002',
        content_version: '1.0',
        rating: 3,
        review_date: '2026-11-02',
      },
    };
    // Repàs anticipat abans del 2026-11-08 (due_date): el 2026-11-05
    const ev3: ProgressEvent = {
      event_id: 'srs-ev-3',
      device_id: 'dev-1',
      timestamp: '2026-11-05T10:00:00.000Z',
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: 'CARD-SRS-002',
        content_version: '1.0',
        rating: 4, // Fàcil -> q=5, EF = 2.6
        review_date: '2026-11-05',
      },
    };

    await repo.appendEvent(ev1);
    await repo.appendEvent(ev2);
    let state = await repo.getCardState('CARD-SRS-002');
    expect(state?.repetitions).toBe(2);
    expect(state?.interval_days).toBe(6);
    expect(state?.due_date).toBe('2026-11-08');

    await repo.appendEvent(ev3);
    state = await repo.getCardState('CARD-SRS-002');
    expect(state?.repetitions).toBe(3);
    expect(state?.ease_factor).toBe(2.6);
    expect(state?.interval_days).toBe(16); // round(6 * 2.6) = 16
    expect(state?.due_date).toBe('2026-11-21'); // 2026-11-05 + 16 dies
    expect(state?.review_count).toBe(3);
  });

  it('respecta les regles intradiàries i manté la idempotència davant events duplicats', async () => {
    const ev1: ProgressEvent = {
      event_id: 'dup-ev-1',
      device_id: 'dev-1',
      timestamp: '2026-11-10T09:00:00.000Z',
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: 'CARD-SRS-003',
        content_version: '1.0',
        rating: 3, // Bé -> positive
        review_date: '2026-11-10',
      },
    };
    // Duplicat exacte del primer event
    await repo.appendEvent(ev1);
    await repo.appendEvent(ev1);

    let state = await repo.getCardState('CARD-SRS-003');
    expect(state?.review_count).toBe(1);
    expect(state?.repetitions).toBe(1);
    expect(state?.interval_days).toBe(1);

    // Segon encert el mateix dia: no avança l'estat SRS
    const ev2SameDayPositive: ProgressEvent = {
      event_id: 'dup-ev-2',
      device_id: 'dev-1',
      timestamp: '2026-11-10T11:00:00.000Z',
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: 'CARD-SRS-003',
        content_version: '1.0',
        rating: 4,
        review_date: '2026-11-10',
      },
    };
    await repo.appendEvent(ev2SameDayPositive);

    state = await repo.getCardState('CARD-SRS-003');
    expect(state?.review_count).toBe(2);
    expect(state?.repetitions).toBe(1);
    expect(state?.interval_days).toBe(1);
    expect(state?.ease_factor).toBe(2.5);
    expect(state?.last_day_outcome).toBe('positive');

    // Fallo posterior el mateix dia: aplica la transició negativa -> both
    const ev3SameDayNegative: ProgressEvent = {
      event_id: 'dup-ev-3',
      device_id: 'dev-1',
      timestamp: '2026-11-10T15:00:00.000Z',
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: 'CARD-SRS-003',
        content_version: '1.0',
        rating: 1, // Oblidada
        review_date: '2026-11-10',
      },
    };
    await repo.appendEvent(ev3SameDayNegative);

    state = await repo.getCardState('CARD-SRS-003');
    expect(state?.review_count).toBe(3);
    expect(state?.repetitions).toBe(0);
    expect(state?.lapses).toBe(1);
    expect(state?.last_day_outcome).toBe('both');
  });

  it('deriva review_date del timestamp en events històrics sense review_date', async () => {
    const legacyEvent: ProgressEvent = {
      event_id: 'legacy-card-ev-1',
      device_id: 'dev-1',
      timestamp: '2026-10-15T14:30:00.000Z',
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: 'CARD-SRS-LEGACY',
        content_version: '1.0',
        rating: 3,
      },
    };

    await repo.appendEvent(legacyEvent);
    const state = await repo.getCardState('CARD-SRS-LEGACY');
    const expectedDate = formatLocalDate(new Date('2026-10-15T14:30:00.000Z'));

    expect(state?.last_review_date).toBe(expectedDate);
    expect(state?.due_date).toBe(addLocalDays(expectedDate, 1));
    expect(state?.repetitions).toBe(1);
    expect(state?.interval_days).toBe(1);
  });

  it('fa rollback complet si falla l\'escriptura a cardState durant appendEvent', async () => {
    const originalPut = IDBObjectStore.prototype.put;
    vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (
      this: IDBObjectStore,
      value: unknown,
      key?: IDBValidKey
    ) {
      if (this.name === 'cardState') {
        throw new DOMException('Error simulat d\'escriptura a cardState', 'QuotaExceededError');
      }
      return originalPut.call(this, value, key);
    });

    const event: ProgressEvent = {
      event_id: 'rollback-ev-1',
      device_id: 'dev-1',
      timestamp: '2026-11-20T10:00:00.000Z',
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: 'CARD-ROLLBACK',
        content_version: '1.0',
        rating: 3,
        review_date: '2026-11-20',
      },
    };

    await expect(repo.appendEvent(event)).rejects.toThrow();

    const events = await repo.listEvents();
    expect(events.find((e) => e.event_id === 'rollback-ev-1')).toBeUndefined();
    expect(await repo.getCardState('CARD-ROLLBACK')).toBeNull();
  });

  it('rebutja ratings invàlids a appendEvent sense guardar l\'event ni alterar cardState', async () => {
    const invalidRatings: unknown[] = [0, 5, Number.NaN, undefined, null, '3'];

    for (let i = 0; i < invalidRatings.length; i++) {
      const badEvent = {
        event_id: `bad-rating-ev-${i}`,
        device_id: 'dev-1',
        timestamp: '2026-11-20T10:00:00.000Z',
        schema_version: 1 as const,
        event_type: 'card_reviewed' as const,
        payload: {
          card_id: 'CARD-INVALID-RATING',
          content_version: '1.0',
          rating: invalidRatings[i],
        },
      } as unknown as ProgressEvent;

      await expect(repo.appendEvent(badEvent)).rejects.toThrow(/rating invàlid/i);
    }

    expect(await repo.listEvents()).toEqual([]);
    expect(await repo.getCardState('CARD-INVALID-RATING')).toBeNull();
  });

  it('rebutja ratings invàlids a importAll sense modificar les dades existents', async () => {
    await recordCardReview({
      card_id: 'CARD-EXISTING',
      content_version: '1.0',
      rating: 3,
    });

    const invalidBackup = {
      schema_version: 1,
      app: 'Nivell PAU 2027',
      exported_at: '2026-11-20T10:00:00.000Z',
      events: [
        {
          event_id: 'import-bad-rating-1',
          device_id: 'dev-ext',
          timestamp: '2026-11-20T11:00:00.000Z',
          schema_version: 1,
          event_type: 'card_reviewed',
          payload: {
            card_id: 'CARD-IMPORTED',
            content_version: '1.0',
            rating: 5,
          },
        },
      ],
    };

    await expect(repo.importAll(invalidBackup)).rejects.toThrow(/rating invàlid/i);

    const events = await repo.listEvents();
    expect(events).toHaveLength(1);
    expect(events[0].payload).toMatchObject({ card_id: 'CARD-EXISTING' });
    expect(await repo.getCardState('CARD-IMPORTED')).toBeNull();
  });

  it('accepta tots els ratings vàlids (1, 2, 3, 4) i els projecta correctament', async () => {
    const cases: Array<{ rating: 1 | 2 | 3 | 4; expectedLevel: string }> = [
      { rating: 1, expectedLevel: 'oblidada' },
      { rating: 2, expectedLevel: 'dificil' },
      { rating: 3, expectedLevel: 'be' },
      { rating: 4, expectedLevel: 'facil' },
    ];

    for (const { rating, expectedLevel } of cases) {
      const cardId = `CARD-VALID-${rating}`;
      await recordCardReview({ card_id: cardId, content_version: '1.0', rating });
      const state = await repo.getCardState(cardId);
      expect(state?.level).toBe(expectedLevel);
      expect(Number.isFinite(state?.ease_factor)).toBe(true);
    }
  });

  it('actualitza un CardState antic sense camps SRS sense produir NaN ni nivell indefinit', async () => {
    // Estat pre-Pas-2A sense camps SRS: simulem un registre antic de la BD directament
    // (no podem passar per upsertCardState, que ara exigeix camps SRS complets)
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('cardState', 'readwrite');
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error ?? new Error('Seed abortat'));
      tx.objectStore('cardState').put({
        card_id: 'CARD-LEGACY-STATE',
        level: 'be',
        last_reviewed_at: '2026-10-01T10:00:00.000Z',
        review_count: 3,
      });
    });

    await recordCardReview({
      card_id: 'CARD-LEGACY-STATE',
      content_version: '1.0',
      rating: 4, // Fàcil
    });

    const updated = await repo.getCardState('CARD-LEGACY-STATE');
    expect(updated).not.toBeNull();
    expect(updated?.level).toBe('facil');
    expect(updated?.review_count).toBe(4);
    expect(updated?.repetitions).toBe(1);
    expect(updated?.interval_days).toBe(1);
    expect(updated?.ease_factor).toBe(2.6);
    expect(Number.isNaN(updated?.ease_factor)).toBe(false);
    expect(updated?.lapses).toBe(0);
    expect(updated?.due_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(updated?.last_day_outcome).toBe('positive');
  });

  describe('Migració històrica SRS a init() (Pas 2B-1)', () => {
    /** Helper local per preparar una BD pre-Pas-2B sense passar per init(). */
    async function seedPreMigrationDb(seed: {
      events?: ProgressEvent[];
      cardStates?: Array<Omit<CardState, keyof SrsCardState> & Partial<SrsCardState>>;
      meta?: (DbMeta & { _key: string }) | null;
    }): Promise<void> {
      await deleteDb();
      const db = await openDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(['events', 'cardState', 'meta'], 'readwrite');
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error ?? new Error('Seed abortat'));

        if (seed.meta !== null) {
          tx.objectStore('meta').put(
            seed.meta ?? {
              _key: 'singleton',
              schema_version: 1,
              device_id: 'legacy-device-1',
            }
          );
        }
        for (const ev of seed.events ?? []) {
          tx.objectStore('events').put(ev);
        }
        for (const card of seed.cardStates ?? []) {
          tx.objectStore('cardState').put(card);
        }
      });
      closeDb();
    }

    async function readMeta(): Promise<(DbMeta & { _key: string }) | undefined> {
      const db = await openDb();
      return new Promise((resolve, reject) => {
        const req = db.transaction('meta', 'readonly').objectStore('meta').get('singleton');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    it('migra múltiples targetes amb estats antics incomplets i reconstrueix targetes sense cardState', async () => {
      const legacyEvents: ProgressEvent[] = [
        {
          event_id: 'mig-ev-1',
          device_id: 'legacy-device-1',
          timestamp: '2026-10-01T10:00:00.000Z',
          schema_version: 1,
          event_type: 'card_reviewed',
          payload: { card_id: 'CARD-INCOMPLETE-1', content_version: '1.0', rating: 3, review_date: '2026-10-01' },
        },
        {
          event_id: 'mig-ev-2',
          device_id: 'legacy-device-1',
          timestamp: '2026-10-02T10:00:00.000Z',
          schema_version: 1,
          event_type: 'card_reviewed',
          payload: { card_id: 'CARD-INCOMPLETE-1', content_version: '1.0', rating: 3, review_date: '2026-10-02' },
        },
        {
          event_id: 'mig-ev-3',
          device_id: 'legacy-device-1',
          timestamp: '2026-10-05T12:00:00.000Z',
          schema_version: 1,
          event_type: 'card_reviewed',
          payload: { card_id: 'CARD-INCOMPLETE-2', content_version: '1.0', rating: 1, review_date: '2026-10-05' },
        },
        {
          event_id: 'mig-ev-4',
          device_id: 'legacy-device-1',
          timestamp: '2026-10-06T12:00:00.000Z',
          schema_version: 1,
          event_type: 'card_reviewed',
          payload: { card_id: 'CARD-MISSING-PROJ', content_version: '1.0', rating: 4, review_date: '2026-10-06' },
        },
      ];

      await seedPreMigrationDb({
        events: legacyEvents,
        cardStates: [
          {
            card_id: 'CARD-INCOMPLETE-1',
            level: 'be',
            last_reviewed_at: '2026-10-02T10:00:00.000Z',
            review_count: 2,
          },
          {
            card_id: 'CARD-INCOMPLETE-2',
            level: 'oblidada',
            last_reviewed_at: '2026-10-05T12:00:00.000Z',
            review_count: 1,
          },
        ],
      });

      const migratedRepo = new LocalProgressRepository();
      await migratedRepo.init();

      const c1 = await migratedRepo.getCardState('CARD-INCOMPLETE-1');
      expect(c1).toMatchObject({
        card_id: 'CARD-INCOMPLETE-1',
        level: 'be',
        review_count: 2,
        repetitions: 2,
        interval_days: 6,
        ease_factor: 2.5,
        lapses: 0,
        due_date: '2026-10-08',
        last_review_date: '2026-10-02',
        last_day_outcome: 'positive',
      });

      const c2 = await migratedRepo.getCardState('CARD-INCOMPLETE-2');
      expect(c2).toMatchObject({
        card_id: 'CARD-INCOMPLETE-2',
        level: 'oblidada',
        review_count: 1,
        repetitions: 0,
        interval_days: 1,
        lapses: 1,
        due_date: '2026-10-06',
        last_review_date: '2026-10-05',
        last_day_outcome: 'negative',
      });

      // Targeta que tenia events però cap registre a cardState
      const c3 = await migratedRepo.getCardState('CARD-MISSING-PROJ');
      expect(c3).toMatchObject({
        card_id: 'CARD-MISSING-PROJ',
        level: 'facil',
        review_count: 1,
        repetitions: 1,
        interval_days: 1,
        ease_factor: 2.6,
        lapses: 0,
        due_date: '2026-10-07',
        last_review_date: '2026-10-06',
        last_day_outcome: 'positive',
      });

      // El marcador s'ha actualitzat correctament
      const meta = await readMeta();
      expect(meta?.srs_projection_version).toBe(SRS_PROJECTION_VERSION);
    });

    it('conserva els events històrics sense review_date sense modificar-los i completa targetes orfes sense crear events artificials', async () => {
      const legacyTimestamp = '2026-09-15T14:30:00.000Z';
      const expectedLocalDate = formatLocalDate(new Date(legacyTimestamp));

      await seedPreMigrationDb({
        events: [
          {
            event_id: 'hist-no-date-1',
            device_id: 'legacy-device-1',
            timestamp: legacyTimestamp,
            schema_version: 1,
            event_type: 'card_reviewed',
            payload: { card_id: 'CARD-HIST-NODATE', content_version: '1.0', rating: 3 },
          },
        ],
        cardStates: [
          {
            card_id: 'CARD-ORPHAN',
            level: 'dificil',
            last_reviewed_at: '2026-09-10T09:00:00.000Z',
            review_count: 4,
          },
        ],
      });

      const migratedRepo = new LocalProgressRepository();
      await migratedRepo.init();

      // Events originals intactes i sense events artificials per a CARD-ORPHAN
      const events = await migratedRepo.listEvents();
      expect(events).toHaveLength(1);
      expect(events[0].event_id).toBe('hist-no-date-1');
      expect((events[0].payload as CardReviewedPayload).review_date).toBeUndefined();

      // Targeta sense review_date reconstruïda amb fallback local
      const histCard = await migratedRepo.getCardState('CARD-HIST-NODATE');
      expect(histCard).toMatchObject({
        card_id: 'CARD-HIST-NODATE',
        last_review_date: expectedLocalDate,
        due_date: addLocalDays(expectedLocalDate, 1),
        repetitions: 1,
      });

      // Targeta orfe conserva dades heredades i completa camps SRS inicials
      const orphan = await migratedRepo.getCardState('CARD-ORPHAN');
      expect(orphan).toMatchObject({
        card_id: 'CARD-ORPHAN',
        level: 'dificil',
        last_reviewed_at: '2026-09-10T09:00:00.000Z',
        review_count: 4,
        repetitions: 0,
        interval_days: 0,
        ease_factor: 2.5,
        lapses: 0,
        due_date: null,
        last_review_date: null,
        last_day_outcome: null,
      });
    });

    it('és idempotent: cridar init() repetidament no altera estats ja migrats', async () => {
      await seedPreMigrationDb({
        events: [
          {
            event_id: 'idem-ev-1',
            device_id: 'legacy-device-1',
            timestamp: '2026-10-10T10:00:00.000Z',
            schema_version: 1,
            event_type: 'card_reviewed',
            payload: { card_id: 'CARD-IDEM', content_version: '1.0', rating: 3, review_date: '2026-10-10' },
          },
        ],
      });

      const migratedRepo = new LocalProgressRepository();
      await migratedRepo.init();
      const afterFirst = await migratedRepo.getCardState('CARD-IDEM');

      await migratedRepo.init();
      const afterSecond = await migratedRepo.getCardState('CARD-IDEM');

      expect(afterSecond).toEqual(afterFirst);
    });

    it('fa rollback si falla l\'escriptura a cardState, no actualitza el marcador i permet reintentar', async () => {
      await seedPreMigrationDb({
        events: [
          {
            event_id: 'retry-ev-1',
            device_id: 'legacy-device-1',
            timestamp: '2026-10-12T10:00:00.000Z',
            schema_version: 1,
            event_type: 'card_reviewed',
            payload: { card_id: 'CARD-RETRY', content_version: '1.0', rating: 4, review_date: '2026-10-12' },
          },
        ],
      });

      const originalPut = IDBObjectStore.prototype.put;
      const putSpy = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (
        this: IDBObjectStore,
        value: unknown,
        key?: IDBValidKey
      ) {
        if (this.name === 'cardState') {
          throw new DOMException('Fallo simulat durant migració', 'QuotaExceededError');
        }
        return originalPut.call(this, value, key);
      });

      const failingRepo = new LocalProgressRepository();
      await expect(failingRepo.init()).rejects.toThrow();

      // El marcador NO s'ha actualitzat i la projecció no s'ha guardat
      const metaAfterFail = await readMeta();
      expect(metaAfterFail?.srs_projection_version).toBeUndefined();
      expect(await failingRepo.getCardState('CARD-RETRY')).toBeNull();

      // Restaurem put i reintentem init()
      putSpy.mockRestore();
      await failingRepo.init();

      const metaAfterRetry = await readMeta();
      expect(metaAfterRetry?.srs_projection_version).toBe(SRS_PROJECTION_VERSION);
      const cardAfterRetry = await failingRepo.getCardState('CARD-RETRY');
      expect(cardAfterRetry).toMatchObject({
        card_id: 'CARD-RETRY',
        repetitions: 1,
        interval_days: 1,
        ease_factor: 2.6,
        due_date: '2026-10-13',
      });
    });

    it('gestiona dues inicialitzacions concurrents sense produir una migració inconsistent', async () => {
      await seedPreMigrationDb({
        events: [
          {
            event_id: 'conc-ev-1',
            device_id: 'legacy-device-1',
            timestamp: '2026-10-14T10:00:00.000Z',
            schema_version: 1,
            event_type: 'card_reviewed',
            payload: { card_id: 'CARD-CONC', content_version: '1.0', rating: 3, review_date: '2026-10-14' },
          },
        ],
      });

      const repoA = new LocalProgressRepository();
      const repoB = new LocalProgressRepository();
      await Promise.all([repoA.init(), repoB.init()]);

      const stateA = await repoA.getCardState('CARD-CONC');
      const stateB = await repoB.getCardState('CARD-CONC');
      expect(stateA).toEqual(stateB);
      expect(stateA).toMatchObject({
        card_id: 'CARD-CONC',
        repetitions: 1,
        interval_days: 1,
        due_date: '2026-10-15',
      });
      const meta = await readMeta();
      expect(meta?.srs_projection_version).toBe(SRS_PROJECTION_VERSION);
    });

    it('rebutja camps SRS invàlids (NaN, Infinity, dates impossibles) a hasCompleteSrsState i els repara en migració', async () => {
      const validBase: CardState = {
        card_id: 'CARD-VAL',
        level: 'be',
        last_reviewed_at: '2026-10-01T10:00:00.000Z',
        review_count: 1,
        repetitions: 1,
        interval_days: 1,
        ease_factor: 2.5,
        lapses: 0,
        due_date: '2026-10-02',
        last_review_date: '2026-10-01',
        last_day_outcome: 'positive',
      };

      expect(hasCompleteSrsState(validBase)).toBe(true);
      expect(hasCompleteSrsState({ ...validBase, ease_factor: Number.NaN })).toBe(false);
      expect(hasCompleteSrsState({ ...validBase, ease_factor: Number.POSITIVE_INFINITY })).toBe(false);
      expect(hasCompleteSrsState({ ...validBase, ease_factor: 1.1 })).toBe(false);
      expect(hasCompleteSrsState({ ...validBase, repetitions: 1.5 })).toBe(false);
      expect(hasCompleteSrsState({ ...validBase, due_date: '2026-02-31' })).toBe(false);
      expect(hasCompleteSrsState({ ...validBase, last_review_date: '2026-02-29' })).toBe(false);
      expect(hasCompleteSrsState({ ...validBase, last_day_outcome: 'invalid' as never })).toBe(false);

      // Si un registre pre-migració té ease_factor: NaN i data impossible, la migració el repara des d'events
      await seedPreMigrationDb({
        events: [
          {
            event_id: 'corrupt-fix-1',
            device_id: 'legacy-device-1',
            timestamp: '2026-10-20T10:00:00.000Z',
            schema_version: 1,
            event_type: 'card_reviewed',
            payload: { card_id: 'CARD-CORRUPT', content_version: '1.0', rating: 3, review_date: '2026-10-20' },
          },
        ],
        cardStates: [
          {
            ...validBase,
            card_id: 'CARD-CORRUPT',
            ease_factor: Number.NaN,
            due_date: '2026-02-31',
          },
        ],
      });

      const migratedRepo = new LocalProgressRepository();
      await migratedRepo.init();
      const repaired = await migratedRepo.getCardState('CARD-CORRUPT');
      expect(repaired).not.toBeNull();
      expect(hasCompleteSrsState(repaired!)).toBe(true);
      expect(repaired?.ease_factor).toBe(2.5);
      expect(repaired?.due_date).toBe('2026-10-21');
    });
  });

  describe('Importació i reconstrucció històrica de backups (Pas 2B-2)', () => {
    function makeCardEvent(
      eventId: string,
      cardId: string,
      timestamp: string,
      rating: 1 | 2 | 3 | 4,
      reviewDate?: string
    ): ProgressEvent {
      return {
        event_id: eventId,
        device_id: 'dev-backup',
        timestamp,
        schema_version: 1,
        event_type: 'card_reviewed',
        payload: {
          card_id: cardId,
          content_version: '1.0',
          rating,
          ...(reviewDate ? { review_date: reviewDate } : {}),
        },
      };
    }

    it('reconstrueix cardState idèntic a reconstructCardState en ordre cronològic, invers i desordenat', async () => {
      const chronological: ProgressEvent[] = [
        makeCardEvent('imp-1', 'CARD-ORDER', '2026-10-01T10:00:00.000Z', 3, '2026-10-01'),
        makeCardEvent('imp-2', 'CARD-ORDER', '2026-10-02T10:00:00.000Z', 3, '2026-10-02'),
        makeCardEvent('imp-3', 'CARD-ORDER', '2026-10-08T10:00:00.000Z', 4, '2026-10-08'),
        makeCardEvent('imp-4', 'CARD-ORDER', '2026-10-08T15:00:00.000Z', 1, '2026-10-08'),
      ];
      const expected = reconstructCardState('CARD-ORDER', chronological);

      // 1. Ordre cronològic
      await repo.importAll({
        schema_version: 1,
        app: 'Nivell PAU 2027',
        exported_at: '2026-11-01T00:00:00.000Z',
        events: chronological,
      });
      expect(await repo.getCardState('CARD-ORDER')).toEqual(expected);

      // 2. Ordre invers
      await deleteDb();
      const repoReverse = new LocalProgressRepository();
      await repoReverse.init();
      await repoReverse.importAll({
        schema_version: 1,
        app: 'Nivell PAU 2027',
        exported_at: '2026-11-01T00:00:00.000Z',
        events: [...chronological].reverse(),
      });
      expect(await repoReverse.getCardState('CARD-ORDER')).toEqual(expected);

      // 3. Desordenat
      await deleteDb();
      const repoShuffled = new LocalProgressRepository();
      await repoShuffled.init();
      await repoShuffled.importAll({
        schema_version: 1,
        app: 'Nivell PAU 2027',
        exported_at: '2026-11-01T00:00:00.000Z',
        events: [chronological[2], chronological[0], chronological[3], chronological[1]],
      });
      expect(await repoShuffled.getCardState('CARD-ORDER')).toEqual(expected);
    });

    it('integra events més antics que els existents al dispositiu i reconstrueix l\'historial combinat', async () => {
      const deviceEvent = makeCardEvent(
        'dev-later-1',
        'CARD-MERGE',
        '2026-10-05T10:00:00.000Z',
        3,
        '2026-10-05'
      );
      await repo.appendEvent(deviceEvent);

      const olderBackupEvents: ProgressEvent[] = [
        makeCardEvent('bak-older-2', 'CARD-MERGE', '2026-10-02T10:00:00.000Z', 3, '2026-10-02'),
        makeCardEvent('bak-older-1', 'CARD-MERGE', '2026-10-01T10:00:00.000Z', 3, '2026-10-01'),
      ];

      const res = await repo.importAll({
        schema_version: 1,
        app: 'Nivell PAU 2027',
        exported_at: '2026-11-01T00:00:00.000Z',
        events: olderBackupEvents,
      });
      expect(res).toEqual({ imported: 2, skipped: 0 });

      const combinedExpected = reconstructCardState('CARD-MERGE', [
        ...olderBackupEvents,
        deviceEvent,
      ]);
      expect(await repo.getCardState('CARD-MERGE')).toEqual(combinedExpected);
      expect((await repo.getCardState('CARD-MERGE'))?.repetitions).toBe(3);
      expect((await repo.getCardState('CARD-MERGE'))?.review_count).toBe(3);
    });

    it('omet duplicats idèntics dins del backup i entre backup i dispositiu, i és idempotent', async () => {
      const ev1 = makeCardEvent('dup-id-1', 'CARD-DUP', '2026-10-01T10:00:00.000Z', 3, '2026-10-01');
      const ev2 = makeCardEvent('dup-id-2', 'CARD-DUP', '2026-10-02T10:00:00.000Z', 4, '2026-10-02');
      await repo.appendEvent(ev1);

      const backup = {
        schema_version: 1,
        app: 'Nivell PAU 2027',
        exported_at: '2026-11-01T00:00:00.000Z',
        events: [
          ev1, // duplicat amb dispositiu
          ev2,
          // duplicat idèntic dins del backup (amb claus en diferent ordre al payload)
          {
            ...ev2,
            payload: {
              review_date: '2026-10-02',
              rating: 4,
              content_version: '1.0',
              card_id: 'CARD-DUP',
            },
          },
        ],
      };

      const first = await repo.importAll(backup);
      expect(first).toEqual({ imported: 1, skipped: 2 });

      const second = await repo.importAll(backup);
      expect(second).toEqual({ imported: 0, skipped: 3 });

      const state = await repo.getCardState('CARD-DUP');
      expect(state).toEqual(reconstructCardState('CARD-DUP', [ev1, ev2]));
    });

    it('rebutja conflictes d\'event_id dins del backup i entre backup i dispositiu sense modificar res', async () => {
      const existingEv = makeCardEvent('conf-1', 'CARD-SAFE', '2026-10-01T10:00:00.000Z', 3, '2026-10-01');
      await repo.appendEvent(existingEv);
      await repo.updateSettings({ weeklyHoursTarget: 5, examYear: 2027 });

      // Conflicte dins del backup
      await expect(
        repo.importAll({
          schema_version: 1,
          app: 'Nivell PAU 2027',
          exported_at: '2026-11-01T00:00:00.000Z',
          events: [
            makeCardEvent('intra-conf', 'CARD-OTHER', '2026-10-02T10:00:00.000Z', 3, '2026-10-02'),
            makeCardEvent('intra-conf', 'CARD-OTHER', '2026-10-02T10:00:00.000Z', 4, '2026-10-02'),
          ],
          settings: { weeklyHoursTarget: 6, examYear: 2027 },
        })
      ).rejects.toThrow(/conflicte/i);

      // Conflicte entre backup i dispositiu (amb un event nou vàlid abans)
      await expect(
        repo.importAll({
          schema_version: 1,
          app: 'Nivell PAU 2027',
          exported_at: '2026-11-01T00:00:00.000Z',
          events: [
            makeCardEvent('new-before-conf', 'CARD-OTHER', '2026-10-02T10:00:00.000Z', 3, '2026-10-02'),
            makeCardEvent('conf-1', 'CARD-SAFE', '2026-10-01T10:00:00.000Z', 1, '2026-10-01'),
          ],
          settings: { weeklyHoursTarget: 6, examYear: 2027 },
        })
      ).rejects.toThrow(/conflicte/i);

      // Cap dada ha estat modificada
      expect(await repo.listEvents()).toHaveLength(1);
      expect(await repo.getCardState('CARD-OTHER')).toBeNull();
      expect((await repo.getCardState('CARD-SAFE'))?.level).toBe('be');
      expect((await repo.getSettings()).weeklyHoursTarget).toBe(5);
    });

    it('reconstrueix openErrors amb events desordenats, resolucions d\'errors ja existents i conserva els no afectats', async () => {
      // Error preexistent no afectat per la importació
      const unaffectedId = await recordErrorLogged({
        rule_id: 'QUI-B1-LEWIS',
        subject: 'QUIMICA',
        error_type: 'concepte',
        title: 'Error no afectat',
        note: '',
      });

      // Error preexistent que serà resolt pel backup (amb timestamp anterior a la resolució)
      const existingToResolveId = 'existing-err-to-resolve';
      await repo.appendEvent({
        event_id: existingToResolveId,
        device_id: 'dev-local',
        timestamp: '2026-10-02T10:00:00.000Z',
        schema_version: 1,
        event_type: 'error_logged',
        payload: {
          rule_id: 'BIO-X-PEDIGRI',
          subject: 'BIOLOGIA',
          error_type: 'lectura_dades',
          title: 'Error al dispositiu',
          note: 'Nota',
        },
      });

      const backup = {
        schema_version: 1,
        app: 'Nivell PAU 2027',
        exported_at: '2026-11-01T00:00:00.000Z',
        events: [
          // Resolució arriba ABANS que el registre en el backup
          {
            event_id: 'err-res-desord',
            device_id: 'dev-backup',
            timestamp: '2026-10-05T12:00:00.000Z',
            schema_version: 1,
            event_type: 'error_resolved',
            payload: { error_event_id: 'err-log-desord' },
          },
          // Resolució d'un error ja existent al dispositiu
          {
            event_id: 'err-res-existing',
            device_id: 'dev-backup',
            timestamp: '2026-10-06T12:00:00.000Z',
            schema_version: 1,
            event_type: 'error_resolved',
            payload: { error_event_id: existingToResolveId },
          },
          // Resolució òrfena sense error_logged: no inventa cap error
          {
            event_id: 'err-res-orphan',
            device_id: 'dev-backup',
            timestamp: '2026-10-07T12:00:00.000Z',
            schema_version: 1,
            event_type: 'error_resolved',
            payload: { error_event_id: 'non-existent-error-id' },
          },
          {
            event_id: 'err-log-desord',
            device_id: 'dev-backup',
            timestamp: '2026-10-04T09:00:00.000Z',
            schema_version: 1,
            event_type: 'error_logged',
            payload: {
              rule_id: 'QUI-FORM-ORG',
              subject: 'QUIMICA',
              error_type: 'formulacio',
              title: 'Error desordenat',
              note: 'Alcohol vs aldehid',
            },
          },
        ],
      };

      const res = await repo.importAll(backup);
      expect(res).toEqual({ imported: 4, skipped: 0 });

      const errors = await repo.listErrors();
      expect(errors).toHaveLength(3);

      const desord = errors.find((e) => e.event_id === 'err-log-desord');
      expect(desord).toMatchObject({
        title: 'Error desordenat',
        resolved: true,
        resolved_at: '2026-10-05T12:00:00.000Z',
      });

      const resolvedExisting = errors.find((e) => e.event_id === existingToResolveId);
      expect(resolvedExisting).toMatchObject({
        title: 'Error al dispositiu',
        resolved: true,
        resolved_at: '2026-10-06T12:00:00.000Z',
      });

      const unaffected = errors.find((e) => e.event_id === unaffectedId);
      expect(unaffected?.resolved).toBe(false);
    });

    it('importa settings de manera atòmica i fa rollback complet davant fallos d\'escriptura', async () => {
      await repo.updateSettings({ weeklyHoursTarget: 5, examYear: 2027 });

      const originalPut = IDBObjectStore.prototype.put;
      vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (
        this: IDBObjectStore,
        value: unknown,
        key?: IDBValidKey
      ) {
        if (this.name === 'cardState') {
          throw new DOMException('Error simulat en cardState durant importAll', 'QuotaExceededError');
        }
        return originalPut.call(this, value, key);
      });

      await expect(
        repo.importAll({
          schema_version: 1,
          app: 'Nivell PAU 2027',
          exported_at: '2026-11-01T00:00:00.000Z',
          events: [
            makeCardEvent('rb-imp-1', 'CARD-RB-IMP', '2026-10-01T10:00:00.000Z', 3, '2026-10-01'),
          ],
          settings: { weeklyHoursTarget: 6, examYear: 2028 },
        })
      ).rejects.toThrow();

      // Res s'ha guardat (ni events, ni cardState, ni settings)
      expect(await repo.listEvents()).toEqual([]);
      expect(await repo.getCardState('CARD-RB-IMP')).toBeNull();
      expect(await repo.getSettings()).toEqual({ weeklyHoursTarget: 5, examYear: 2027 });
    });

    it('no resol un error amb error_resolved anterior al registre i processa múltiples resolucions de manera determinista', async () => {
      await repo.importAll({
        schema_version: 1,
        app: 'Nivell PAU 2027',
        exported_at: '2026-11-01T00:00:00.000Z',
        events: [
          // Resolució anterior al registre: no ha de resoldre'l
          {
            event_id: 'res-before-log',
            device_id: 'dev-backup',
            timestamp: '2026-10-01T08:00:00.000Z',
            schema_version: 1,
            event_type: 'error_resolved',
            payload: { error_event_id: 'err-only-early-res' },
          },
          {
            event_id: 'err-only-early-res',
            device_id: 'dev-backup',
            timestamp: '2026-10-02T10:00:00.000Z',
            schema_version: 1,
            event_type: 'error_logged',
            payload: {
              rule_id: 'QUI-B1-LEWIS',
              subject: 'QUIMICA',
              error_type: 'concepte',
              title: 'Error amb resolució prèvia',
              note: '',
            },
          },
          // Error amb múltiples resolucions vàlides (mateix timestamp, desordenades)
          {
            event_id: 'err-multi-res',
            device_id: 'dev-backup',
            timestamp: '2026-10-03T10:00:00.000Z',
            schema_version: 1,
            event_type: 'error_logged',
            payload: {
              rule_id: 'BIO-X-PEDIGRI',
              subject: 'BIOLOGIA',
              error_type: 'lectura_dades',
              title: 'Error amb múltiples resolucions',
              note: '',
            },
          },
          {
            event_id: 'res-b',
            device_id: 'dev-backup',
            timestamp: '2026-10-04T12:00:00.000Z',
            schema_version: 1,
            event_type: 'error_resolved',
            payload: { error_event_id: 'err-multi-res' },
          },
          {
            event_id: 'res-a',
            device_id: 'dev-backup',
            timestamp: '2026-10-04T12:00:00.000Z',
            schema_version: 1,
            event_type: 'error_resolved',
            payload: { error_event_id: 'err-multi-res' },
          },
        ],
      });

      const errors = await repo.listErrors();
      const earlyOnly = errors.find((e) => e.event_id === 'err-only-early-res');
      expect(earlyOnly?.resolved).toBe(false);
      expect(earlyOnly?.resolved_at).toBeNull();

      const multi = errors.find((e) => e.event_id === 'err-multi-res');
      expect(multi?.resolved).toBe(true);
      expect(multi?.resolved_at).toBe('2026-10-04T12:00:00.000Z');
    });

    it('rebutja conflictes d\'event_id en events d\'error sense modificar dades existents', async () => {
      const existingErrId = await recordErrorLogged({
        rule_id: 'QUI-FORM-ORG',
        subject: 'QUIMICA',
        error_type: 'formulacio',
        title: 'Títol original',
        note: '',
      });

      await expect(
        repo.importAll({
          schema_version: 1,
          app: 'Nivell PAU 2027',
          exported_at: '2026-11-01T00:00:00.000Z',
          events: [
            {
              event_id: existingErrId,
              device_id: 'dev-backup',
              timestamp: '2026-10-01T10:00:00.000Z',
              schema_version: 1,
              event_type: 'error_logged',
              payload: {
                rule_id: 'QUI-FORM-ORG',
                subject: 'QUIMICA',
                error_type: 'formulacio',
                title: 'Títol conflictiu',
                note: '',
              },
            },
          ],
        })
      ).rejects.toThrow(/conflicte/i);

      const errors = await repo.listErrors();
      expect(errors).toHaveLength(1);
      expect(errors[0].title).toBe('Títol original');
    });

    it('conserva les preferències existents quan el backup no inclou settings', async () => {
      await repo.updateSettings({ weeklyHoursTarget: 6, examYear: 2027 });

      await repo.importAll({
        schema_version: 1,
        app: 'Nivell PAU 2027',
        exported_at: '2026-11-01T00:00:00.000Z',
        events: [
          makeCardEvent('no-set-1', 'CARD-NO-SETTINGS', '2026-10-01T10:00:00.000Z', 3, '2026-10-01'),
        ],
      });

      expect(await repo.getSettings()).toEqual({ weeklyHoursTarget: 6, examYear: 2027 });
    });
  });

  // ─── Pas 2B-3: listDueCardStates ───────────────────────────────────────────

  describe('listDueCardStates (Pas 2B-3)', () => {
    /** Registra un repàs amb data local explícita i retorna l'estat final. */
    async function reviewAndGetState(
      cardId: string,
      reviewDate: string,
      rating: 1 | 2 | 3 | 4 = 3
    ) {
      await repo.appendEvent({
        event_id: `due-ev-${cardId}-${reviewDate}`,
        device_id: 'test-device',
        timestamp: `${reviewDate}T10:00:00.000Z`,
        schema_version: 1,
        event_type: 'card_reviewed',
        payload: { card_id: cardId, content_version: '1.0', rating, review_date: reviewDate as LocalDateString },
      });
      return repo.getCardState(cardId);
    }

    it('retorna una targeta amb due_date anterior a today', async () => {
      await reviewAndGetState('CARD-PAST', '2026-10-01', 4);
      const state = await repo.getCardState('CARD-PAST');
      // El due_date serà 1 dia des de 2026-10-01 per a rating=4 repetitions=0 → interval=1
      expect(state?.due_date).toBe('2026-10-02');

      const due = await repo.listDueCardStates('2026-11-29' as LocalDateString);
      expect(due.some((s) => s.card_id === 'CARD-PAST')).toBe(true);
    });

    it('retorna una targeta amb due_date igual a today', async () => {
      await reviewAndGetState('CARD-TODAY', '2026-10-01', 4);
      const state = await repo.getCardState('CARD-TODAY');
      const dueDate = state?.due_date as string;

      // Consultem exactament el dia de venciment
      const due = await repo.listDueCardStates(dueDate as LocalDateString);
      expect(due.some((s) => s.card_id === 'CARD-TODAY')).toBe(true);
    });

    it('no retorna una targeta amb due_date posterior a today', async () => {
      await reviewAndGetState('CARD-FUTURE', '2026-10-01', 4);
      const state = await repo.getCardState('CARD-FUTURE');
      const dueDate = state?.due_date as string; // p. ex. '2026-10-02'

      // Consultem el dia anterior al venciment
      const yesterday = addLocalDays(dueDate as LocalDateString, -1);
      const due = await repo.listDueCardStates(yesterday);
      expect(due.some((s) => s.card_id === 'CARD-FUTURE')).toBe(false);
    });

    it('no retorna targetes amb due_date null (nova targeta que no ha vençut)', async () => {
      // Les targetes amb due_date null no han de sortir mai
      // Registrem rating=4 (easy, interval=1): tindrà due_date definit.
      // Per simular due_date null, escrivim directament a IDB sense camps SRS
      const db = await openDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction('cardState', 'readwrite');
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error ?? new Error('Seed avortat'));
        tx.objectStore('cardState').put({
          card_id: 'CARD-NULL-DUE',
          level: 'nova',
          last_reviewed_at: null,
          review_count: 0,
          repetitions: 0,
          interval_days: 0,
          ease_factor: 2.5,
          lapses: 0,
          due_date: null,
          last_review_date: null,
          last_day_outcome: null,
        });
      });

      const due = await repo.listDueCardStates('2099-12-31' as LocalDateString);
      expect(due.some((s) => s.card_id === 'CARD-NULL-DUE')).toBe(false);
    });

    it('la consulta no modifica cap estat ni crea events', async () => {
      await reviewAndGetState('CARD-READONLY', '2026-10-01', 3);
      const stateBefore = await repo.getCardState('CARD-READONLY');
      const eventsBefore = await repo.listEvents();

      await repo.listDueCardStates('2099-12-31' as LocalDateString);

      const stateAfter = await repo.getCardState('CARD-READONLY');
      const eventsAfter = await repo.listEvents();
      expect(stateAfter).toEqual(stateBefore);
      expect(eventsAfter).toHaveLength(eventsBefore.length);
    });

    it('retorna múltiples targetes vençudes sense límit artificial', async () => {
      for (let i = 1; i <= 5; i++) {
        await reviewAndGetState(`CARD-MULTI-${i}`, '2026-10-01', 4);
      }
      const due = await repo.listDueCardStates('2099-12-31' as LocalDateString);
      const ids = due.map((s) => s.card_id).filter((id) => id.startsWith('CARD-MULTI-'));
      expect(ids).toHaveLength(5);
    });

    it("ordena per due_date ascendent i per card_id en cas d'empat", async () => {
      // Registrem dues targetes el mateix dia amb rating=4 (interval=1) → same due_date
      await reviewAndGetState('CARD-SORT-B', '2026-10-01', 4);
      await reviewAndGetState('CARD-SORT-A', '2026-10-01', 4);
      // Una altra amb rating=3 (interval=1 també per a repetitions=0)
      await reviewAndGetState('CARD-SORT-C', '2026-09-30', 4); // due_date = 2026-10-01 també

      const due = await repo.listDueCardStates('2099-12-31' as LocalDateString);
      const sorted = due.filter((s) => s.card_id.startsWith('CARD-SORT-'));

      // Comprova ordre ascendent de due_date
      for (let i = 1; i < sorted.length; i++) {
        expect((sorted[i].due_date as string) >= (sorted[i - 1].due_date as string)).toBe(true);
      }
      // Dins del mateix due_date, ordre lexicogràfic per card_id
      const sameDate = sorted.filter((s) => s.due_date === sorted[0].due_date);
      for (let i = 1; i < sameDate.length; i++) {
        expect(sameDate[i].card_id >= sameDate[i - 1].card_id).toBe(true);
      }
    });

    it("llança si today no és una data YYYY-MM-DD vàlida", async () => {
      await expect(
        repo.listDueCardStates('not-a-date' as LocalDateString)
      ).rejects.toThrow();
      await expect(
        repo.listDueCardStates('2026-13-01' as LocalDateString)
      ).rejects.toThrow();
    });

    it('listCardStates() conserva el comportament anterior (retorna totes)', async () => {
      await reviewAndGetState('CARD-ALL-1', '2026-10-01', 4);
      await reviewAndGetState('CARD-ALL-2', '2026-10-01', 4);

      const all = await repo.listCardStates();
      const ids = all.map((s) => s.card_id);
      expect(ids).toContain('CARD-ALL-1');
      expect(ids).toContain('CARD-ALL-2');
    });

    it('upsertCardState rebutja un estat sense camps SRS complets', async () => {
      await expect(
        repo.upsertCardState({
          card_id: 'CARD-INCOMPLETE',
          level: 'nova',
          last_reviewed_at: null,
          review_count: 0,
          // Manca: repetitions, interval_days, ease_factor, lapses, due_date, last_review_date, last_day_outcome
        } as unknown as CardState)
      ).rejects.toThrow(/camps SRS/);
    });

    it('listDueCardStates retorna llista buida si no hi ha targetes vençudes', async () => {
      const due = await repo.listDueCardStates('2020-01-01' as LocalDateString);
      expect(due).toHaveLength(0);
    });

    it('no retorna estats incomplets o corruptes encara que tinguin due_date anterior a today', async () => {
      const db = await openDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction('cardState', 'readwrite');
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error ?? new Error('Seed avortat'));
        tx.objectStore('cardState').put({
          card_id: 'CARD-CORRUPT-DUE',
          level: 'be',
          last_reviewed_at: '2026-10-01T10:00:00.000Z',
          review_count: 1,
          due_date: '2026-01-01',
          // Manquen altres camps SRS o ease_factor invàlid
        });
      });

      const due = await repo.listDueCardStates('2026-12-31' as LocalDateString);
      expect(due.some((s) => s.card_id === 'CARD-CORRUPT-DUE')).toBe(false);
    });
  });

  describe('Sessió lliure (Estudi ràpid sense durada fixa)', () => {
    it('registra una sessió free sense confondre-la amb micro_10 ni cap altra durada fixa', async () => {
      // Una sessió lliure usa session_type 'free' i duration_minutes 0
      await recordSessionCompleted({
        session_type: 'free',
        duration_minutes: 0,
        items_worked: 1,
      });

      const backup = await repo.exportAll();
      const sessionEvents = backup.events.filter(
        (ev) => ev.event_type === 'session_completed'
      );

      expect(sessionEvents).toHaveLength(1);
      const payload = sessionEvents[0].payload as { session_type: string; duration_minutes: number };
      expect(payload.session_type).toBe('free');
      expect(payload.session_type).not.toBe('micro_10');
      expect(payload.session_type).not.toBe('micro_3');
      expect(payload.session_type).not.toBe('micro_5');
      expect(payload.session_type).not.toBe('micro_15');
      expect(payload.duration_minutes).toBe(0);
    });

    it('no suma minuts a les estadístiques quan duration_minutes és 0 (sessió lliure)', async () => {
      // Les estadístiques de IniciScreen sumen duration_minutes; sessions lliures aporten 0
      await recordSessionCompleted({
        session_type: 'free',
        duration_minutes: 0,
        items_worked: 1,
      });

      // Verificació directa via exportació dels events
      const backup = await repo.exportAll();
      const totalMinutes = backup.events
        .filter((ev) => ev.event_type === 'session_completed')
        .reduce((sum, ev) => sum + ((ev.payload as { duration_minutes: number }).duration_minutes || 0), 0);

      expect(totalMinutes).toBe(0);
    });
  });
});
