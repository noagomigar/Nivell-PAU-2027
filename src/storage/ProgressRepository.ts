/**
 * ProgressRepository.ts — Interfície del domini per als dades personals (DAT-03).
 *
 * Les implementacions concretes (local, remota futura) compliran aquesta
 * interfície. La capa de domini i la interfície d'usuari no importaran mai
 * directament LocalProgressRepository.
 */

import {
  ProgressEvent,
  CardState,
  PersistedError,
  AppSettings,
  BackupFile,
} from '../types/persistence';
import type { LocalDateString } from '../domain/srs/Scheduler';

export interface ProgressRepository {
  // ── Events ──────────────────────────────────────────────────────────────────

  /**
   * Afegeix un event al registre.
   * Idempotent per event_id: si ja existeix, no fa res i no llança error.
   */
  appendEvent(event: ProgressEvent): Promise<void>;

  /**
   * Retorna tots els events ordenats per timestamp ascendent.
   * @param since  Si s'especifica, retorna només events posteriors (ISO 8601).
   */
  listEvents(since?: string): Promise<ProgressEvent[]>;

  // ── Targetes ────────────────────────────────────────────────────────────────

  /** Retorna l'estat d'una targeta o null si no ha estat mai repassada. */
  getCardState(cardId: string): Promise<CardState | null>;

  /**
   * Actualitza (o crea) l'estat d'una targeta.
   * Cridat internament després d'un card_reviewed.
   */
  upsertCardState(state: CardState): Promise<void>;

  /**
   * Retorna els estats de totes les targetes que han estat repassades almenys una vegada.
   */
  listCardStates(): Promise<CardState[]>;

  /**
   * Retorna els estats de les targetes amb `due_date` igual o anterior a `today`.
   * Ordenats per `due_date` ascendent; en cas d'empat, per `card_id` lexicogràfic.
   * Serveix exclusivament com a recomanació informativa: no filtra per elegibilitat curricular.
   * @param today  Data local en format `YYYY-MM-DD` (p. ex. '2026-11-29'). Llança si és invàlida.
   */
  listDueCardStates(today: LocalDateString): Promise<CardState[]>;

  // ── Errors ──────────────────────────────────────────────────────────────────

  /** Retorna el registre d'errors ordenat per data descendent. */
  listErrors(): Promise<PersistedError[]>;

  /** Afegeix una entrada al registre d'errors (projecció de error_logged). */
  upsertError(error: PersistedError): Promise<void>;

  // ── Configuració ────────────────────────────────────────────────────────────

  /** Retorna la configuració actual. */
  getSettings(): Promise<AppSettings>;

  /** Desa la configuració. */
  updateSettings(settings: AppSettings): Promise<void>;

  // ── Exportació i importació (DAT-02) ─────────────────────────────────────

  /**
   * Exporta tots els events i la configuració en el format de còpia de seguretat.
   */
  exportAll(): Promise<BackupFile>;

  /**
   * Importa una còpia de seguretat.
   * - Valida l'estructura i schema_version abans de fer cap canvi.
   * - Fusiona els events per event_id (idempotent, no duplica ni sobreescriu).
   * - Accepta també el format anterior amb `errors` (compatibilitat Hito 1).
   * - Llança un error descriptiu si la còpia és invàlida: NO modifica res.
   */
  importAll(backup: unknown): Promise<{ imported: number; skipped: number }>;
}
