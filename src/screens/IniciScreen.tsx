import React, { useState, useEffect } from 'react';
import { ScreenId, SubjectId } from '../types';
import type { ProgressRepository } from '../storage/ProgressRepository';
import { DEFAULT_SETTINGS, AppSettings, SessionCompletedPayload } from '../types/persistence';
import { UsePlannerResult } from '../hooks/usePlanner';
import { SubjectBadge } from '../components/SubjectBadge';
import { StatusBadge } from '../components/StatusBadge';
import {
  AlertTriangle,
  Calendar,
  ArrowRight,
  BookOpen,
  Clock,
  Flag,
  Zap,
  FileText
} from 'lucide-react';

interface IniciScreenProps {
  onNavigate: (screen: ScreenId, subject?: SubjectId, subtopicId?: string) => void;
  repo: ProgressRepository | null;
  repoReady: boolean;
  planner?: UsePlannerResult;
}

export const IniciScreen: React.FC<IniciScreenProps> = ({ onNavigate, repo, repoReady, planner }) => {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [hoursCompletedThisWeek, setHoursCompletedThisWeek] = useState(0);
  const [reviewedCardsCount, setReviewedCardsCount] = useState(0);
  const [openErrorsCount, setOpenErrorsCount] = useState(0);

  useEffect(() => {
    if (!repoReady || !repo) return;
    let cancelled = false;

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

    Promise.all([
      repo.getSettings(),
      repo.listEvents(sevenDaysAgo),
      repo.listCardStates(),
      repo.listErrors(),
    ]).then(([loadedSettings, recentEvents, cardStates, errors]) => {
      if (cancelled) return;
      setSettings(loadedSettings);

      let totalMinutes = 0;
      const activeDays = new Set<string>();
      for (const ev of recentEvents) {
        activeDays.add(ev.timestamp.slice(0, 10));
        if (ev.event_type === 'session_completed') {
          const payload = ev.payload as SessionCompletedPayload;
          totalMinutes += payload.duration_minutes || 0;
        }
      }

      setHoursCompletedThisWeek(Math.round((totalMinutes / 60) * 10) / 10);
      setReviewedCardsCount(cardStates.length);
      setOpenErrorsCount(errors.filter((e) => !e.resolved).length);
    }).catch(() => {
      // Mantenir valors per defecte si hi ha error de lectura
    });

    return () => {
      cancelled = true;
    };
  }, [repo, repoReady]);

  const hoursPercent = Math.min(100, Math.round((hoursCompletedThisWeek / settings.weeklyHoursTarget) * 100));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Capçalera */}
      <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <span className="text-xs" style={{ color: 'var(--text-tertiary)', fontWeight: 500 }}>
            Convocatòria PAU {settings.examYear} · Catalunya
          </span>
          <h1 style={{ marginTop: '0.15rem', marginBottom: '0.2rem' }}>Què toca avui?</h1>
        </div>
        <span className="text-xs" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
          {reviewedCardsCount} targetes repassades · {openErrorsCount} errors oberts
        </span>
      </section>

      {/* Targeta Principal: Tasques d'avui i ritme PAU 2027 */}
      {planner ? (
        <>
          <section
            className="editorial-card"
            style={{
              borderLeft: '4px solid var(--chem-primary)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="badge badge-chem">Ritme juny 2027</span>
                <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>
                  Temari i simulacres: {planner.snapshot.projectedContentFinishDate} (límit 2027-05-31)
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('planificador')}
                style={{ color: 'var(--chem-primary)', fontWeight: 600, fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                Obrir calendari complet <ArrowRight size={14} />
              </button>
            </div>

            <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 500 }}>
              {planner.snapshot.paceMessage}
            </p>

            {/* Tasques d'avui */}
            <div>
              <h2 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                Tasques programades per avui ({planner.snapshot.todayTasks.length})
              </h2>
              {planner.snapshot.todayTasks.length === 0 ? (
                <div style={{ padding: '0.65rem 0.8rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-secondary)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Avui no tens cap sessió pendent o ja les has completades. Pots avançar properes tasques o fer una sessió lliure a Estudi ràpid.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {planner.snapshot.todayTasks.map((task) => (
                    <div
                      key={task.id}
                      style={{
                        padding: '0.7rem 0.85rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-subtle)',
                        backgroundColor: 'var(--bg-secondary)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.35rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.35rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <SubjectBadge subject={task.subject} size="sm" />
                          <StatusBadge status={task.verificationStatus} />
                        </div>
                        <span className="text-xs mono" style={{ color: 'var(--text-tertiary)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Clock size={12} /> {task.estimatedMinutes} min
                        </span>
                      </div>
                      <strong style={{ fontSize: '0.92rem' }}>{task.title}</strong>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        {task.concreteInstruction}
                      </span>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                        <button
                          type="button"
                          onClick={() => void planner.setTaskStatus(task.id, 'completed')}
                          style={{
                            padding: '0.3rem 0.65rem',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: '#16a34a',
                            color: '#fff',
                            fontSize: '0.76rem',
                            fontWeight: 600,
                          }}
                        >
                          Completar
                        </button>
                        {task.subtopic_id && (
                          <button
                            type="button"
                            onClick={() => onNavigate('temari', task.subject, task.subtopic_id)}
                            style={{
                              padding: '0.3rem 0.65rem',
                              borderRadius: 'var(--radius-sm)',
                              border: '1px solid var(--border-medium)',
                              backgroundColor: 'var(--bg-surface)',
                              fontSize: '0.76rem',
                              fontWeight: 600,
                            }}
                          >
                            Obrir al Temari
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <button
                onClick={() => onNavigate('estudi-rapid')}
                style={{
                  backgroundColor: 'var(--chem-primary)',
                  color: 'var(--text-inverse)',
                  padding: '0.55rem 1.1rem',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <Zap size={15} />
                Estudi ràpid (SRS)
              </button>
              <button
                onClick={() => onNavigate('targetes')}
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                  padding: '0.55rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 500,
                  fontSize: '0.85rem',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                Targetes atòmiques
              </button>
            </div>
          </section>

          {/* Progrés global per matèries i setmana */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
            <div className="editorial-card">
              <div className="text-xs" style={{ color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Progrés Química</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <strong style={{ fontSize: '1.35rem' }} className="mono">{planner.snapshot.subjectProgress.QUIMICA.percent}%</strong>
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {planner.snapshot.subjectProgress.QUIMICA.completed}/{planner.snapshot.subjectProgress.QUIMICA.total} subtemes
                </span>
              </div>
              <div style={{ height: '6px', backgroundColor: 'var(--bg-secondary)', borderRadius: '999px', marginTop: '0.5rem', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${planner.snapshot.subjectProgress.QUIMICA.percent}%`, backgroundColor: 'var(--chem-primary)' }} />
              </div>
            </div>

            <div className="editorial-card">
              <div className="text-xs" style={{ color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Progrés Biologia</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <strong style={{ fontSize: '1.35rem' }} className="mono">{planner.snapshot.subjectProgress.BIOLOGIA.percent}%</strong>
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {planner.snapshot.subjectProgress.BIOLOGIA.completed}/{planner.snapshot.subjectProgress.BIOLOGIA.total} subtemes
                </span>
              </div>
              <div style={{ height: '6px', backgroundColor: 'var(--bg-secondary)', borderRadius: '999px', marginTop: '0.5rem', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${planner.snapshot.subjectProgress.BIOLOGIA.percent}%`, backgroundColor: 'var(--bio-primary)' }} />
              </div>
            </div>

            <div className="editorial-card">
              <div className="text-xs" style={{ color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Progrés setmanal</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <strong style={{ fontSize: '1.35rem' }} className="mono">
                  {planner.snapshot.weeklyCompletedMinutes}/{planner.snapshot.weeklyPlannedMinutes} min
                </strong>
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {hoursCompletedThisWeek}h actives
                </span>
              </div>
              <div style={{ height: '6px', backgroundColor: 'var(--bg-secondary)', borderRadius: '999px', marginTop: '0.5rem', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${
                      planner.snapshot.weeklyPlannedMinutes > 0
                        ? Math.min(
                            100,
                            Math.round(
                              (planner.snapshot.weeklyCompletedMinutes /
                                planner.snapshot.weeklyPlannedMinutes) *
                                100
                            )
                          )
                        : hoursPercent
                    }%`,
                    backgroundColor: '#16a34a',
                  }}
                />
              </div>
            </div>
          </section>

          {/* Properes tasques, dificultats i fites */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
            <div className="editorial-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.55rem' }}>
                <Calendar size={16} style={{ color: 'var(--chem-primary)' }} />
                <h3 style={{ fontSize: '1rem', margin: 0 }}>Properes tasques</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {planner.snapshot.upcomingTasks.slice(0, 4).map((t) => (
                  <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', paddingBottom: '0.35rem', borderBottom: '1px solid var(--border-subtle)' }}>
                    <span style={{ fontWeight: 500 }}>{t.title}</span>
                    <span className="text-xs mono" style={{ color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>{t.scheduledDate}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="editorial-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.55rem' }}>
                <Flag size={16} style={{ color: '#7c3aed' }} />
                <h3 style={{ fontSize: '1rem', margin: 0 }}>Pròximes fites i exàmens PAU</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {planner.snapshot.milestones
                  .filter((m) => m.status !== 'completed')
                  .slice(0, 4)
                  .map((m) => (
                    <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', paddingBottom: '0.35rem', borderBottom: '1px solid var(--border-subtle)' }}>
                      <span style={{ fontWeight: 500 }}>{m.title}</span>
                      <span className="text-xs mono" style={{ color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>{m.scheduledDate}</span>
                    </div>
                  ))}
              </div>
            </div>
          </section>

          {planner.snapshot.difficulties.length > 0 && (
            <section className="editorial-card" style={{ borderLeft: '4px solid #d97706', backgroundColor: '#fffbeb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.4rem' }}>
                <AlertTriangle size={16} color="#b45309" />
                <strong style={{ fontSize: '0.9rem', color: '#92400e' }}>
                  Temes pendents de reforç ({planner.snapshot.difficulties.length})
                </strong>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.825rem' }}>
                {planner.snapshot.difficulties.slice(0, 3).map((d) => (
                  <div key={d.subtopic_id} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span><strong>{d.title}</strong> · {d.reason}</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('temari', d.subject, d.subtopic_id)}
                      style={{ color: '#b45309', fontWeight: 600 }}
                    >
                      Obrir →
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <section className="editorial-card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>
            Preparant el teu calendari d'estudi
          </h2>
          <p style={{ marginBottom: '0.85rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Carregant les dades d'IndexedDB per mostrar les tasques d'avui i el progrés real.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <button
              onClick={() => onNavigate('estudi-rapid')}
              style={{
                backgroundColor: 'var(--chem-primary)',
                color: 'var(--text-inverse)',
                padding: '0.55rem 1.1rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                fontSize: '0.85rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <Zap size={15} />
              Estudi ràpid (SRS)
            </button>
            <button
              onClick={() => onNavigate('targetes')}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                padding: '0.55rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 500,
                fontSize: '0.85rem',
                border: '1px solid var(--border-subtle)',
              }}
            >
              Targetes atòmiques
            </button>
          </div>
        </section>
      )}

      {/* Accés ràpid per matèries */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <h2 style={{ fontSize: '1.15rem' }}>Matèries del temari</h2>
          <button
            onClick={() => onNavigate('temari')}
            style={{ fontSize: '0.825rem', color: 'var(--chem-primary)', fontWeight: 600 }}
          >
            Veure tot el temari
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
          {/* Química */}
          <div
            className="editorial-card"
            onClick={() => onNavigate('temari', 'QUIMICA')}
            style={{ cursor: 'pointer', borderLeft: '3px solid var(--chem-primary)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <SubjectBadge subject="QUIMICA" />
              <BookOpen size={15} style={{ color: 'var(--chem-primary)' }} />
            </div>
            <h3 style={{ marginBottom: '0.2rem' }}>Química</h3>
            <p style={{ fontSize: '0.84rem', margin: 0 }}>
              3 apartats oficials, formulació, prerequisits i pràctiques.
            </p>
          </div>

          {/* Biologia */}
          <div
            className="editorial-card"
            onClick={() => onNavigate('temari', 'BIOLOGIA')}
            style={{ cursor: 'pointer', borderLeft: '3px solid var(--bio-primary)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <SubjectBadge subject="BIOLOGIA" />
              <BookOpen size={15} style={{ color: 'var(--bio-primary)' }} />
            </div>
            <h3 style={{ marginBottom: '0.2rem' }}>Biologia</h3>
            <p style={{ fontSize: '0.84rem', margin: 0 }}>
              7 blocs oficials i procediments experimentals.
            </p>
          </div>

          {/* Matemàtiques */}
          <div
            className="editorial-card"
            onClick={() => onNavigate('temari', 'MATEMATIQUES')}
            style={{ cursor: 'pointer', borderLeft: '3px solid var(--math-primary)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <SubjectBadge subject="MATEMATIQUES" />
              <BookOpen size={15} style={{ color: 'var(--math-primary)' }} />
            </div>
            <h3 style={{ marginBottom: '0.2rem' }}>Matemàtiques</h3>
            <p style={{ fontSize: '0.84rem', margin: 0 }}>
              Eines instrumentals de suport per a ciències.
            </p>
          </div>
        </div>
      </section>

      <p className="text-xs" style={{ color: 'var(--text-tertiary)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <FileText size={14} />
        Consell: resol els càlculs i esquemes en paper i registra aquí el teu progrés.
      </p>
    </div>
  );
};
