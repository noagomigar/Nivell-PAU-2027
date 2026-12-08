import { describe, it, expect } from 'vitest';
import { reconstructCardState, resolveCardReviewDate } from '../reconstruct';
import { formatLocalDate, INITIAL_EASE_FACTOR } from '../Scheduler';
import type { ProgressEvent } from '../../../types/persistence';

function makeCardEvent(
  eventId: string,
  timestamp: string,
  rating: 1 | 2 | 3 | 4,
  reviewDate?: string,
  cardId = 'CARD-QUI-001'
): ProgressEvent {
  return {
    event_id: eventId,
    device_id: 'dev-1',
    timestamp,
    schema_version: 1,
    event_type: 'card_reviewed',
    payload: {
      card_id: cardId,
      content_version: '1.0',
      rating,
      ...(reviewDate !== undefined ? { review_date: reviewDate } : {}),
    },
  };
}

describe('reconstructCardState', () => {
  it('reconstrueix l’estat inicial quan no hi ha events', () => {
    const state = reconstructCardState('CARD-QUI-001', []);
    expect(state).toEqual({
      card_id: 'CARD-QUI-001',
      level: 'nova',
      last_reviewed_at: null,
      review_count: 0,
      repetitions: 0,
      interval_days: 0,
      ease_factor: INITIAL_EASE_FACTOR,
      lapses: 0,
      due_date: null,
      last_review_date: null,
      last_day_outcome: null,
    });
  });

  it('reconstrueix un event positiu', () => {
    const events = [makeCardEvent('ev-1', '2026-11-29T10:00:00.000Z', 3, '2026-11-29')];
    const state = reconstructCardState('CARD-QUI-001', events);

    expect(state.level).toBe('be');
    expect(state.review_count).toBe(1);
    expect(state.last_reviewed_at).toBe('2026-11-29T10:00:00.000Z');
    expect(state.repetitions).toBe(1);
    expect(state.interval_days).toBe(1);
    expect(state.due_date).toBe('2026-11-30');
    expect(state.last_day_outcome).toBe('positive');
  });

  it('reconstrueix un event negatiu', () => {
    const events = [makeCardEvent('ev-1', '2026-11-29T10:00:00.000Z', 1, '2026-11-29')];
    const state = reconstructCardState('CARD-QUI-001', events);

    expect(state.level).toBe('oblidada');
    expect(state.review_count).toBe(1);
    expect(state.repetitions).toBe(0);
    expect(state.lapses).toBe(1);
    expect(state.interval_days).toBe(1);
    expect(state.ease_factor).toBe(2.18);
    expect(state.due_date).toBe('2026-11-30');
    expect(state.last_day_outcome).toBe('negative');
  });

  it('manté les regles intradiàries positives, negatives i both', () => {
    // Bé -> Fàcil (mateix dia: un sol avanç positiu)
    const sameDayPos = reconstructCardState('CARD-QUI-001', [
      makeCardEvent('ev-1', '2026-11-29T09:00:00.000Z', 3, '2026-11-29'),
      makeCardEvent('ev-2', '2026-11-29T12:00:00.000Z', 4, '2026-11-29'),
    ]);
    expect(sameDayPos.review_count).toBe(2);
    expect(sameDayPos.level).toBe('facil');
    expect(sameDayPos.repetitions).toBe(1);
    expect(sameDayPos.interval_days).toBe(1);
    expect(sameDayPos.last_day_outcome).toBe('positive');

    // Oblidada -> Bé -> Oblidada (mateix dia: 1 penalització + 1 avanç -> both)
    const mixed = reconstructCardState('CARD-QUI-001', [
      makeCardEvent('ev-1', '2026-11-29T09:00:00.000Z', 1, '2026-11-29'),
      makeCardEvent('ev-2', '2026-11-29T11:00:00.000Z', 3, '2026-11-29'),
      makeCardEvent('ev-3', '2026-11-29T15:00:00.000Z', 1, '2026-11-29'),
    ]);
    expect(mixed.review_count).toBe(3);
    expect(mixed.level).toBe('oblidada');
    expect(mixed.lapses).toBe(1);
    expect(mixed.repetitions).toBe(1);
    expect(mixed.ease_factor).toBe(2.18);
    expect(mixed.last_day_outcome).toBe('both');
  });

  it('ordena events desordenats cronològicament i filtra altres targetes o tipus', () => {
    const events: ProgressEvent[] = [
      makeCardEvent('ev-3', '2026-12-06T10:00:00.000Z', 4, '2026-12-06'), // 3r encert
      makeCardEvent('other', '2026-12-01T10:00:00.000Z', 1, '2026-12-01', 'CARD-BIO-001'),
      {
        event_id: 'err-1',
        device_id: 'dev-1',
        timestamp: '2026-11-29T12:00:00.000Z',
        schema_version: 1,
        event_type: 'error_logged',
        payload: {
          rule_id: 'QUI-B1-LEWIS',
          subject: 'QUIMICA',
          error_type: 'concepte',
          title: 'Test',
          note: '',
        },
      },
      makeCardEvent('ev-1', '2026-11-29T10:00:00.000Z', 3, '2026-11-29'), // 1r encert
      makeCardEvent('ev-2', '2026-11-30T10:00:00.000Z', 3, '2026-11-30'), // 2n encert
    ];

    const state = reconstructCardState('CARD-QUI-001', events);
    expect(state.review_count).toBe(3);
    expect(state.repetitions).toBe(3);
    expect(state.ease_factor).toBe(2.6);
    expect(state.interval_days).toBe(16);
    expect(state.due_date).toBe('2026-12-22');
  });

  it('desempata empats exactes de timestamp per event_id de manera determinista', () => {
    const ts = '2026-11-29T10:00:00.000Z';
    // Ordre per event_id: 'a-first' (Oblidada) abans que 'b-second' (Bé)
    const eventsAB = [
      makeCardEvent('b-second', ts, 3, '2026-11-29'),
      makeCardEvent('a-first', ts, 1, '2026-11-29'),
    ];
    const eventsBA = [
      makeCardEvent('a-first', ts, 1, '2026-11-29'),
      makeCardEvent('b-second', ts, 3, '2026-11-29'),
    ];

    const state1 = reconstructCardState('CARD-QUI-001', eventsAB);
    const state2 = reconstructCardState('CARD-QUI-001', eventsBA);

    expect(state1).toEqual(state2);
    expect(state1.level).toBe('be'); // l'últim aplicat és 'b-second'
    expect(state1.last_day_outcome).toBe('both');
    expect(state1.lapses).toBe(1);
    expect(state1.repetitions).toBe(1);
  });

  it('deriva la data local des de timestamp en events històrics sense review_date o amb review_date invàlida', () => {
    const ts = '2026-11-29T10:00:00.000Z';
    const expectedLocal = formatLocalDate(new Date(ts));

    const noDateEvent = makeCardEvent('ev-1', ts, 3); // sense review_date
    const invalidDateEvent1 = makeCardEvent('ev-2', '2026-11-30T10:00:00.000Z', 3, '2026-02-29');
    const invalidDateEvent2 = makeCardEvent('ev-3', '2026-12-06T10:00:00.000Z', 4, 'invalid');

    expect(resolveCardReviewDate(noDateEvent)).toBe(expectedLocal);
    expect(resolveCardReviewDate(invalidDateEvent1)).toBe(formatLocalDate(new Date('2026-11-30T10:00:00.000Z')));
    expect(resolveCardReviewDate(invalidDateEvent2)).toBe(formatLocalDate(new Date('2026-12-06T10:00:00.000Z')));

    const state = reconstructCardState('CARD-QUI-001', [noDateEvent, invalidDateEvent1]);
    expect(state.repetitions).toBe(2);
    expect(state.interval_days).toBe(6);
  });

  it('conserva intactes els events originals sense mutar l’array ni els objectes', () => {
    const ev1 = makeCardEvent('ev-2', '2026-11-30T10:00:00.000Z', 3);
    const ev2 = makeCardEvent('ev-1', '2026-11-29T10:00:00.000Z', 1, 'bad-date');
    Object.freeze(ev1.payload);
    Object.freeze(ev1);
    Object.freeze(ev2.payload);
    Object.freeze(ev2);
    const events = Object.freeze([ev1, ev2]);

    const state = reconstructCardState('CARD-QUI-001', events);
    expect(state.review_count).toBe(2);
    expect(events[0].event_id).toBe('ev-2'); // ordre original intacte
    expect((ev2.payload as { review_date?: string }).review_date).toBe('bad-date'); // payload intacte
  });

  it('rebutja events amb rating invàlid (0, 5 o absent)', () => {
    const rating0 = makeCardEvent('ev-r0', '2026-11-29T10:00:00.000Z', 0 as unknown as 1, '2026-11-29');
    const rating5 = makeCardEvent('ev-r5', '2026-11-29T10:00:00.000Z', 5 as unknown as 1, '2026-11-29');
    const ratingMissing = {
      event_id: 'ev-rm',
      device_id: 'dev-1',
      timestamp: '2026-11-29T10:00:00.000Z',
      schema_version: 1 as const,
      event_type: 'card_reviewed' as const,
      payload: { card_id: 'CARD-QUI-001', content_version: '1.0' } as unknown as ProgressEvent['payload'],
    };

    expect(() => reconstructCardState('CARD-QUI-001', [rating0])).toThrow(/ev-r0.*rating/i);
    expect(() => reconstructCardState('CARD-QUI-001', [rating5])).toThrow(/ev-r5.*rating/i);
    expect(() => reconstructCardState('CARD-QUI-001', [ratingMissing])).toThrow(/ev-rm.*rating/i);
  });

  it('rebutja events amb timestamp invàlid (fins i tot amb review_date vàlida) o absent', () => {
    const badTs = makeCardEvent('ev-bad-ts', 'not-a-timestamp', 3, '2026-11-29');
    const missingTs = makeCardEvent('ev-no-ts', '', 3, '2026-11-29');

    expect(() => reconstructCardState('CARD-QUI-001', [badTs])).toThrow(/ev-bad-ts.*timestamp/i);
    expect(() => reconstructCardState('CARD-QUI-001', [missingTs])).toThrow(/ev-no-ts.*timestamp/i);
  });

  it('rebutja events amb event_id absent o buit', () => {
    const emptyId = makeCardEvent('', '2026-11-29T10:00:00.000Z', 3, '2026-11-29');
    const whitespaceId = makeCardEvent('   ', '2026-11-29T10:00:00.000Z', 3, '2026-11-29');
    const missingId = makeCardEvent(undefined as unknown as string, '2026-11-29T10:00:00.000Z', 3, '2026-11-29');

    expect(() => reconstructCardState('CARD-QUI-001', [emptyId])).toThrow(/event_id/i);
    expect(() => reconstructCardState('CARD-QUI-001', [whitespaceId])).toThrow(/event_id/i);
    expect(() => reconstructCardState('CARD-QUI-001', [missingId])).toThrow(/event_id/i);
  });

  it('ordena correctament timestamps equivalents expressats en zones horàries diferents', () => {
    // 2026-11-29T10:00:00.000Z === 2026-11-29T11:00:00.000+01:00 (mateix instant!)
    // Com que l'instant és idèntic, desempata per event_id ('a-neg' abans que 'b-pos')
    const tzEvents = [
      makeCardEvent('b-pos', '2026-11-29T11:00:00.000+01:00', 3, '2026-11-29'),
      makeCardEvent('a-neg', '2026-11-29T10:00:00.000Z', 1, '2026-11-29'),
    ];
    const reversed = [tzEvents[1], tzEvents[0]];

    const s1 = reconstructCardState('CARD-QUI-001', tzEvents);
    const s2 = reconstructCardState('CARD-QUI-001', reversed);
    expect(s1).toEqual(s2);
    expect(s1.last_day_outcome).toBe('both');
    expect(s1.lapses).toBe(1);
    expect(s1.repetitions).toBe(1);

    // Instant anterior amb offset (+02:00) davant d'un instant posterior en UTC:
    // 09:30+02:00 (= 07:30Z) va ABANS que 08:00Z, encara que '09' > '08' lexicogràficament
    const earlierOffset = makeCardEvent('ev-2', '2026-11-29T09:30:00.000+02:00', 1, '2026-11-29');
    const laterUtc = makeCardEvent('ev-1', '2026-11-29T08:00:00.000Z', 3, '2026-11-29');
    const ordered = reconstructCardState('CARD-QUI-001', [laterUtc, earlierOffset]);
    expect(ordered.last_reviewed_at).toBe('2026-11-29T08:00:00.000Z');
    expect(ordered.level).toBe('be');
    expect(ordered.last_day_outcome).toBe('both');
  });
});
