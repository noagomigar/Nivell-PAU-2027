/**
 * Tipus de persistència personal (DAT-01, DAT-03).
 *
 * El model d'events és una proposta de disseny (DAT-06), no un requisit aprovat
 * independent. S'utilitza aquí perquè facilita la sincronització futura (DAT-04)
 * i és idempotent en la importació.
 *
 * Els events son immutables: només s'afegeixen, mai es modifiquen ni s'esborren.
 * Les projeccions (cardState, openErrors) es reconstrueixen a partir dels events.
 */

import type { LocalDateString, SrsCardState } from '../domain/srs/Scheduler';
import type { PlannerState } from './planner';

// ─── Identificadors ───────────────────────────────────────────────────────────

/** UUID v4 generada al client. */
export type EventId = string;

/** Identificador opac del dispositiu (generat la primera vegada). */
export type DeviceId = string;

// ─── Tipus d'event ────────────────────────────────────────────────────────────

export type EventType =
  | 'card_reviewed'
  | 'error_logged'
  | 'error_resolved'
  | 'session_completed'
  | 'settings_changed';

// ─── Payloads ─────────────────────────────────────────────────────────────────

export interface CardReviewedPayload {
  card_id: string;
  /** Versió de contingut de la targeta en el moment del repàs. */
  content_version: string;
  /** Valoració de la usuaria: 1=oblidada, 2=difícil, 3=bé, 4=fàcil */
  rating: 1 | 2 | 3 | 4;
  /** Data local del repàs (`YYYY-MM-DD`). Opcional per compatibilitat amb events històrics. */
  review_date?: LocalDateString;
}

export interface ErrorLoggedPayload {
  rule_id: string;
  subject: 'QUIMICA' | 'BIOLOGIA' | 'MATEMATIQUES';
  error_type: 'concepte' | 'calcul' | 'unitats' | 'formulacio' | 'terminologia' | 'lectura_dades';
  title: string;
  note: string;
}

export interface ErrorResolvedPayload {
  /** event_id de l'event error_logged al qual fa referència. */
  error_event_id: EventId;
}

export interface SessionCompletedPayload {
  /**
   * Tipus de sessió registrada.
   * - `micro_3` | `micro_5` | `micro_10` | `micro_15`: sessions de durada fixa (llegat).
   * - `free`: estudi lliure sense límit de temps.
   */
  session_type: 'micro_3' | 'micro_5' | 'micro_10' | 'micro_15' | 'free';
  /**
   * Durada en minuts. Per a sessions lliures (`free`) és 0 (durada no mesurada).
   */
  duration_minutes: number;
  items_worked: number;
}

export interface SettingsChangedPayload {
  key: string;
  value: string | number | boolean;
}

export type EventPayload =
  | CardReviewedPayload
  | ErrorLoggedPayload
  | ErrorResolvedPayload
  | SessionCompletedPayload
  | SettingsChangedPayload;

// ─── Event ────────────────────────────────────────────────────────────────────

/**
 * Registre immutable d'una acció de la usuaria.
 * Versió d'esquema actual: 1.
 */
export interface ProgressEvent {
  event_id: EventId;
  device_id: DeviceId;
  timestamp: string;        // ISO 8601
  schema_version: 1;
  event_type: EventType;
  payload: EventPayload;
}

// ─── Projeccions (cachés reconstruïbles) ──────────────────────────────────────

/**
 * Estat actual d'una targeta, derivat dels events card_reviewed.
 * Clau primària: card_id.
 * Tots els camps SRS estan garantits (Pas 2B-4).
 */
export interface CardState extends SrsCardState {
  card_id: string;
  level: 'facil' | 'be' | 'dificil' | 'oblidada' | 'nova';
  /** ISO 8601 de l'últim repàs. */
  last_reviewed_at: string | null;
  review_count: number;
}

/** Estat complet d'una targeta amb tots els camps SRS garantits. */
export type ReconstructedCardState = CardState;

/**
 * Entrada del registre d'errors, derivada dels events error_logged / error_resolved.
 * Clau primària: event_id (de l'error_logged).
 */
export interface PersistedError {
  /** event_id de l'event error_logged que va crear aquest registre. */
  event_id: EventId;
  rule_id: string;
  subject: 'QUIMICA' | 'BIOLOGIA' | 'MATEMATIQUES';
  error_type: 'concepte' | 'calcul' | 'unitats' | 'formulacio' | 'terminologia' | 'lectura_dades';
  title: string;
  note: string;
  logged_at: string;         // ISO 8601
  resolved: boolean;
  resolved_at: string | null; // ISO 8601
}

// ─── Configuració ─────────────────────────────────────────────────────────────

export interface AppSettings {
  /** Capacitat setmanal d'estudi en hores (PLN-02: 4–6 h). */
  weeklyHoursTarget: number;
  /** Any de l'examen. */
  examYear: number;
  /** Estat del planificador acadèmic i checklist personal (opcional per compatibilitat retroactiva). */
  planner?: PlannerState;
}

export const DEFAULT_SETTINGS: AppSettings = {
  weeklyHoursTarget: 5,
  examYear: 2027,
};

// ─── Meta ─────────────────────────────────────────────────────────────────────

export interface DbMeta {
  /** Versió d'esquema de la BD. */
  schema_version: number;
  /** Identificador del dispositiu generat la primera vegada. */
  device_id: DeviceId;
  /** Versió de les projeccions SRS reconstruïdes (migració històrica). */
  srs_projection_version?: number;
}

// ─── Format de còpia de seguretat (DAT-02) ───────────────────────────────────

export interface BackupFile {
  schema_version: 1;
  app: 'Nivell PAU 2027';
  exported_at: string;
  device_id: DeviceId;
  events: ProgressEvent[];
  settings: AppSettings;
}
