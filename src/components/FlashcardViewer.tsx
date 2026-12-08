/**
 * FlashcardViewer.tsx
 *
 * Visor interactiu de targetes.
 * Fase F2: rep un callback `onRate` que persista la valoració a IndexedDB.
 * Si `onRate` no és present (repo no llest), mostra un avís i bloqueja els botons.
 */

import React, { useState, useEffect, useRef } from 'react';
import { Flashcard } from '../types';
import type { CardState } from '../types/persistence';
import { SubjectBadge } from './SubjectBadge';
import { RotateCw, Check, ArrowRight } from 'lucide-react';

export interface FlashcardFocusRequest {
  cardId: string;
  requestKey: number;
}

/**
 * Resol l'índex d'una targeta dins el llistat actual del visor.
 * Retorna `null` si `focusCardId` no és present o no existeix al catàleg filtrat.
 */
export function resolveFocusedCardIndex(
  cards: readonly Pick<Flashcard, 'card_id'>[],
  focusCardId: string | null | undefined
): number | null {
  if (!focusCardId) return null;
  const idx = cards.findIndex((c) => c.card_id === focusCardId);
  return idx >= 0 ? idx : null;
}

interface FlashcardViewerProps {
  cards: Flashcard[];
  /** Estat persistit de cada targeta (per card_id). */
  cardStates?: Record<string, CardState>;
  /**
   * Callback de valoració. Si és undefined, els botons de valoració es mostren
   * desactivats (repo no disponible).
   */
  onRate?: (card: Flashcard, rating: 1 | 2 | 3 | 4) => Promise<void>;
  /** Petició controlada per situar el visor en una targeta concreta sense alterar el catàleg lliure. */
  focusRequest?: FlashcardFocusRequest | null;
}

const RATING_LABELS: Record<1 | 2 | 3 | 4, string> = {
  1: 'Oblidada',
  2: 'Difícil',
  3: 'Bé',
  4: 'Fàcil',
};

const RATING_STYLES: Record<
  1 | 2 | 3 | 4,
  { bg: string; border: string; color: string }
> = {
  1: { bg: '#FBEBEB', border: '#EAA9A9', color: '#932323' },
  2: { bg: '#FFF4E5', border: '#F5CCA0', color: '#924B00' },
  3: { bg: '#EAF3EF', border: '#9DC4B3', color: '#174D38' },
  4: { bg: '#E6F6ED', border: '#8FD6A8', color: '#13592F' },
};

export const FlashcardViewer: React.FC<FlashcardViewerProps> = ({
  cards,
  cardStates = {},
  onRate,
  focusRequest = null,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [saving, setSaving] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);
  const lastHandledRequestKeyRef = useRef<number | null>(null);

  useEffect(() => {
    if (!focusRequest) return;
    if (lastHandledRequestKeyRef.current === focusRequest.requestKey) return;
    lastHandledRequestKeyRef.current = focusRequest.requestKey;

    const targetIndex = resolveFocusedCardIndex(cards, focusRequest.cardId);
    if (targetIndex !== null) {
      setCurrentIndex(targetIndex);
      setIsFlipped(false);
      setLastFeedback(null);
    }
  }, [focusRequest, cards]);

  if (cards.length === 0) {
    return (
      <div className="editorial-card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
        <p>No hi ha targetes pendents en aquest moment.</p>
      </div>
    );
  }

  const currentCard = cards[currentIndex % cards.length];
  const persistedState = cardStates[currentCard.card_id];

  const goTo = (delta: number) => {
    setIsFlipped(false);
    setCurrentIndex((prev) => {
      const next = prev + delta;
      if (next < 0) return cards.length - 1;
      return next % cards.length;
    });
  };

  const handleRate = async (rating: 1 | 2 | 3 | 4) => {
    if (!onRate || saving) return;

    setSaving(true);
    try {
      await onRate(currentCard, rating);
      setLastFeedback(`Guardat a IndexedDB: ${RATING_LABELS[rating]}`);
    } catch {
      setLastFeedback('Error en guardar la valoració.');
    } finally {
      setSaving(false);
      setTimeout(() => {
        setLastFeedback(null);
        setIsFlipped(false);
        goTo(1);
      }, 700);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Targeta interactiva */}
      <div
        className="editorial-card"
        onClick={() => setIsFlipped((v) => !v)}
        style={{
          minHeight: '260px', display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between', cursor: 'pointer',
          backgroundColor: isFlipped ? 'var(--bg-secondary)' : 'var(--bg-surface)',
          borderColor: isFlipped ? 'var(--border-medium)' : 'var(--border-subtle)',
          position: 'relative', padding: '1.5rem',
        }}
        role="button"
        tabIndex={0}
        aria-label="Targeta de repàs. Clica per girar"
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setIsFlipped((v) => !v); }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <SubjectBadge subject={currentCard.subject} size="sm" />
              <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                {currentCard.card_id} · {currentCard.rule_ids.join(', ')}
              </span>
            </div>
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              {currentIndex + 1} de {cards.length}
            </span>
          </div>

          <div style={{ margin: '1rem 0' }}>
            <span style={{
              fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em',
              fontWeight: 700, color: isFlipped ? 'var(--chem-primary)' : 'var(--text-tertiary)',
              display: 'block', marginBottom: '0.4rem',
            }}>
              {isFlipped ? 'Revers (Solució i Criteri)' : 'Anvers (Pregunta / Concepte)'}
            </span>

            <p style={{
              fontSize: isFlipped ? '1.05rem' : '1.15rem',
              fontWeight: isFlipped ? 500 : 600,
              color: 'var(--text-primary)', lineHeight: 1.45,
              fontFamily: isFlipped ? 'var(--font-sans)' : 'var(--font-serif)',
            }}>
              {isFlipped ? currentCard.back : currentCard.front}
            </p>

            {isFlipped && currentCard.details && (
              <div style={{
                marginTop: '1rem', padding: '0.75rem',
                backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.85rem', color: 'var(--text-secondary)',
              }}>
                <strong style={{ color: 'var(--text-primary)' }}>Rigor i evidència oficial:</strong>{' '}
                {currentCard.details}
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.85rem' }}>
          <span className="text-xs" style={{ color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <RotateCw size={13} />
            {isFlipped ? "Clica per veure l'anvers" : 'Clica per girar i revelar resposta'}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.1rem' }}>
            <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
              {currentCard.topic}
            </span>
            {persistedState && (
              <span style={{ fontSize: '0.68rem', color: 'var(--status-confirmed-text)', fontWeight: 600 }}>
                Nivell: {persistedState.level} · repàs ×{persistedState.review_count}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Botons d'avaluació */}
      {isFlipped && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="text-xs" style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
              Com de bé recordaves aquesta resposta?
            </span>
            <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>
              {onRate ? 'Es guardarà a IndexedDB' : 'IndexedDB no llest'}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
            {([1, 2, 3, 4] as const).map((rating) => {
              const s = RATING_STYLES[rating];
              return (
                <button
                  key={rating}
                  onClick={(e) => { e.stopPropagation(); handleRate(rating); }}
                  disabled={!onRate || saving}
                  style={{
                    padding: '0.65rem 0.4rem',
                    backgroundColor: s.bg, border: `1px solid ${s.border}`,
                    borderRadius: 'var(--radius-md)',
                    color: s.color, fontSize: '0.825rem', fontWeight: 600,
                    textAlign: 'center',
                    opacity: (!onRate || saving) ? 0.5 : 1,
                    cursor: (!onRate || saving) ? 'not-allowed' : 'pointer',
                  }}
                >
                  {RATING_LABELS[rating]}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Feedback de registre */}
      {lastFeedback && (
        <div style={{
          backgroundColor: 'var(--status-confirmed-bg)',
          border: '1px solid var(--status-confirmed-border)',
          color: 'var(--status-confirmed-text)',
          padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)',
          fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: '0.5rem',
        }}>
          <Check size={16} />
          <span>{lastFeedback}</span>
        </div>
      )}

      {/* Navegació */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem' }}>
        <button
          onClick={() => goTo(-1)}
          style={{
            fontSize: '0.8rem', color: 'var(--text-secondary)',
            padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          Anterior
        </button>
        <button
          onClick={() => goTo(1)}
          style={{
            fontSize: '0.8rem', color: 'var(--chem-primary)', fontWeight: 600,
            padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--chem-border)', backgroundColor: 'var(--chem-soft)',
            display: 'flex', alignItems: 'center', gap: '0.35rem',
          }}
        >
          Següent targeta <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};
