/**
 * db.ts — Gestió nativa de la connexió IndexedDB (TEC-04, DAT-01).
 *
 * No s'utilitzen biblioteques de tercers (decisió pendent §18 TECHNICAL_PLAN).
 * S'utilitza la API nativa de IndexedDB directament.
 *
 * Esquema versió 1:
 *   - events      : ProgressEvent  (keyPath: event_id)       — immutable, append-only
 *   - cardState   : CardState      (keyPath: card_id)        — projecció, reconstruïble
 *   - openErrors  : PersistedError (keyPath: event_id)       — projecció, reconstruïble
 *   - settings    : AppSettings    (keyPath: 'singleton')    — clau fixa
 *   - meta        : DbMeta         (keyPath: 'singleton')    — clau fixa
 */

export const DB_NAME = 'nivell-pau-2027';
export const DB_VERSION = 1;

export type StoreName =
  | 'events'
  | 'cardState'
  | 'openErrors'
  | 'settings'
  | 'meta';

let _db: IDBDatabase | null = null;

/** Obre (o reutilitza) la connexió a IndexedDB. */
export function openDb(): Promise<IDBDatabase> {
  if (_db) return Promise.resolve(_db);

  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // events: registre immutable d'events (append-only)
      if (!db.objectStoreNames.contains('events')) {
        const eventsStore = db.createObjectStore('events', { keyPath: 'event_id' });
        eventsStore.createIndex('by_timestamp', 'timestamp', { unique: false });
        eventsStore.createIndex('by_type', 'event_type', { unique: false });
      }

      // cardState: projecció de l'estat de les targetes
      if (!db.objectStoreNames.contains('cardState')) {
        db.createObjectStore('cardState', { keyPath: 'card_id' });
      }

      // openErrors: projecció del registre d'errors
      if (!db.objectStoreNames.contains('openErrors')) {
        const errStore = db.createObjectStore('openErrors', { keyPath: 'event_id' });
        errStore.createIndex('by_logged_at', 'logged_at', { unique: false });
      }

      // settings: configuració de la usuaria (clau fixa 'singleton')
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: '_key' });
      }

      // meta: informació de la BD (versió d'esquema, device_id)
      if (!db.objectStoreNames.contains('meta')) {
        db.createObjectStore('meta', { keyPath: '_key' });
      }
    };

    request.onsuccess = (event) => {
      _db = (event.target as IDBOpenDBRequest).result;
      resolve(_db);
    };

    request.onerror = (event) => {
      reject((event.target as IDBOpenDBRequest).error);
    };

    request.onblocked = () => {
      reject(new Error('IndexedDB bloquejada per una altra pestanya. Tanca les altres pestanyes i recarrega.'));
    };
  });
}

/** Tanca i allibera la referència (útil als tests). */
export function closeDb(): void {
  if (_db) {
    _db.close();
    _db = null;
  }
}

/** Esborra completament la base de dades (útil als tests). */
export function deleteDb(): Promise<void> {
  closeDb();
  return new Promise<void>((resolve, reject) => {
    const req = indexedDB.deleteDatabase(DB_NAME);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// ─── Helpers IDB ─────────────────────────────────────────────────────────────

/** Envolta una petició IDB en una Promise. */
export function idbRequest<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/** Envolta una transacció IDB en una Promise que es resol quan es fa commit. */
export function idbTx(
  db: IDBDatabase,
  stores: StoreName | StoreName[],
  mode: IDBTransactionMode,
  work: (tx: IDBTransaction) => void | Promise<void>
): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(stores, mode);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error ?? new Error('Transacció abortada'));
    const result = work(tx);
    if (result instanceof Promise) {
      result.catch(reject);
    }
  });
}
