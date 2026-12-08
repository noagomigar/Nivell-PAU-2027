/**
 * TargetesScreen.tsx
 *
 * Pantalla de targetes d'estudi.
 * Fase F2: les valoracions es persisteixen a IndexedDB (DAT-01).
 * L'estat de cada targeta es carrega des del repositori en obrir la pantalla.
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { SubjectId, Flashcard } from '../types';
import { INITIAL_FLASHCARDS } from '../data/mockData';
import { SYLLABUS_FLASHCARDS } from '../data/syllabus';
import { CURRICULAR_BLOCKS } from '../data/curriculum';
import type { ProgressRepository } from '../storage/ProgressRepository';
import type { CardState } from '../types/persistence';
import { recordCardReview } from '../storage/eventFactory';
import {
  createInitialSrsState,
  formatLocalDate,
  LocalDateString,
  scheduleCard,
} from '../domain/srs/Scheduler';
import { ratingToCardLevel } from '../domain/srs/reconstruct';
import {
  buildRuleStatusMap,
  isCardEligibleForSrsRecommendations,
  RuleStatusLookup,
} from '../domain/srs/eligibility';
import {
  FlashcardViewer,
  FlashcardFocusRequest,
} from '../components/FlashcardViewer';
import { SubjectBadge } from '../components/SubjectBadge';
import { PlaceholderNotice } from '../components/PlaceholderNotice';
import {
  Layers,
  RotateCcw,
  Filter,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface TargetesScreenProps {
  repo: ProgressRepository | null;
  repoReady: boolean;
}

/** Construeix l'estat SRS complet per a l'actualització optimista de la UI després d'una valoració. */
export function buildOptimisticCardState(
  cardId: string,
  previous: CardState | undefined,
  rating: 1 | 2 | 3 | 4,
  now: Date = new Date()
): CardState {
  const reviewDate = formatLocalDate(now);
  const nextSrs = scheduleCard(
    previous ?? createInitialSrsState(),
    rating,
    reviewDate
  );
  return {
    card_id: cardId,
    level: ratingToCardLevel(rating),
    last_reviewed_at: now.toISOString(),
    review_count: (previous?.review_count ?? 0) + 1,
    ...nextSrs,
  };
}

export interface DueRecommendationItem {
  card: Flashcard;
  state: CardState;
  bucket: 'overdue' | 'today';
}

export interface DueRecommendationsSummary {
  overdue: DueRecommendationItem[];
  today: DueRecommendationItem[];
  totalCount: number;
}

/**
 * Relaciona els estats pendents retornats pel repositori amb el catàleg actual,
 * ignora els `card_id` inexistents al catàleg, aplica l'elegibilitat curricular
 * i separa entre vençudes (`due_date < today`) i per a avui (`due_date === today`).
 */
export function buildDueRecommendations(
  dueStates: readonly CardState[],
  catalog: readonly Flashcard[],
  ruleStatuses: RuleStatusLookup,
  today: LocalDateString
): DueRecommendationsSummary {
  const catalogById = new Map<string, Flashcard>(
    catalog.map((card) => [card.card_id, card])
  );
  const overdue: DueRecommendationItem[] = [];
  const todayItems: DueRecommendationItem[] = [];

  for (const state of dueStates) {
    const card = catalogById.get(state.card_id);
    if (!card) continue;
    if (!isCardEligibleForSrsRecommendations(card, ruleStatuses)) continue;
    if (state.due_date === null || state.due_date > today) continue;

    if (state.due_date < today) {
      overdue.push({ card, state, bucket: 'overdue' });
    } else {
      todayItems.push({ card, state, bucket: 'today' });
    }
  }

  return {
    overdue,
    today: todayItems,
    totalCount: overdue.length + todayItems.length,
  };
}

/**
 * Actualitza en memòria la llista d'estats pendents després d'una valoració
 * sense fer una consulta duplicada al repositori.
 */
export function updateDueStatesAfterReview(
  currentDueStates: readonly CardState[],
  updatedState: CardState,
  today: LocalDateString
): CardState[] {
  const withoutCard = currentDueStates.filter(
    (s) => s.card_id !== updatedState.card_id
  );
  if (updatedState.due_date === null || updatedState.due_date > today) {
    return withoutCard;
  }
  return [...withoutCard, updatedState].sort((a, b) => {
    const dateDiff = (a.due_date as string).localeCompare(b.due_date as string);
    if (dateDiff !== 0) return dateDiff;
    return a.card_id < b.card_id ? -1 : a.card_id > b.card_id ? 1 : 0;
  });
}

/** Resol la pestanya i el filtre de matèria necessaris per enfocar una targeta recomanada. */
export function resolveSelectionForRecommendedCard(
  card: Pick<Flashcard, 'card_id' | 'subject'>,
  currentSubject: 'ALL' | SubjectId
): {
  nextTab: 'repassar';
  nextSubject: 'ALL' | SubjectId;
} {
  return {
    nextTab: 'repassar',
    nextSubject:
      currentSubject !== 'ALL' && currentSubject !== card.subject
        ? 'ALL'
        : currentSubject,
  };
}

const COMPACT_RECOMMENDATIONS_LIMIT = 6;

export const TargetesScreen: React.FC<TargetesScreenProps> = ({ repo, repoReady }) => {
  const [selectedSubject, setSelectedSubject] = useState<'ALL' | SubjectId>('ALL');
  const [activeTab, setActiveTab] = useState<'repassar' | 'explorar'>('repassar');
  const [cardStates, setCardStates] = useState<Record<string, CardState>>({});
  const [dueStates, setDueStates] = useState<CardState[]>([]);
  const [recommendationsToday, setRecommendationsToday] = useState<LocalDateString>(
    () => formatLocalDate(new Date())
  );
  const [dueLoadError, setDueLoadError] = useState<string | null>(null);
  const [showAllRecommendations, setShowAllRecommendations] = useState(false);
  const [focusRequest, setFocusRequest] = useState<FlashcardFocusRequest | null>(null);

  const ruleStatusMap = useMemo(
    () => buildRuleStatusMap(CURRICULAR_BLOCKS),
    []
  );

  // ── Carrega els estats de targetes i pendents SRS des del repositori ──────
  const reloadCardStates = useCallback(async () => {
    if (!repo) return;
    const today = formatLocalDate(new Date());
    setRecommendationsToday(today);

    const [statesResult, dueResult] = await Promise.allSettled([
      repo.listCardStates(),
      repo.listDueCardStates(today),
    ]);

    if (statesResult.status === 'fulfilled') {
      const map: Record<string, CardState> = {};
      statesResult.value.forEach((s) => { map[s.card_id] = s; });
      setCardStates(map);
    }

    if (dueResult.status === 'fulfilled') {
      setDueStates(dueResult.value);
      setDueLoadError(null);
    } else {
      setDueStates([]);
      setDueLoadError('No s\'han pogut carregar les recomanacions pendents.');
    }
  }, [repo]);

  useEffect(() => {
    if (repoReady && repo) {
      reloadCardStates();
    }
  }, [repo, repoReady, reloadCardStates]);

  // Refresca la data local i les recomanacions si l'usuària torna a la pestanya (p. ex. canvi de dia)
  useEffect(() => {
    if (!repoReady || !repo || typeof document === 'undefined') return;
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        reloadCardStates();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [repo, repoReady, reloadCardStates]);

  // ── Callback de valoració (persisteix event card_reviewed) ───────────────
  const handleRate = useCallback(
    async (card: Flashcard, rating: 1 | 2 | 3 | 4) => {
      if (!repo) return;
      try {
        const now = new Date();
        const today = formatLocalDate(now);
        await recordCardReview({
          card_id: card.card_id,
          content_version: '1.0',
          rating,
          review_date: today,
        });
        let updatedCardState: CardState | null = null;
        // Actualitza l'estat local immediatament amb l'estat SRS complet de scheduleCard
        setCardStates((prev) => {
          updatedCardState = buildOptimisticCardState(
            card.card_id,
            prev[card.card_id],
            rating,
            now
          );
          return {
            ...prev,
            [card.card_id]: updatedCardState,
          };
        });
        setRecommendationsToday(today);
        if (updatedCardState) {
          const nextState = updatedCardState;
          setDueStates((prevDue) =>
            updateDueStatesAfterReview(prevDue, nextState, today)
          );
        }
      } catch (err) {
        console.error('Error en registrar el repàs:', err);
      }
    },
    [repo]
  );

  const allCards = useMemo(
    () => [...SYLLABUS_FLASHCARDS, ...INITIAL_FLASHCARDS],
    []
  );

  const recommendations = useMemo(
    () =>
      buildDueRecommendations(
        dueStates,
        allCards,
        ruleStatusMap,
        recommendationsToday
      ),
    [dueStates, allCards, ruleStatusMap, recommendationsToday]
  );

  const handleSelectRecommendation = useCallback(
    (card: Flashcard) => {
      const { nextTab, nextSubject } = resolveSelectionForRecommendedCard(
        card,
        selectedSubject
      );
      setActiveTab(nextTab);
      if (nextSubject !== selectedSubject) {
        setSelectedSubject(nextSubject);
      }
      setFocusRequest((prev) => ({
        cardId: card.card_id,
        requestKey: (prev?.requestKey ?? 0) + 1,
      }));
    },
    [selectedSubject]
  );

  const filteredCards = allCards.filter((card) => {
    if (selectedSubject === 'ALL') return true;
    return card.subject === selectedSubject;
  });

  const reviewedCount = Object.keys(cardStates).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Capçalera */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
          <span className="text-xs mono" style={{ color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Sistema de Repetició Espaciada · SRS-01
          </span>
          <span className="placeholder-tag">Temari + DEMO</span>
        </div>
        <h1 style={{ marginTop: '0.2rem', marginBottom: '0.35rem' }}>Targetes d'Estudi</h1>
        <p>
          Consolida la memòria a llarg termini mitjançant recuperació activa. Cada targeta està enllaçada directament a una regla canònica del temari oficial.{' '}
          <em>({SYLLABUS_FLASHCARDS.length} targetes reals del temari + {INITIAL_FLASHCARDS.length} de demostració. Les valoracions es guarden a IndexedDB.)</em>
        </p>
      </section>

      {/* Estat de persistència */}
      {repoReady && reviewedCount > 0 && (
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.45rem 0.75rem', borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--status-confirmed-bg)',
            border: '1px solid var(--status-confirmed-border)',
            fontSize: '0.78rem', color: 'var(--status-confirmed-text)',
          }}
        >
          <CheckCircle2 size={13} />
          <span>
            {reviewedCount} targeta{reviewedCount !== 1 ? 's' : ''} amb valoració guardada a IndexedDB (DAT-01).
          </span>
        </div>
      )}

      {/* Pestanyes */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.25rem' }}>
        <button
          onClick={() => setActiveTab('repassar')}
          style={{
            padding: '0.5rem 1rem',
            borderBottom: activeTab === 'repassar' ? '2px solid var(--chem-primary)' : '2px solid transparent',
            color: activeTab === 'repassar' ? 'var(--chem-primary)' : 'var(--text-secondary)',
            fontWeight: activeTab === 'repassar' ? 700 : 500, fontSize: '0.9rem',
            display: 'flex', alignItems: 'center', gap: '0.4rem',
          }}
        >
          <RotateCcw size={15} />
          Repassar
        </button>

        <button
          onClick={() => setActiveTab('explorar')}
          style={{
            padding: '0.5rem 1rem',
            borderBottom: activeTab === 'explorar' ? '2px solid var(--chem-primary)' : '2px solid transparent',
            color: activeTab === 'explorar' ? 'var(--chem-primary)' : 'var(--text-secondary)',
            fontWeight: activeTab === 'explorar' ? 700 : 500, fontSize: '0.9rem',
            display: 'flex', alignItems: 'center', gap: '0.4rem',
          }}
        >
          <Layers size={15} />
          Explorar per matèria
        </button>
      </div>

      {/* Filtre per matèria — només visible a Explorar */}
      {activeTab === 'explorar' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="text-xs" style={{ color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Filter size={12} /> Filtrar:
          </span>
          {(['ALL', 'QUIMICA', 'BIOLOGIA'] as const).map((sub) => {
            const isSelected = selectedSubject === sub;
            const label = sub === 'ALL' ? 'Totes les matèries' : sub === 'QUIMICA' ? 'Química' : 'Biologia';
            return (
              <button
                key={sub}
                onClick={() => setSelectedSubject(sub)}
                style={{
                  fontSize: '0.75rem', fontWeight: isSelected ? 600 : 500,
                  padding: '0.25rem 0.65rem', borderRadius: 'var(--radius-full)',
                  backgroundColor: isSelected ? 'var(--chem-soft)' : 'var(--bg-secondary)',
                  color: isSelected ? 'var(--chem-primary)' : 'var(--text-secondary)',
                  border: isSelected ? '1px solid var(--chem-border)' : '1px solid var(--border-subtle)',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      {activeTab === 'repassar' ? (
        <>
          {/* Bloc discret de recomanacions SRS informatives */}
          {repoReady && (
            <section
              className="editorial-card"
              aria-label="Recomanacions de repàs per avui"
              style={{ padding: '0.9rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Clock size={14} style={{ color: 'var(--chem-primary)' }} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Recomanacions per avui
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    (orientatives · accés lliure)
                  </span>
                </div>

                {!dueLoadError && recommendations.totalCount > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                      {recommendations.totalCount} pendent{recommendations.totalCount !== 1 ? 's' : ''}
                    </span>
                    <span style={{ color: 'var(--text-tertiary)' }}>·</span>
                    <span style={{ color: '#924B00', fontWeight: 600 }}>
                      {recommendations.overdue.length} vençud{recommendations.overdue.length !== 1 ? 'es' : 'a'}
                    </span>
                    <span style={{ color: 'var(--text-tertiary)' }}>·</span>
                    <span style={{ color: '#174D38', fontWeight: 600 }}>
                      {recommendations.today.length} per a avui
                    </span>
                  </div>
                )}
              </div>

              {dueLoadError ? (
                <p className="text-xs" style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  {dueLoadError} Pots continuar repassant qualsevol targeta del catàleg.
                </p>
              ) : recommendations.totalCount === 0 ? (
                <p className="text-xs" style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  Cap repàs pendent per avui. Pots explorar o repassar qualsevol targeta lliurement.
                </p>
              ) : (
                (() => {
                  const allItems = [...recommendations.overdue, ...recommendations.today];
                  const visibleItems = showAllRecommendations
                    ? allItems
                    : allItems.slice(0, COMPACT_RECOMMENDATIONS_LIMIT);
                  const hasMore = allItems.length > COMPACT_RECOMMENDATIONS_LIMIT;

                  return (
                    <>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {visibleItems.map(({ card, bucket }) => {
                          const isOverdue = bucket === 'overdue';
                          return (
                            <button
                              key={card.card_id}
                              type="button"
                              onClick={() => handleSelectRecommendation(card)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                padding: '0.3rem 0.6rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--border-subtle)',
                                backgroundColor: 'var(--bg-secondary)',
                                fontSize: '0.78rem',
                                color: 'var(--text-primary)',
                                cursor: 'pointer',
                              }}
                              title={`Anar a ${card.card_id} (${card.topic})`}
                            >
                              <span
                                style={{
                                  fontSize: '0.68rem',
                                  fontWeight: 700,
                                  padding: '0.05rem 0.35rem',
                                  borderRadius: 'var(--radius-full)',
                                  backgroundColor: isOverdue ? '#FFF4E5' : '#EAF3EF',
                                  color: isOverdue ? '#924B00' : '#174D38',
                                  border: `1px solid ${isOverdue ? '#F5CCA0' : '#9DC4B3'}`,
                                }}
                              >
                                {isOverdue ? 'Vençuda' : 'Avui'}
                              </span>
                              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>
                                {card.card_id}
                              </span>
                              <span style={{ fontWeight: 500 }}>{card.topic}</span>
                            </button>
                          );
                        })}
                      </div>

                      {hasMore && (
                        <div>
                          <button
                            type="button"
                            onClick={() => setShowAllRecommendations((v) => !v)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.25rem',
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              color: 'var(--chem-primary)',
                              cursor: 'pointer',
                            }}
                          >
                            {showAllRecommendations ? (
                              <>
                                Mostra'n menys <ChevronUp size={13} />
                              </>
                            ) : (
                              <>
                                Mostra totes ({allItems.length}) <ChevronDown size={13} />
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </>
                  );
                })()
              )}
            </section>
          )}

          {repoReady && recommendations.totalCount === 0 ? (
            /* Estat buit: no hi ha recomanacions pendents */
            <div
              className="editorial-card"
              style={{ padding: '1.25rem 1rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.875rem' }}
            >
              Avui no tens cap repàs recomanat. Pots continuar estudiant qualsevol targeta des de <strong>Explorar</strong>.
            </div>
          ) : repoReady && recommendations.totalCount > 0 ? (
            /* Visor amb únicament les targetes recomanades */
            <FlashcardViewer
              cards={[...recommendations.overdue, ...recommendations.today].map((i) => i.card)}
              cardStates={cardStates}
              onRate={repoReady ? handleRate : undefined}
              focusRequest={focusRequest}
            />
          ) : null /* repositori no llest encara */}

          <PlaceholderNotice
            phase="SRS actiu"
            title="Recomanacions SM-2 orientatives"
            description={`Les recomanacions es calculen sobre el catàleg complet (${SYLLABUS_FLASHCARDS.length + INITIAL_FLASHCARDS.length} targetes) a partir dels repasos persistits a IndexedDB (SM-2). No hi ha cua obligatòria ni límit diari: pots accedir a qualsevol targeta lliurement des d'Explorar.`}
          />
        </>
      ) : (
        /* Catàleg de targetes */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Mostrant {filteredCards.length} targetes actives vinculades a regles del temari:
          </div>

          {filteredCards.map((card) => {
            const state = cardStates[card.card_id];
            const ruleStatus = card.rule_ids
              .map((rid) => ruleStatusMap.get(rid))
              .find((st) => st !== undefined);
            const badgeClass =
              ruleStatus === 'CONFIRMED_2027'
                ? 'badge badge-confirmed'
                : ruleStatus === 'SUPPORT_ONLY'
                ? 'badge badge-nuance'
                : ruleStatus === 'PENDING_VERIFICATION'
                ? 'badge badge-pending'
                : 'badge badge-ref2025';
            const badgeLabel = ruleStatus ?? 'REFERENCE_2025';
            return (
              <div key={card.card_id} className="editorial-card" style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <SubjectBadge subject={card.subject} size="sm" />
                    <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                      {card.card_id} · {card.rule_ids.join(', ')}
                    </span>
                    {card.isDemo ? (
                      <span className="placeholder-tag">DEMO</span>
                    ) : (
                      <span
                        className={badgeClass}
                        style={{ fontSize: '0.68rem' }}
                        title={
                          badgeLabel === 'CONFIRMED_2027'
                            ? 'Contingut confirmat oficialment per a les PAU 2027.'
                            : badgeLabel === 'SUPPORT_ONLY'
                            ? 'Material instrumental de suport (1r de Batxillerat).'
                            : 'Contingut derivat de les orientacions 2025 (REFERENCE_2025). No exhaustiu respecte al currículum vigent.'
                        }
                      >
                        {badgeLabel}
                      </span>
                    )}
                  </div>
                  <span style={{
                    fontSize: '0.72rem', fontWeight: 600,
                    padding: '0.1rem 0.5rem', borderRadius: 'var(--radius-full)',
                    whiteSpace: 'nowrap', flexShrink: 0,
                    backgroundColor: state ? 'var(--status-confirmed-bg)' : 'var(--bg-secondary)',
                    color: state ? 'var(--status-confirmed-text)' : 'var(--text-tertiary)',
                    border: `1px solid ${state ? 'var(--status-confirmed-border)' : 'var(--border-subtle)'}`,
                  }}>
                    {state ? `Nivell: ${state.level} (repàs ×${state.review_count})` : 'Nova (sense repàs)'}
                  </span>
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.35rem' }}>{card.front}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{card.back}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
