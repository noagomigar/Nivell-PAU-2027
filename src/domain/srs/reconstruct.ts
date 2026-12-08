/**
 * reconstruct.ts — Reconstrucció pura de l'estat SRS a partir d'events `card_reviewed`.
 *
 * Sense dependències de React, IndexedDB ni serveis externs.
 */

import {
  CardRating,
  LocalDateString,
  addLocalDays,
  createInitialSrsState,
  formatLocalDate,
  scheduleCard,
} from './Scheduler';
import type {
  CardReviewedPayload,
  CardState,
  ProgressEvent,
  ReconstructedCardState,
} from '../../types/persistence';

/** Converteix una valoració numèrica (1–4) al nivell visual de la targeta. */
export function ratingToCardLevel(rating: CardRating): CardState['level'] {
  switch (rating) {
    case 1: return 'oblidada';
    case 2: return 'dificil';
    case 3: return 'be';
    case 4: return 'facil';
  }
}

/**
 * Resol la data local `YYYY-MM-DD` d'un event `card_reviewed`:
 * - Si `payload.review_date` és present i vàlida, la fa servir directament.
 * - Si falta o és invàlida, deriva la data local a partir de `event.timestamp`
 *   sense modificar l'event original.
 */
export function resolveCardReviewDate(event: ProgressEvent): LocalDateString {
  const payload = event.payload as Partial<CardReviewedPayload> | null | undefined;
  const candidate = payload?.review_date;

  if (typeof candidate === 'string') {
    try {
      return addLocalDays(candidate, 0);
    } catch {
      // Si review_date és invàlida, fem fallback al timestamp
    }
  }

  const parsed = new Date(event.timestamp);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`No es pot derivar la data local de l'event "${event.event_id}": timestamp invàlid.`);
  }
  return formatLocalDate(parsed);
}

/** Valida un event `card_reviewed` abans d'ordenar-lo i processar-lo. */
function validateCardReviewedEvent(ev: ProgressEvent, cardId: string): number {
  if (typeof ev.event_id !== 'string' || ev.event_id.trim().length === 0) {
    throw new Error(`Event card_reviewed de la targeta "${cardId}" sense event_id vàlid.`);
  }

  if (typeof ev.timestamp !== 'string' || ev.timestamp.length === 0) {
    throw new Error(`L'event "${ev.event_id}" no té timestamp.`);
  }
  const timestampMs = Date.parse(ev.timestamp);
  if (Number.isNaN(timestampMs)) {
    throw new Error(`L'event "${ev.event_id}" té un timestamp invàlid: "${ev.timestamp}".`);
  }

  const payload = ev.payload as Partial<CardReviewedPayload> | undefined;
  const rating = payload?.rating;
  if (rating !== 1 && rating !== 2 && rating !== 3 && rating !== 4) {
    throw new Error(
      `L'event "${ev.event_id}" té un rating invàlid (${String(rating)}). Valors permesos: 1, 2, 3 o 4.`
    );
  }

  return timestampMs;
}

/**
 * Reconstrueix de manera determinista l'estat complet d'una targeta a partir
 * del registre d'events `card_reviewed`.
 */
export function reconstructCardState(
  cardId: string,
  events: readonly ProgressEvent[]
): ReconstructedCardState {
  const relevantWithTs = events
    .filter(
      (ev) =>
        ev.event_type === 'card_reviewed' &&
        (ev.payload as CardReviewedPayload | undefined)?.card_id === cardId
    )
    .map((ev) => ({
      ev,
      tsMs: validateCardReviewedEvent(ev, cardId),
    }))
    .sort((a, b) => {
      if (a.tsMs !== b.tsMs) return a.tsMs - b.tsMs;
      if (a.ev.event_id < b.ev.event_id) return -1;
      if (a.ev.event_id > b.ev.event_id) return 1;
      return 0;
    });

  let srs = createInitialSrsState();
  let level: CardState['level'] = 'nova';
  let lastReviewedAt: string | null = null;
  let reviewCount = 0;

  for (const { ev } of relevantWithTs) {
    const payload = ev.payload as CardReviewedPayload;
    const reviewDate = resolveCardReviewDate(ev);
    srs = scheduleCard(srs, payload.rating, reviewDate);
    level = ratingToCardLevel(payload.rating);
    lastReviewedAt = ev.timestamp;
    reviewCount += 1;
  }

  return {
    card_id: cardId,
    level,
    last_reviewed_at: lastReviewedAt,
    review_count: reviewCount,
    ...srs,
  };
}
