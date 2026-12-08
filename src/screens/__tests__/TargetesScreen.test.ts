import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  buildOptimisticCardState,
  buildDueRecommendations,
  updateDueStatesAfterReview,
  resolveSelectionForRecommendedCard,
} from '../TargetesScreen';
import { resolveFocusedCardIndex } from '../../components/FlashcardViewer';
import {
  LocalProgressRepository,
  hasCompleteSrsState,
} from '../../storage/LocalProgressRepository';
import { deleteDb } from '../../storage/db';
import { formatLocalDate, LocalDateString } from '../../domain/srs/Scheduler';
import { buildRuleStatusMap } from '../../domain/srs/eligibility';
import { CURRICULAR_BLOCKS } from '../../data/curriculum';
import type { Flashcard } from '../../types';

// Dades de mostra exclusives per als tests automatitzats (sense targetes DEMO a l'aplicació)
const confirmedChemRule =
  CURRICULAR_BLOCKS.flatMap((b) => b.rules).find(
    (r) => r.verification_status === 'CONFIRMED_2027'
  )?.rule_id ?? 'QUI-B1-RPECV-GEO';

const INITIAL_FLASHCARDS: Flashcard[] = [
  {
    card_id: 'CARD-QUI-001',
    rule_ids: [confirmedChemRule],
    subject: 'QUIMICA',
    topic: 'Test Química 1',
    front: 'Pregunta Química 1',
    back: 'Resposta Química 1',
    level: 'nova',
  },
  {
    card_id: 'CARD-QUI-002',
    rule_ids: [confirmedChemRule],
    subject: 'QUIMICA',
    topic: 'Test Química 2',
    front: 'Pregunta Química 2',
    back: 'Resposta Química 2',
    level: 'nova',
  },
  {
    card_id: 'CARD-QUI-003',
    rule_ids: [confirmedChemRule],
    subject: 'QUIMICA',
    topic: 'Test Química 3',
    front: 'Pregunta Química 3',
    back: 'Resposta Química 3',
    level: 'nova',
  },
  {
    card_id: 'CARD-QUI-004',
    rule_ids: [confirmedChemRule],
    subject: 'QUIMICA',
    topic: 'Test Química 4',
    front: 'Pregunta Química 4',
    back: 'Resposta Química 4',
    level: 'nova',
  },
  {
    card_id: 'CARD-BIO-001',
    rule_ids: ['BIO-B1-DETALLE'],
    subject: 'BIOLOGIA',
    topic: 'Test Biologia 1',
    front: 'Pregunta Biologia 1',
    back: 'Resposta Biologia 1',
    level: 'nova',
  },
  {
    card_id: 'CARD-BIO-002',
    rule_ids: ['BIO-B1-DETALLE'],
    subject: 'BIOLOGIA',
    topic: 'Test Biologia 2',
    front: 'Pregunta Biologia 2',
    back: 'Resposta Biologia 2',
    level: 'nova',
  },
];

describe('buildOptimisticCardState (Pas 2B-4)', () => {
  let repo: LocalProgressRepository;

  beforeEach(async () => {
    await deleteDb();
    repo = new LocalProgressRepository();
    await repo.init();
  });

  afterEach(async () => {
    await deleteDb();
  });

  it('construeix un CardState SRS complet en la primera valoració (previous = undefined)', () => {
    const now = new Date('2026-11-29T10:00:00.000Z');
    const state = buildOptimisticCardState('CARD-QUI-001', undefined, 4, now);

    expect(hasCompleteSrsState(state)).toBe(true);
    expect(state.card_id).toBe('CARD-QUI-001');
    expect(state.level).toBe('facil');
    expect(state.review_count).toBe(1);
    expect(state.last_reviewed_at).toBe(now.toISOString());
    expect(state.repetitions).toBe(1);
    expect(state.interval_days).toBe(1);
    expect(state.ease_factor).toBe(2.6);
    expect(state.lapses).toBe(0);
    expect(state.last_review_date).toBe(formatLocalDate(now));
    expect(state.last_day_outcome).toBe('positive');
  });

  it('actualitza un CardState existent de forma idèntica a la projecció persistida al repositori', async () => {
    const t1 = new Date('2026-11-20T09:00:00.000Z');
    const t2 = new Date('2026-11-21T09:00:00.000Z');

    await repo.appendEvent({
      event_id: 'opt-ev-1',
      device_id: 'test-device',
      timestamp: t1.toISOString(),
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: 'CARD-QUI-002',
        content_version: '1.0',
        rating: 3,
        review_date: formatLocalDate(t1),
      },
    });
    const optimistic1 = buildOptimisticCardState('CARD-QUI-002', undefined, 3, t1);
    const persisted1 = await repo.getCardState('CARD-QUI-002');
    expect(persisted1).toEqual(optimistic1);

    await repo.appendEvent({
      event_id: 'opt-ev-2',
      device_id: 'test-device',
      timestamp: t2.toISOString(),
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: 'CARD-QUI-002',
        content_version: '1.0',
        rating: 4,
        review_date: formatLocalDate(t2),
      },
    });
    const optimistic2 = buildOptimisticCardState('CARD-QUI-002', optimistic1, 4, t2);
    const persisted2 = await repo.getCardState('CARD-QUI-002');
    expect(persisted2).toEqual(optimistic2);
    expect(optimistic2.review_count).toBe(2);
    expect(optimistic2.level).toBe('facil');
    expect(optimistic2.repetitions).toBe(2);
    expect(optimistic2.interval_days).toBe(6);
  });

  it('mapeja tots els ratings (1..4) al nivell correcte mantenint camps SRS complets', () => {
    const now = new Date('2026-11-29T12:00:00.000Z');
    const expected: Array<[1 | 2 | 3 | 4, string]> = [
      [1, 'oblidada'],
      [2, 'dificil'],
      [3, 'be'],
      [4, 'facil'],
    ];

    for (const [rating, level] of expected) {
      const state = buildOptimisticCardState(`CARD-R-${rating}`, undefined, rating, now);
      expect(state.level).toBe(level);
      expect(hasCompleteSrsState(state)).toBe(true);
    }
  });
});

describe('Integració de recomanacions SRS a TargetesScreen (Fase 3)', () => {
  let repo: LocalProgressRepository;
  const ruleStatusMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

  beforeEach(async () => {
    await deleteDb();
    repo = new LocalProgressRepository();
    await repo.init();
  });

  afterEach(async () => {
    await deleteDb();
  });

  async function seedReview(
    cardId: string,
    reviewDate: LocalDateString,
    rating: 1 | 2 | 3 | 4
  ) {
    await repo.appendEvent({
      event_id: `rec-ev-${cardId}-${reviewDate}-${rating}`,
      device_id: 'test-device',
      timestamp: `${reviewDate}T10:00:00.000Z`,
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: {
        card_id: cardId,
        content_version: '1.0',
        rating,
        review_date: reviewDate,
      },
    });
  }

  it('carrega correctament targetes vençudes i targetes que vencen avui, i exclou les futures', async () => {
    // CARD-QUI-001: repassada 2026-11-25 amb rating 4 -> due_date 2026-11-26 (vençuda respecte 2026-11-29)
    await seedReview('CARD-QUI-001', '2026-11-25', 4);
    // CARD-QUI-002: repassada 2026-11-28 amb rating 4 -> due_date 2026-11-29 (per a avui)
    await seedReview('CARD-QUI-002', '2026-11-28', 4);
    // CARD-QUI-003: repassada 2026-11-29 amb rating 4 -> due_date 2026-11-30 (futura)
    await seedReview('CARD-QUI-003', '2026-11-29', 4);

    const today: LocalDateString = '2026-11-29';
    const dueStates = await repo.listDueCardStates(today);
    const summary = buildDueRecommendations(
      dueStates,
      INITIAL_FLASHCARDS,
      ruleStatusMap,
      today
    );

    expect(summary.totalCount).toBe(2);
    expect(summary.overdue.map((item) => item.card.card_id)).toEqual(['CARD-QUI-001']);
    expect(summary.today.map((item) => item.card.card_id)).toEqual(['CARD-QUI-002']);
  });

  it('exclou targetes vinculades a regles PENDING_VERIFICATION de les recomanacions', async () => {
    const pendingRuleId = CURRICULAR_BLOCKS.flatMap((b) => b.rules).find(
      (r) => r.verification_status === 'PENDING_VERIFICATION'
    )?.rule_id;
    expect(pendingRuleId).toBeDefined();

    const syntheticCatalog: Flashcard[] = [
      ...INITIAL_FLASHCARDS,
      {
        card_id: 'CARD-PENDING-TEST',
        rule_ids: [pendingRuleId!],
        subject: 'QUIMICA',
        topic: 'Pendent verificació',
        front: 'Pregunta',
        back: 'Resposta',
        level: 'nova',
      },
    ];

    await seedReview('CARD-PENDING-TEST', '2026-11-20', 4);
    await seedReview('CARD-QUI-001', '2026-11-20', 4);

    const today: LocalDateString = '2026-11-29';
    const dueStates = await repo.listDueCardStates(today);
    const summary = buildDueRecommendations(
      dueStates,
      syntheticCatalog,
      ruleStatusMap,
      today
    );

    expect(summary.overdue.map((i) => i.card.card_id)).toEqual(['CARD-QUI-001']);
    expect(summary.overdue.some((i) => i.card.card_id === 'CARD-PENDING-TEST')).toBe(false);
    // El catàleg lliure conserva totes les targetes, inclosa la pendent de verificació
    expect(syntheticCatalog.some((c) => c.card_id === 'CARD-PENDING-TEST')).toBe(true);
  });

  it('conserva targetes REFERENCE_2025 segons la política vigent d’elegibilitat', async () => {
    // CARD-BIO-002 té rule_ids: ['BIO-B1-DETALLE'], que és REFERENCE_2025 a curriculum.ts
    expect(ruleStatusMap.get('BIO-B1-DETALLE')).toBe('REFERENCE_2025');
    await seedReview('CARD-BIO-002', '2026-11-20', 4);

    const today: LocalDateString = '2026-11-29';
    const dueStates = await repo.listDueCardStates(today);
    const summary = buildDueRecommendations(
      dueStates,
      INITIAL_FLASHCARDS,
      ruleStatusMap,
      today
    );

    expect(summary.overdue.map((i) => i.card.card_id)).toEqual(['CARD-BIO-002']);
  });

  it('ignora a la presentació estats amb card_id inexistent al catàleg sense esborrar la persistència', async () => {
    await seedReview('CARD-ORPHAN-NOT-IN-CATALOG', '2026-11-20', 4);

    const today: LocalDateString = '2026-11-29';
    const dueStates = await repo.listDueCardStates(today);
    const summary = buildDueRecommendations(
      dueStates,
      INITIAL_FLASHCARDS,
      ruleStatusMap,
      today
    );

    expect(summary.totalCount).toBe(0);
    // La persistència es manté intacta
    const persisted = await repo.getCardState('CARD-ORPHAN-NOT-IN-CATALOG');
    expect(persisted).not.toBeNull();
  });

  it('retorna un resum buit quan no hi ha cap targeta pendent', async () => {
    const today: LocalDateString = '2026-11-29';
    const dueStates = await repo.listDueCardStates(today);
    const summary = buildDueRecommendations(
      dueStates,
      INITIAL_FLASHCARDS,
      ruleStatusMap,
      today
    );

    expect(summary.totalCount).toBe(0);
    expect(summary.overdue).toHaveLength(0);
    expect(summary.today).toHaveLength(0);
  });

  it('actualitza les recomanacions després de valorar una targeta (elimina si passa a futura, manté si segueix avui)', async () => {
    const today: LocalDateString = '2026-11-29';
    const now = new Date('2026-11-29T11:00:00.000Z');

    await seedReview('CARD-QUI-001', '2026-11-25', 4); // vençuda (due 2026-11-26)
    await seedReview('CARD-BIO-001', '2026-11-25', 4); // vençuda (due 2026-11-26)
    const initialDue = await repo.listDueCardStates(today);

    // Valorar CARD-QUI-001 amb rating 4 ('facil') (2n repàs -> interval 6 dies) -> due_date passa a 2026-12-05 (> today) -> surt de pendents
    const prevQui = await repo.getCardState('CARD-QUI-001');
    const updatedQui = buildOptimisticCardState('CARD-QUI-001', prevQui ?? undefined, 4, now);
    expect(updatedQui.due_date).toBe('2026-12-05');

    const afterQui = updateDueStatesAfterReview(initialDue, updatedQui, today);
    expect(afterQui.map((s) => s.card_id)).toEqual(['CARD-BIO-001']);

    // Valorar CARD-BIO-001 el 2026-11-28 amb rating 1 ('oblidada') -> due_date passa a 2026-11-29 (=== today) -> continua a pendents (Avui)
    const prevBio = await repo.getCardState('CARD-BIO-001');
    const updatedBio = buildOptimisticCardState(
      'CARD-BIO-001',
      prevBio ?? undefined,
      1,
      new Date('2026-11-28T11:00:00.000Z')
    );
    expect(updatedBio.due_date).toBe('2026-11-29');

    const afterBio = updateDueStatesAfterReview(afterQui, updatedBio, today);
    expect(afterBio.map((s) => s.card_id)).toEqual(['CARD-BIO-001']);

    const summary = buildDueRecommendations(
      afterBio,
      INITIAL_FLASHCARDS,
      ruleStatusMap,
      today
    );
    expect(summary.overdue).toHaveLength(0);
    expect(summary.today.map((i) => i.card.card_id)).toEqual(['CARD-BIO-001']);
  });

  it('resol l’accés directe a una targeta i canvia el filtre a ALL només si la matèria no coincideix', () => {
    const bioCard = INITIAL_FLASHCARDS.find((c) => c.subject === 'BIOLOGIA')!;
    const quiCard = INITIAL_FLASHCARDS.find((c) => c.subject === 'QUIMICA')!;

    // Si el filtre és QUIMICA i seleccionem una targeta de BIOLOGIA -> canvia a ALL
    expect(resolveSelectionForRecommendedCard(bioCard, 'QUIMICA')).toEqual({
      nextTab: 'repassar',
      nextSubject: 'ALL',
    });

    // Si el filtre ja és QUIMICA i seleccionem una targeta de QUIMICA -> conserva QUIMICA
    expect(resolveSelectionForRecommendedCard(quiCard, 'QUIMICA')).toEqual({
      nextTab: 'repassar',
      nextSubject: 'QUIMICA',
    });

    // Resolució d'índex al visor sobre el catàleg complet
    const idx = resolveFocusedCardIndex(INITIAL_FLASHCARDS, bioCard.card_id);
    expect(idx).toBe(INITIAL_FLASHCARDS.findIndex((c) => c.card_id === bioCard.card_id));
  });

  it('retorna null sense trencar el visor si la targeta enfocada no existeix al catàleg filtrat', () => {
    const chemistryOnly = INITIAL_FLASHCARDS.filter((c) => c.subject === 'QUIMICA');
    const bioCard = INITIAL_FLASHCARDS.find((c) => c.subject === 'BIOLOGIA')!;

    expect(resolveFocusedCardIndex(chemistryOnly, bioCard.card_id)).toBeNull();
    expect(resolveFocusedCardIndex(chemistryOnly, null)).toBeNull();
    expect(resolveFocusedCardIndex([], bioCard.card_id)).toBeNull();
  });
});

// ─── Cobertura específica del comportament de la pestanya Repassar ────────────
//
// Nota: sense jsdom / @testing-library/react no podem renderitzar el component
// TargetesScreen directament. Cobrim el comportament a través de les funcions
// pures exportades, que són exactament les que el component usa per decidir:
//   · Quines targetes rep el FlashcardViewer (recomanades, no tot el catàleg).
//   · Quin estat buit mostrar quan totalCount === 0.
//   · Com s'actualitzen els contadors en valorar una targeta.
//   · Que Explorar conserva el catàleg complet i independent de les recomanacions.
//
describe('Comportament de la pestanya Repassar (funcions pures)', () => {
  let repo: LocalProgressRepository;
  const ruleStatusMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

  beforeEach(async () => {
    await deleteDb();
    repo = new LocalProgressRepository();
    await repo.init();
  });

  afterEach(async () => {
    await deleteDb();
  });

  async function seedReview(
    cardId: string,
    reviewDate: LocalDateString,
    rating: 1 | 2 | 3 | 4
  ) {
    await repo.appendEvent({
      event_id: `rv-${cardId}-${reviewDate}-${rating}`,
      device_id: 'test-device',
      timestamp: `${reviewDate}T10:00:00.000Z`,
      schema_version: 1,
      event_type: 'card_reviewed',
      payload: { card_id: cardId, content_version: '1.0', rating, review_date: reviewDate },
    });
  }

  it('amb zero recomanacions, la llista de targetes per al visor és buida (no es renderitzaria el viewer)', async () => {
    // Cap repàs: no hi ha estats vençuts
    const today: LocalDateString = '2026-11-29';
    const dueStates = await repo.listDueCardStates(today);
    const recs = buildDueRecommendations(dueStates, INITIAL_FLASHCARDS, ruleStatusMap, today);

    expect(recs.totalCount).toBe(0);
    // La llista de targetes que el visor rebria és exactament buida
    const viewerCards = [...recs.overdue, ...recs.today].map((i) => i.card);
    expect(viewerCards).toHaveLength(0);
  });

  it('amb recomanacions, el visor rep exclusivament les targetes recomanades (no tot el catàleg)', async () => {
    const today: LocalDateString = '2026-11-29';
    // Dues targetes vençudes (overdue), una per avui (today), una futura (exclosa)
    await seedReview('CARD-QUI-001', '2026-11-20', 4); // overdue
    await seedReview('CARD-QUI-002', '2026-11-28', 4); // today (due_date = 2026-11-29)
    await seedReview('CARD-QUI-003', '2026-11-29', 4); // future (due_date = 2026-11-30)

    const dueStates = await repo.listDueCardStates(today);
    const recs = buildDueRecommendations(dueStates, INITIAL_FLASHCARDS, ruleStatusMap, today);

    // Exactament 2 recomanades (1 overdue + 1 today), no 3 ni el catàleg complet (6)
    expect(recs.totalCount).toBe(2);
    const viewerCards = [...recs.overdue, ...recs.today].map((i) => i.card);
    expect(viewerCards).toHaveLength(2);

    const viewerCardIds = viewerCards.map((c) => c.card_id);
    expect(viewerCardIds).toContain('CARD-QUI-001');
    expect(viewerCardIds).toContain('CARD-QUI-002');
    expect(viewerCardIds).not.toContain('CARD-QUI-003'); // futura, exclosa
    // El catàleg complet és independent: 6 targetes
    expect(INITIAL_FLASHCARDS).toHaveLength(6);
  });

  it('els comptadors overdue / today reflecteixen correctament els estats', async () => {
    const today: LocalDateString = '2026-11-29';
    await seedReview('CARD-QUI-001', '2026-11-15', 4); // overdue (molt antiga)
    await seedReview('CARD-BIO-001', '2026-11-15', 4); // overdue
    await seedReview('CARD-QUI-002', '2026-11-28', 4); // today

    const dueStates = await repo.listDueCardStates(today);
    const recs = buildDueRecommendations(dueStates, INITIAL_FLASHCARDS, ruleStatusMap, today);

    expect(recs.overdue).toHaveLength(2);
    expect(recs.today).toHaveLength(1);
    expect(recs.totalCount).toBe(3);
    // Tots els buckets correctes
    expect(recs.overdue.every((i) => i.bucket === 'overdue')).toBe(true);
    expect(recs.today.every((i) => i.bucket === 'today')).toBe(true);
  });

  it("en valorar una targeta, s'actualitzen les recomanacions i desapareix del visor si la nova data és futura", async () => {
    const today: LocalDateString = '2026-11-29';
    const now = new Date('2026-11-29T11:00:00.000Z');
    await seedReview('CARD-QUI-001', '2026-11-20', 4); // overdue

    const dueStates = await repo.listDueCardStates(today);
    expect(dueStates).toHaveLength(1);

    // Valorem amb rating 4 (facil): SM-2 → interval 6 dies → due_date = 2026-12-05 (futura)
    const prevState = await repo.getCardState('CARD-QUI-001');
    const updated = buildOptimisticCardState('CARD-QUI-001', prevState ?? undefined, 4, now);
    expect(updated.due_date! > today).toBe(true); // futura

    const afterReview = updateDueStatesAfterReview(dueStates, updated, today);
    expect(afterReview).toHaveLength(0); // desapareix dels pendents

    const recsAfter = buildDueRecommendations(afterReview, INITIAL_FLASHCARDS, ruleStatusMap, today);
    expect(recsAfter.totalCount).toBe(0);
    // El visor seria buit → es mostraria l'estat buit, no el viewer
    const viewerCards = [...recsAfter.overdue, ...recsAfter.today].map((i) => i.card);
    expect(viewerCards).toHaveLength(0);
  });

  it('en valorar amb rating baix, la targeta roman a les recomanacions si due_date === today', async () => {
    const today: LocalDateString = '2026-11-29';
    // Usem 2026-11-28 com a data del repàs perquè rating 1 → interval 1 dia → due = 2026-11-29
    const now = new Date('2026-11-28T11:00:00.000Z');
    await seedReview('CARD-QUI-001', '2026-11-20', 4); // overdue

    const dueStates = await repo.listDueCardStates(today);
    const prevState = await repo.getCardState('CARD-QUI-001');
    const updated = buildOptimisticCardState('CARD-QUI-001', prevState ?? undefined, 1, now);
    expect(updated.due_date).toBe('2026-11-29'); // = today

    const afterReview = updateDueStatesAfterReview(dueStates, updated, today);
    expect(afterReview.some((s) => s.card_id === 'CARD-QUI-001')).toBe(true);

    const recs = buildDueRecommendations(afterReview, INITIAL_FLASHCARDS, ruleStatusMap, today);
    expect(recs.today.some((i) => i.card.card_id === 'CARD-QUI-001')).toBe(true);
  });

  it('Explorar: INITIAL_FLASHCARDS no és alterat per les recomanacions (catàleg complet conservat)', async () => {
    const today: LocalDateString = '2026-11-29';
    await seedReview('CARD-QUI-001', '2026-11-20', 4);

    const dueStates = await repo.listDueCardStates(today);
    buildDueRecommendations(dueStates, INITIAL_FLASHCARDS, ruleStatusMap, today);

    // El catàleg continua intacte amb totes les targetes
    expect(INITIAL_FLASHCARDS).toHaveLength(6);
    // El filtre de matèria sobre el catàleg és independent
    const quimicaOnly = INITIAL_FLASHCARDS.filter((c) => c.subject === 'QUIMICA');
    expect(quimicaOnly.length).toBeGreaterThan(0);
    expect(quimicaOnly.length).toBeLessThan(INITIAL_FLASHCARDS.length);
  });
});
