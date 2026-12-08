import React, { useState, useMemo, useEffect } from 'react';
import {
  SubjectId,
  SyllabusBlock,
  SyllabusTopic,
  SyllabusSubtopic,
} from '../types';
import { CURRICULAR_BLOCKS } from '../data/curriculum';
import {
  getSyllabusBlocksBySubject,
  getSyllabusStats,
  getSubtopicById,
  SYLLABUS_FLASHCARDS,
} from '../data/syllabus';
import { INITIAL_FLASHCARDS } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';
import { PlaceholderNotice } from '../components/PlaceholderNotice';
import {
  Search,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ArrowLeft,
  BookOpen,
  Target,
  Lightbulb,
  FileText,
  ExternalLink,
  Layers,
  Link2,
  ShieldAlert,
  Clock,
  CheckCircle2,
} from 'lucide-react';

interface TemariScreenProps {
  initialSubject?: SubjectId;
  initialSubtopicId?: string;
  completedExerciseIds?: Record<string, boolean>;
  onToggleExerciseCompleted?: (exerciseId: string) => void;
}

export const TemariScreen: React.FC<TemariScreenProps> = ({
  initialSubject = 'QUIMICA',
  initialSubtopicId,
  completedExerciseIds,
  onToggleExerciseCompleted,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(initialSubject);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedBlocks, setExpandedBlocks] = useState<Record<string, boolean>>({
    'QUI-B1': true,
    'BIO-B1': true,
  });
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({
    'QUI-T1.1': true,
    'BIO-T1.1': true,
  });
  const [selectedSubtopicId, setSelectedSubtopicId] = useState<string | null>(
    initialSubtopicId ?? null
  );
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [revealedCardAnswers, setRevealedCardAnswers] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedSubject(initialSubject);
  }, [initialSubject]);

  useEffect(() => {
    if (initialSubtopicId) {
      setSelectedSubtopicId(initialSubtopicId);
    }
  }, [initialSubtopicId]);

  const selectedSubtopic: SyllabusSubtopic | undefined = useMemo(
    () => (selectedSubtopicId ? getSubtopicById(selectedSubtopicId) : undefined),
    [selectedSubtopicId]
  );

  const subjectStats = useMemo(
    () => (selectedSubject === 'MATEMATIQUES' ? null : getSyllabusStats(selectedSubject)),
    [selectedSubject]
  );

  const syllabusBlocks: SyllabusBlock[] = useMemo(() => {
    if (selectedSubject === 'MATEMATIQUES') return [];
    const blocks = getSyllabusBlocksBySubject(selectedSubject);
    if (!searchQuery.trim()) return blocks;

    const q = searchQuery.toLowerCase();
    return blocks
      .map((block) => {
        const blockMatches =
          block.title.toLowerCase().includes(q) ||
          block.code.toLowerCase().includes(q);
        if (blockMatches) return block;

        const matchingTopics = block.topics
          .map((topic) => {
            const topicMatches =
              topic.title.toLowerCase().includes(q) ||
              topic.code.toLowerCase().includes(q);
            if (topicMatches) return topic;

            const matchingSubtopics = topic.subtopics.filter(
              (sub) =>
                sub.title.toLowerCase().includes(q) ||
                sub.subtopic_id.toLowerCase().includes(q) ||
                sub.code.toLowerCase().includes(q) ||
                sub.theory_summary.toLowerCase().includes(q) ||
                sub.key_concepts.some((c) => c.toLowerCase().includes(q)) ||
                sub.rule_ids.some((r) => r.toLowerCase().includes(q))
            );
            return { ...topic, subtopics: matchingSubtopics };
          })
          .filter((topic) => topic.subtopics.length > 0);

        return { ...block, topics: matchingTopics };
      })
      .filter((block) => block.topics.length > 0);
  }, [selectedSubject, searchQuery]);

  const toggleBlock = (blockId: string) => {
    setExpandedBlocks((prev) => ({ ...prev, [blockId]: !prev[blockId] }));
  };

  const toggleTopic = (topicId: string) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const handleSelectSubject = (sub: SubjectId) => {
    setSelectedSubject(sub);
    setSelectedSubtopicId(null);
    setSearchQuery('');
  };

  const handleOpenSubtopic = (subtopicId: string) => {
    const target = getSubtopicById(subtopicId);
    if (target) {
      setSelectedSubject(target.subject);
      setExpandedBlocks((prev) => ({ ...prev, [target.block_id]: true }));
      setExpandedTopics((prev) => ({ ...prev, [target.topic_id]: true }));
    }
    setSelectedSubtopicId(subtopicId);
  };

  // ─── Vista de detall del Subtema ─────────────────────────────────────────
  if (selectedSubtopic) {
    const allAvailableCards = [...SYLLABUS_FLASHCARDS, ...INITIAL_FLASHCARDS];
    const linkedCards = allAvailableCards.filter(
      (c) =>
        selectedSubtopic.flashcard_ids.includes(c.card_id) ||
        c.subtopic_id === selectedSubtopic.subtopic_id
    );
    const isPending = selectedSubtopic.verification_status === 'PENDING_VERIFICATION';
    const isExcluded = selectedSubtopic.is_excluded || selectedSubtopic.verification_status === 'EXCLUDED_2027';

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Fil d'Ariadna i tornar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={() => setSelectedSubtopicId(null)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--chem-primary)',
              padding: '0.35rem 0.6rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <ArrowLeft size={15} />
            Tornar a l'índex del temari
          </button>

          <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
            {selectedSubtopic.subject} · {selectedSubtopic.block_id} · {selectedSubtopic.subtopic_id}
          </span>
        </div>

        {/* Capçalera del Subtema */}
        <section className="editorial-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="placeholder-tag">{selectedSubtopic.code}</span>
              <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                {selectedSubtopic.subtopic_id}
              </span>
              {selectedSubtopic.is_support_content && (
                <span className="badge badge-nuance">Prerequisit / Suport 1r Batx.</span>
              )}
            </div>
            <StatusBadge
              status={selectedSubtopic.verification_status}
              condition={selectedSubtopic.scope_condition}
            />
          </div>

          <h1 style={{ fontSize: '1.35rem', margin: 0 }}>{selectedSubtopic.title}</h1>

          {/* Avisos explícits segons estat */}
          {isExcluded && (
            <div
              style={{
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-medium)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
              }}
            >
              <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
              <div>
                <strong>Contingut NO AVALUABLE a les PAU 2027:</strong>{' '}
                {selectedSubtopic.exclusion_note ||
                  'Aquest apartat figura a la columna de continguts no avaluables en les orientacions oficials. No s’ofereix com a material d’estudi avaluable.'}
              </div>
            </div>
          )}

          {isPending && (
            <div
              style={{
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-medium)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
              }}
            >
              <Clock size={16} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
              <div>
                <strong>Pendent de verificació oficial:</strong> Aquest apartat apareix en calibratges o materials previs, però no s’ha confirmat com a exigible per a PAU 2027. No s’inclou en les recomanacions SRS.
              </div>
            </div>
          )}

          {selectedSubtopic.verification_status === 'REFERENCE_2025' && (
            <div
              style={{
                padding: '0.65rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
              }}
            >
              <strong>Referència orientativa 2025 (no exhaustiva):</strong> Aquest desglossament procedeix de les orientacions de PAU 2025 (SRC-BIO-01), que declaren expressament no ser exhaustives respecte al currículum del Decret 171/2022 i no constitueixen confirmació tancada per a 2027.
            </div>
          )}

          {/* Referències oficials i regles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <strong>Fonts oficials:</strong>
              {selectedSubtopic.official_references.map((ref, idx) => (
                <span key={idx} className="badge badge-pending" style={{ fontSize: '0.72rem' }}>
                  {ref.source_id} · {ref.locator}
                  {ref.url && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ marginLeft: '0.25rem', display: 'inline-flex', color: 'inherit' }}
                      title={`Obrir ${ref.title}`}
                    >
                      <ExternalLink size={11} />
                    </a>
                  )}
                </span>
              ))}
            </div>
            {selectedSubtopic.rule_ids.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
                <strong>Regles de traçabilitat:</strong>
                {selectedSubtopic.rule_ids.map((rid) => (
                  <span key={rid} className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>
                    {rid}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Objectius i conceptes clau (només si no és exclòs) */}
        {!isExcluded && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            <section className="editorial-card" style={{ padding: '1rem' }}>
              <h2 style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: 0 }}>
                <Target size={16} style={{ color: 'var(--chem-primary)' }} />
                Objectius d'aprenentatge
              </h2>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {selectedSubtopic.learning_objectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </section>

            <section className="editorial-card" style={{ padding: '1rem' }}>
              <h2 style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: 0 }}>
                <Lightbulb size={16} style={{ color: 'var(--chem-primary)' }} />
                Conceptes que cal dominar
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {selectedSubtopic.key_concepts.length > 0 ? (
                  selectedSubtopic.key_concepts.map((concept, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '0.78rem',
                        padding: '0.25rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {concept}
                    </span>
                  ))
                ) : (
                  <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    Sense conceptes confirmats.
                  </span>
                )}
              </div>
            </section>
          </div>
        )}

        {/* Teoria explicada */}
        <section className="editorial-card" style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
              <BookOpen size={16} style={{ color: 'var(--chem-primary)' }} />
              Teoria i explicació
            </h2>
            <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>
              {selectedSubtopic.content_status === 'complete'
                ? 'Unitat base desenvolupada'
                : 'Estructura curricular (ampliació per unitats)'}
            </span>
          </div>

          <p style={{ fontSize: '0.9rem', lineHeight: 1.6, margin: 0, color: 'var(--text-primary)' }}>
            {selectedSubtopic.theory_summary}
          </p>

          {selectedSubtopic.theory_sections.map((sec, idx) => (
            <div
              key={idx}
              style={{
                padding: '0.75rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-secondary)',
                borderLeft: '3px solid var(--chem-primary)',
              }}
            >
              <strong style={{ fontSize: '0.85rem', display: 'block', marginBottom: '0.25rem' }}>
                {sec.title}
              </strong>
              <p style={{ fontSize: '0.84rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                {sec.body}
              </p>
            </div>
          ))}
        </section>

        {/* Esquemes i recursos visuals */}
        {selectedSubtopic.visual_resources.length > 0 && (
          <section className="editorial-card" style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h2 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
              <Layers size={16} style={{ color: 'var(--chem-primary)' }} />
              Esquemes i taules de referència
            </h2>
            {selectedSubtopic.visual_resources.map((vis) => (
              <div
                key={vis.resource_id}
                aria-label={vis.alt_text || vis.title}
                style={{
                  padding: '0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem' }}>
                  <strong style={{ fontSize: '0.88rem' }}>{vis.title}</strong>
                  {vis.source_ref && (
                    <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                      {vis.source_ref}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '0 0 0.35rem 0' }}>
                  {vis.description}
                </p>
                {vis.didactic_purpose && (
                  <p style={{ fontSize: '0.76rem', color: 'var(--text-tertiary)', margin: '0 0 0.5rem 0', fontStyle: 'italic' }}>
                    Finalitat didàctica: {vis.didactic_purpose}
                  </p>
                )}
                {vis.table_headers && vis.table_rows && (
                  <div style={{ overflowX: 'auto', marginTop: '0.4rem' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', backgroundColor: 'var(--bg-surface)' }}>
                      <thead>
                        <tr>
                          {vis.table_headers.map((h, hi) => (
                            <th
                              key={hi}
                              style={{
                                textAlign: 'left',
                                padding: '0.45rem 0.6rem',
                                borderBottom: '2px solid var(--border-medium)',
                                backgroundColor: 'var(--bg-secondary)',
                                fontWeight: 700,
                              }}
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {vis.table_rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                style={{
                                  padding: '0.45rem 0.6rem',
                                  borderBottom: '1px solid var(--border-subtle)',
                                  verticalAlign: 'top',
                                  fontWeight: ci === 0 ? 600 : 400,
                                }}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {vis.summary_points && (
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {vis.summary_points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Exercicis de pràctica (estil PAU) */}
        {!isExcluded && !isPending && selectedSubtopic.practice_exercises.length > 0 && (
          <section className="editorial-card" style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h2 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
              <FileText size={16} style={{ color: 'var(--chem-primary)' }} />
              Exercicis de pràctica (estil PAU)
            </h2>
            {selectedSubtopic.practice_exercises.map((ex) => {
              const revealed = !!revealedSolutions[ex.exercise_id];
              return (
                <div
                  key={ex.exercise_id}
                  style={{
                    padding: '0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-medium)',
                    backgroundColor: 'var(--bg-surface)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <strong style={{ fontSize: '0.9rem' }}>{ex.title}</strong>
                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                      {ex.rule_id && (
                        <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                          {ex.rule_id}
                        </span>
                      )}
                      <span className="badge badge-nuance" style={{ fontSize: '0.7rem' }}>
                        Pràctica original estil PAU · {ex.difficulty === 'basic' ? 'Bàsic' : 'Intermedi'}
                      </span>
                    </div>
                  </div>
                  {ex.learning_objective && (
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-tertiary)' }}>
                      <strong>Objectiu:</strong> {ex.learning_objective}
                    </div>
                  )}
                  <p style={{ fontSize: '0.86rem', margin: 0, lineHeight: 1.55, whiteSpace: 'pre-line' }}>{ex.statement}</p>

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSolutions((prev) => ({
                          ...prev,
                          [ex.exercise_id]: !prev[ex.exercise_id],
                        }))
                      }
                      style={{
                        alignSelf: 'flex-start',
                        padding: '0.4rem 0.8rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--chem-primary)',
                        color: 'var(--text-inverse)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                      }}
                    >
                      {revealed ? 'Amagar solució pas a pas' : 'Revelar solució raonada pas a pas'}
                    </button>
                    {onToggleExerciseCompleted && (
                      <button
                        type="button"
                        onClick={() => onToggleExerciseCompleted(ex.exercise_id)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          padding: '0.4rem 0.75rem',
                          borderRadius: 'var(--radius-sm)',
                          border: completedExerciseIds?.[ex.exercise_id]
                            ? '1px solid #16a34a'
                            : '1px solid var(--border-medium)',
                          backgroundColor: completedExerciseIds?.[ex.exercise_id]
                            ? '#dcfce7'
                            : 'var(--bg-secondary)',
                          color: completedExerciseIds?.[ex.exercise_id]
                            ? '#15803d'
                            : 'var(--text-primary)',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                        }}
                      >
                        <CheckCircle2 size={14} />
                        {completedExerciseIds?.[ex.exercise_id]
                          ? 'Exercici completat'
                          : 'Marcar exercici fet'}
                      </button>
                    )}
                  </div>

                  {revealed && (
                    <div
                      style={{
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--bg-secondary)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.35rem',
                        fontSize: '0.83rem',
                      }}
                    >
                      {ex.correct_answer && (
                        <div style={{ marginBottom: '0.25rem' }}>
                          <strong>Resposta correcta:</strong> {ex.correct_answer}
                        </div>
                      )}
                      <strong>Resolució pas a pas:</strong>
                      {ex.step_by_step_solution.map((step, i) => (
                        <div key={i} style={{ color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>
                          {step}
                        </div>
                      ))}
                      {ex.rubric && ex.rubric.length > 0 && (
                        <div style={{ marginTop: '0.35rem', paddingTop: '0.35rem', borderTop: '1px solid var(--border-subtle)' }}>
                          <strong>Criteris d’una resposta completa:</strong>
                          <ul style={{ margin: '0.25rem 0 0 0', paddingLeft: '1.1rem', color: 'var(--text-secondary)' }}>
                            {ex.rubric.map((r, i) => (
                              <li key={i}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        )}

        {/* Targetes vinculades (reals i DEMO) i relacions */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          <section className="editorial-card" style={{ padding: '1rem' }}>
            <h2 style={{ fontSize: '0.95rem', marginTop: 0, marginBottom: '0.5rem' }}>
              Targetes de memòria vinculades ({linkedCards.length})
            </h2>
            {linkedCards.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {linkedCards.map((card) => {
                  const showBack = !!revealedCardAnswers[card.card_id];
                  return (
                    <div
                      key={card.card_id}
                      style={{
                        padding: '0.6rem 0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--bg-secondary)',
                        fontSize: '0.8rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.35rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>{card.card_id}</span>
                        {card.isDemo ? (
                          <span className="placeholder-tag">DEMO</span>
                        ) : (
                          <span className="badge badge-ref2025" style={{ fontSize: '0.65rem' }}>Temari</span>
                        )}
                      </div>
                      <div style={{ fontWeight: 600 }}>{card.front}</div>
                      {showBack && (
                        <div style={{ paddingTop: '0.35rem', borderTop: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}>
                          {card.back}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedCardAnswers((prev) => ({
                            ...prev,
                            [card.card_id]: !prev[card.card_id],
                          }))
                        }
                        style={{
                          alignSelf: 'flex-start',
                          fontSize: '0.73rem',
                          fontWeight: 600,
                          color: 'var(--chem-primary)',
                        }}
                      >
                        {showBack ? 'Amagar resposta ▲' : 'Veure resposta ▼'}
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs" style={{ color: 'var(--text-secondary)', margin: 0 }}>
                Les targetes específiques d’aquest subtema es produiran en la fase de redacció per unitats.
              </p>
            )}
          </section>

          <section className="editorial-card" style={{ padding: '1rem' }}>
            <h2 style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: 0, marginBottom: '0.5rem' }}>
              <Link2 size={15} style={{ color: 'var(--chem-primary)' }} />
              Prerequisits i connexions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.82rem' }}>
              <div>
                <strong>Prerequisits:</strong>{' '}
                {selectedSubtopic.prerequisites.length > 0 ? (
                  <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                    {selectedSubtopic.prerequisites.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleOpenSubtopic(id)}
                        className="mono"
                        style={{
                          fontSize: '0.75rem',
                          padding: '0.1rem 0.4rem',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--chem-primary)',
                        }}
                      >
                        {id}
                      </button>
                    ))}
                  </span>
                ) : (
                  <span style={{ color: 'var(--text-tertiary)' }}>Cap prerequisit previ específic.</span>
                )}
              </div>

              <div>
                <strong>Temes relacionats:</strong>{' '}
                {selectedSubtopic.related_subtopics.length > 0 ? (
                  <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                    {selectedSubtopic.related_subtopics.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleOpenSubtopic(id)}
                        className="mono"
                        style={{
                          fontSize: '0.75rem',
                          padding: '0.1rem 0.4rem',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--chem-primary)',
                        }}
                      >
                        {id}
                      </button>
                    ))}
                  </span>
                ) : (
                  <span style={{ color: 'var(--text-tertiary)' }}>Sense enllaços creuats addicionals.</span>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // ─── Vista principal d'índex: Matèria -> Bloc -> Tema -> Subtema ─────────
  const mathBlocks = CURRICULAR_BLOCKS.filter((b) => b.subject === 'MATEMATIQUES');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Capçalera del Temari */}
      <section>
        <span className="text-xs mono" style={{ color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Biblioteca Curricular Completa · PAU 2027
        </span>
        <h1 style={{ marginTop: '0.2rem', marginBottom: '0.35rem' }}>Temari Oficial</h1>
        <p>
          Estructura jeràrquica completa (Matèria → Bloc → Tema → Subtema) contrastada amb les orientacions vigents de Química i Biologia PAU 2027.
        </p>
      </section>

      {/* Selectors de matèria */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.5rem',
          backgroundColor: 'var(--bg-secondary)',
          padding: '0.35rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        {(
          [
            { id: 'QUIMICA', label: 'Química', color: 'var(--chem-primary)' },
            { id: 'BIOLOGIA', label: 'Biologia', color: 'var(--bio-primary)' },
            { id: 'MATEMATIQUES', label: 'Matemàtiques (suport)', color: 'var(--math-primary)' },
          ] as const
        ).map((tab) => {
          const active = selectedSubject === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectSubject(tab.id)}
              style={{
                padding: '0.65rem 0.5rem',
                borderRadius: 'var(--radius-sm)',
                fontWeight: active ? 700 : 500,
                fontSize: '0.84rem',
                backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                color: active ? tab.color : 'var(--text-secondary)',
                boxShadow: active ? 'var(--shadow-subtle)' : 'none',
                transition: 'all var(--transition-fast)',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Resum de cobertura de la matèria */}
      {subjectStats && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            padding: '0.6rem 0.9rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.78rem',
            color: 'var(--text-secondary)',
            alignItems: 'center',
          }}
        >
          <CheckCircle2 size={14} style={{ color: 'var(--chem-primary)' }} />
          <span>
            <strong>{subjectStats.blocks}</strong> blocs · <strong>{subjectStats.topics}</strong> temes ·{' '}
            <strong>{subjectStats.subtopics}</strong> subtemes
          </span>
          <span style={{ color: 'var(--text-tertiary)' }}>|</span>
          <span>Confirmats 2027: <strong>{subjectStats.confirmed}</strong></span>
          {subjectStats.reference2025 > 0 && (
            <span>· Referència 2025: <strong>{subjectStats.reference2025}</strong></span>
          )}
          {subjectStats.supportOnly > 0 && (
            <span>· Suport 1r: <strong>{subjectStats.supportOnly}</strong></span>
          )}
          {subjectStats.pending > 0 && (
            <span>· Pendents: <strong>{subjectStats.pending}</strong></span>
          )}
          {subjectStats.excluded > 0 && (
            <span>· Exclosos: <strong>{subjectStats.excluded}</strong></span>
          )}
        </div>
      )}

      {/* Cercador */}
      <div style={{ position: 'relative' }}>
        <Search
          size={16}
          style={{
            position: 'absolute',
            left: '0.85rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-tertiary)',
          }}
        />
        <input
          type="text"
          placeholder="Cercar bloc, tema, subtema, concepte o codi (ex. RPECV, CLP, IUPAC, Pedigrí, Kps)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            padding: '0.65rem 1rem 0.65rem 2.5rem',
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-md)',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.875rem',
            color: 'var(--text-primary)',
            outline: 'none',
          }}
        />
      </div>

      {/* Matemàtiques: matèria de suport (SUB-03) */}
      {selectedSubject === 'MATEMATIQUES' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <PlaceholderNotice
            phase="Matèria de suport · SUB-02 / SUB-03"
            title="Matemàtiques és una matèria de suport"
            description="Segons PRODUCT_SPEC.md, Matemàtiques dóna suport instrumental a Química i Biologia, però no es constitueix com a tercera matèria PAU completa sense fonts oficials registrades."
          />
          {mathBlocks.map((block) => (
            <div key={block.block_id} className="editorial-card" style={{ padding: '1rem 1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <span className="placeholder-tag">{block.code}</span>
                <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>{block.block_id}</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.35rem 0' }}>{block.title}</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>{block.description}</p>
            </div>
          ))}
        </div>
      ) : (
        /* Blocs -> Temes -> Subtemes */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {selectedSubject === 'BIOLOGIA' && (
            <PlaceholderNotice
              phase="Abast oficial Biologia · SRC-BIO-07 vs. SRC-BIO-01"
              title="Set blocs oficials confirmats · Detall 2025 orientatiu i no exhaustiu"
              description="La fitxa oficial vigent (SRC-BIO-07) confirma els 7 blocs i els procediments transversals. Les orientacions detallades enllaçades corresponen a PAU 2025 (SRC-BIO-01, REFERENCE_2025) i declaren expressament que el seu desglossament no és exhaustiu respecte al currículum del Decret 171/2022."
            />
          )}

          {selectedSubject === 'QUIMICA' && (
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Estructura oficial PAU 2027 · 3 apartats i 12 subapartats (SRC-QUI-01)
            </div>
          )}

          {syllabusBlocks.map((block, blockIdx) => {
            const prevBlock = blockIdx > 0 ? syllabusBlocks[blockIdx - 1] : null;
            const showComplementaryHeader =
              selectedSubject === 'QUIMICA' &&
              block.section_kind === 'complementary' &&
              prevBlock?.section_kind !== 'complementary';
            const blockExpanded = searchQuery.trim() ? true : (expandedBlocks[block.block_id] ?? false);
            return (
              <React.Fragment key={block.block_id}>
                {showComplementaryHeader && (
                  <div
                    style={{
                      marginTop: '0.5rem',
                      paddingTop: '0.75rem',
                      borderTop: '1px dashed var(--border-medium)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--text-secondary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    Mòduls complementaris transversals (Formulació, Suport 1r Batx., Pràctiques i Seguretat CLP)
                  </div>
                )}
              <div className="editorial-card" style={{ padding: 0, overflow: 'hidden' }}>
                {/* Capçalera de Bloc */}
                <div
                  onClick={() => toggleBlock(block.block_id)}
                  style={{
                    padding: '1rem 1.25rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    backgroundColor: 'var(--bg-surface)',
                    borderBottom: blockExpanded ? '1px solid var(--border-subtle)' : 'none',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
                      <span className="placeholder-tag">{block.code}</span>
                      <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>{block.block_id}</span>
                      <StatusBadge status={block.verification_status} />
                    </div>
                    <h3 style={{ fontSize: '1.05rem', margin: 0 }}>{block.title}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem', marginBottom: 0 }}>
                      {block.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    style={{ padding: '0.35rem', color: 'var(--text-secondary)' }}
                    aria-label={blockExpanded ? 'Plegar bloc' : 'Desplegar bloc'}
                  >
                    {blockExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                </div>

                {/* Llista de Temes dins del Bloc */}
                {blockExpanded && (
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {block.topics.map((topic: SyllabusTopic) => {
                      const topicExpanded = searchQuery.trim() ? true : (expandedTopics[topic.topic_id] ?? false);
                      return (
                        <div
                          key={topic.topic_id}
                          style={{ borderTop: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
                        >
                          {/* Capçalera de Tema */}
                          <div
                            onClick={() => toggleTopic(topic.topic_id)}
                            style={{
                              padding: '0.8rem 1.25rem',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              cursor: 'pointer',
                              backgroundColor: 'var(--bg-secondary)',
                            }}
                          >
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.15rem' }}>
                                <span className="mono text-xs" style={{ fontWeight: 700, color: 'var(--chem-primary)' }}>
                                  {topic.code}
                                </span>
                                <strong style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                                  {topic.title}
                                </strong>
                                <StatusBadge status={topic.verification_status} />
                              </div>
                              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                                {topic.description}
                              </p>
                            </div>
                            <span style={{ color: 'var(--text-tertiary)', flexShrink: 0, marginLeft: '0.5rem' }}>
                              {topicExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </span>
                          </div>

                          {/* Llista de Subtemes dins del Tema */}
                          {topicExpanded && (
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              {topic.subtopics.map((sub) => {
                                const isPending = sub.verification_status === 'PENDING_VERIFICATION';
                                const isExcluded = sub.is_excluded || sub.verification_status === 'EXCLUDED_2027';
                                return (
                                  <button
                                    key={sub.subtopic_id}
                                    type="button"
                                    onClick={() => handleOpenSubtopic(sub.subtopic_id)}
                                    style={{
                                      width: '100%',
                                      textAlign: 'left',
                                      padding: '0.75rem 1.25rem 0.75rem 2rem',
                                      borderTop: '1px solid var(--border-subtle)',
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      alignItems: 'center',
                                      gap: '0.75rem',
                                      backgroundColor: 'var(--bg-surface)',
                                      opacity: isExcluded ? 0.65 : 1,
                                      cursor: 'pointer',
                                    }}
                                  >
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', flex: 1 }}>
                                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                                        <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                                          {sub.code}
                                        </span>
                                        <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                          {sub.title}
                                        </span>
                                      </div>

                                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                                        <StatusBadge
                                          status={sub.verification_status}
                                          condition={sub.scope_condition}
                                        />
                                        {sub.is_support_content && (
                                          <span className="badge badge-nuance" style={{ fontSize: '0.68rem' }}>
                                            Suport 1r Batx.
                                          </span>
                                        )}
                                        {isPending && (
                                          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                                            (no confirmat com a material d’estudi 2027)
                                          </span>
                                        )}
                                        {isExcluded && (
                                          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                                            (NO AVALUABLE PAU 2027)
                                          </span>
                                        )}
                                      </div>
                                    </div>

                                    <ChevronRight size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              </React.Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
};
