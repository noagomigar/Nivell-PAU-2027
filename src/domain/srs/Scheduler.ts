/**
 * Scheduler.ts — Motor matemàtic pur del Sistema de Repetició Espaciada (SRS).
 *
 * Implementa les decisions aprovades el 29/11/2026 (O-04, SRS-02, SRS-03, TEC-07–TEC-09):
 * - Algorisme SM-2 adaptat a 4 valoracions:
 *     Oblidada (1) -> qualitat 2 (fallo)
 *     Difícil  (2) -> qualitat 3 (encert)
 *     Bé       (3) -> qualitat 4 (encert)
 *     Fàcil    (4) -> qualitat 5 (encert)
 * - Intervals inicials comuns per a encerts (q >= 3): 1 dia, 6 dies, i després
 *   round(interval_anterior * EF_nou).
 * - Factor de facilidad (EF): inicial 2.5, mínim 1.3, sense límit màxim arbitrari,
 *   arrodonit a 2 decimals mitjançant la fórmula clàssica SM-2.
 * - Dates de dia natural local (`YYYY-MM-DD`) sense desfasaments UTC ni DST.
 * - Control intradiari mitjançant `last_review_date` i `last_day_outcome`.
 *
 * Mòdul pur: sense dependències de React, IndexedDB ni serveis externs.
 */

export type CardRating = 1 | 2 | 3 | 4;
export type Sm2Quality = 2 | 3 | 4 | 5;
export type DayOutcome = 'positive' | 'negative' | 'both';

/** Data local en format `YYYY-MM-DD`. */
export type LocalDateString = string;

export const INITIAL_EASE_FACTOR = 2.5;
export const MIN_EASE_FACTOR = 1.3;

export interface SrsCardState {
  repetitions: number;
  interval_days: number;
  ease_factor: number;
  lapses: number;
  due_date: LocalDateString | null;
  last_review_date: LocalDateString | null;
  last_day_outcome: DayOutcome | null;
}

export interface Scheduler {
  schedule(
    state: SrsCardState,
    rating: CardRating,
    reviewDate: LocalDateString
  ): SrsCardState;
}

const LOCAL_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Valida i desglossa una data `YYYY-MM-DD`. */
function parseLocalDate(dateStr: LocalDateString): { year: number; month: number; day: number } {
  if (!LOCAL_DATE_RE.test(dateStr)) {
    throw new Error(`Data local invàlida: "${dateStr}". S'esperava format YYYY-MM-DD.`);
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  const check = new Date(Date.UTC(y, m - 1, d));
  if (
    check.getUTCFullYear() !== y ||
    check.getUTCMonth() + 1 !== m ||
    check.getUTCDate() !== d
  ) {
    throw new Error(`Data de calendari inexistent: "${dateStr}".`);
  }
  return { year: y, month: m, day: d };
}

/** Formata una instància `Date` a `YYYY-MM-DD` fent servir l'hora local del dispositiu. */
export function formatLocalDate(date: Date): LocalDateString {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Suma `days` dies naturals a una data `YYYY-MM-DD` sense dependre de l'hora
 * ni de canvis d'horari d'estiu/hivern (DST).
 */
export function addLocalDays(dateStr: LocalDateString, days: number): LocalDateString {
  const { year, month, day } = parseLocalDate(dateStr);
  const utc = new Date(Date.UTC(year, month - 1, day + days));
  const y = utc.getUTCFullYear();
  const m = String(utc.getUTCMonth() + 1).padStart(2, '0');
  const d = String(utc.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Retorna l'estat SRS inicial d'una targeta nova sense repassos previs. */
export function createInitialSrsState(): SrsCardState {
  return {
    repetitions: 0,
    interval_days: 0,
    ease_factor: INITIAL_EASE_FACTOR,
    lapses: 0,
    due_date: null,
    last_review_date: null,
    last_day_outcome: null,
  };
}

/** Converteix la valoració de 4 nivells (1–4) a qualitat SM-2 (2–5). */
export function ratingToSm2Quality(rating: CardRating): Sm2Quality {
  switch (rating) {
    case 1: return 2; // Oblidada
    case 2: return 3; // Difícil
    case 3: return 4; // Bé
    case 4: return 5; // Fàcil
  }
}

/**
 * Calcula el nou factor de facilitat segons la fórmula clàssica SM-2:
 *   EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
 * Arrodonit a 2 decimals, amb mínim 1.3 i sense límit màxim arbitrari.
 */
export function computeNextEaseFactor(currentEf: number, quality: Sm2Quality): number {
  const delta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
  const rounded = Math.round((currentEf + delta) * 100) / 100;
  return Math.max(MIN_EASE_FACTOR, rounded);
}

/** Indica si una targeta té una revisió recomanada per a `today` o anterior. */
export function isCardDue(state: SrsCardState, today: LocalDateString): boolean {
  parseLocalDate(today);
  return state.due_date !== null && state.due_date <= today;
}

/**
 * Calcula el següent estat SRS d'una targeta de manera pura i determinista.
 *
 * - Els repassos anticipats i tardans recalculen des de `reviewDate`.
 * - En el mateix dia (`state.last_review_date === reviewDate`), cada targeta pot
 *   aplicar com a màxim una transició positiva i una transició negativa, amb
 *   independència de l'ordre (`positive`, `negative`, `both`, `null`).
 */
export function scheduleCard(
  state: SrsCardState,
  rating: CardRating,
  reviewDate: LocalDateString
): SrsCardState {
  parseLocalDate(reviewDate);

  const quality = ratingToSm2Quality(rating);
  const isPositive = quality >= 3;
  const isSameDay = state.last_review_date === reviewDate;
  const outcomeToday = isSameDay ? state.last_day_outcome : null;

  if (isPositive && (outcomeToday === 'positive' || outcomeToday === 'both')) {
    return { ...state };
  }

  if (!isPositive && (outcomeToday === 'negative' || outcomeToday === 'both')) {
    return { ...state };
  }

  const nextOutcome: DayOutcome =
    outcomeToday === null ? (isPositive ? 'positive' : 'negative') : 'both';

  const nextEf = computeNextEaseFactor(state.ease_factor, quality);

  if (!isPositive) {
    return {
      repetitions: 0,
      interval_days: 1,
      ease_factor: nextEf,
      lapses: state.lapses + 1,
      due_date: addLocalDays(reviewDate, 1),
      last_review_date: reviewDate,
      last_day_outcome: nextOutcome,
    };
  }

  let nextInterval: number;
  if (state.repetitions === 0) {
    nextInterval = 1;
  } else if (state.repetitions === 1) {
    nextInterval = 6;
  } else {
    nextInterval = Math.max(1, Math.round(state.interval_days * nextEf));
  }

  return {
    repetitions: state.repetitions + 1,
    interval_days: nextInterval,
    ease_factor: nextEf,
    lapses: state.lapses,
    due_date: addLocalDays(reviewDate, nextInterval),
    last_review_date: reviewDate,
    last_day_outcome: nextOutcome,
  };
}

/** Implementació per defecte de la interfície `Scheduler` (TEC-07). */
export const sm2Scheduler: Scheduler = {
  schedule: scheduleCard,
};
