import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Flag,
  ListChecks,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { getAllSyllabusBlocks } from '../domain/planner/itinerary';
import { UsePlannerResult } from '../hooks/usePlanner';
import { ScreenId, SubjectId } from '../types';
import {
  StudyTask,
  StudyTaskStatus,
  SubtopicMasteryStatus,
  WeeklyAvailability,
} from '../types/planner';
import { StatusBadge } from '../components/StatusBadge';
import { SubjectBadge } from '../components/SubjectBadge';

interface PlanificadorScreenProps {
  planner: UsePlannerResult;
  onNavigate: (screen: ScreenId, subject?: SubjectId, subtopicId?: string) => void;
}

type PlannerTab = 'calendari' | 'itinerari' | 'checklist';

const DAY_LABELS: { dow: number; label: string }[] = [
  { dow: 1, label: 'Dilluns' },
  { dow: 2, label: 'Dimarts' },
  { dow: 3, label: 'Dimecres' },
  { dow: 4, label: 'Dijous' },
  { dow: 5, label: 'Divendres' },
  { dow: 6, label: 'Dissabte' },
  { dow: 0, label: 'Diumenge' },
];

const MASTERY_LABELS: Record<SubtopicMasteryStatus, { label: string; color: string; bg: string }> = {
  not_started: { label: 'No començat', color: 'var(--text-tertiary)', bg: 'var(--bg-secondary)' },
  in_progress: { label: 'En curs', color: 'var(--chem-primary)', bg: 'var(--chem-light)' },
  studied: { label: 'Estudiat', color: '#0369a1', bg: '#e0f2fe' },
  needs_review: { label: 'Cal repassar', color: '#b45309', bg: '#fef3c7' },
  mastered: { label: 'Dominat', color: '#15803d', bg: '#dcfce7' },
};

const PACE_STYLES: Record<string, { label: string; border: string; bg: string; color: string }> = {
  ahead: { label: 'Avançat', border: '#16a34a', bg: '#f0fdf4', color: '#15803d' },
  on_track: { label: 'Al dia', border: 'var(--chem-primary)', bg: 'var(--bg-surface)', color: 'var(--chem-primary)' },
  slightly_behind: { label: 'Lleuger retard', border: '#d97706', bg: '#fffbeb', color: '#b45309' },
  at_risk: { label: 'Cal reforçar ritme', border: '#dc2626', bg: '#fef2f2', color: '#b91c1c' },
};

function formatDateHeading(dateStr: string, today: string): string {
  if (dateStr === today) return `Avui · ${dateStr}`;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  const weekday = dt.toLocaleDateString('ca-ES', { weekday: 'long' });
  return `${weekday.charAt(0).toUpperCase() + weekday.slice(1)} · ${dateStr}`;
}

export const PlanificadorScreen: React.FC<PlanificadorScreenProps> = ({ planner, onNavigate }) => {
  const {
    snapshot,
    plannerState,
    updateAvailability,
    toggleUnavailableDate,
    setTaskStatus,
    setSubtopicManualStatus,
    resetPlanner,
  } = planner;

  const [activeTab, setActiveTab] = useState<PlannerTab>('calendari');
  const [showAvailabilityEditor, setShowAvailabilityEditor] = useState(false);
  const [draftAvail, setDraftAvail] = useState<WeeklyAvailability>(plannerState.availability);
  const [newUnavailableDate, setNewUnavailableDate] = useState('');
  const [checklistSubject, setChecklistSubject] = useState<'ALL' | 'QUIMICA' | 'BIOLOGIA'>('ALL');
  const [checklistFilter, setChecklistFilter] = useState<'ALL' | SubtopicMasteryStatus>('ALL');
  const [expandedBlocks, setExpandedBlocks] = useState<Record<string, boolean>>({});

  const allBlocks = useMemo(() => getAllSyllabusBlocks(), []);

  const upcomingGrouped = useMemo(() => {
    const pending = snapshot.tasks.filter((t) => t.status !== 'completed');
    const slice = pending.slice(0, 24);
    const map = new Map<string, StudyTask[]>();
    for (const task of slice) {
      const list = map.get(task.scheduledDate) ?? [];
      list.push(task);
      map.set(task.scheduledDate, list);
    }
    return Array.from(map.entries());
  }, [snapshot.tasks]);

  const weeklyTotalMinutes = useMemo(
    () => Object.values(draftAvail).reduce((acc, v) => acc + (Number(v) || 0), 0),
    [draftAvail]
  );

  const paceStyle = PACE_STYLES[snapshot.paceStatus] ?? PACE_STYLES.on_track;

  const handleSaveAvailability = async () => {
    await updateAvailability(draftAvail);
    setShowAvailabilityEditor(false);
  };

  const handleTaskAction = async (taskId: string, status: StudyTaskStatus) => {
    await setTaskStatus(taskId, status);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Capçalera */}
      <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <span className="text-xs" style={{ color: 'var(--text-tertiary)', fontWeight: 500 }}>
            PAU Catalunya · Juny 2027
          </span>
          <h1 style={{ marginTop: '0.15rem', marginBottom: 0 }}>Calendari</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => {
              setDraftAvail(plannerState.availability);
              setShowAvailabilityEditor((v) => !v);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.45rem 0.8rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-medium)',
              backgroundColor: 'var(--bg-surface)',
              fontSize: '0.825rem',
              fontWeight: 600,
            }}
          >
            <SlidersHorizontal size={15} />
            Disponibilitat ({Math.round((Object.values(plannerState.availability).reduce((a, b) => a + b, 0) / 60) * 10) / 10} h/set)
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Vols reiniciar el progrés del calendari (disponibilitat i tasques)?')) {
                void resetPlanner();
              }
            }}
            title="Reiniciar calendari"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.45rem 0.7rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-secondary)',
              fontSize: '0.8rem',
            }}
          >
            <RotateCcw size={14} />
            Reiniciar
          </button>
        </div>
      </section>

      {/* Indicador de ritme juny 2027 */}
      <section
        className="editorial-card"
        style={{
          borderLeft: `4px solid ${paceStyle.border}`,
          backgroundColor: paceStyle.bg,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}
      >
        <div style={{ flex: '1 1 320px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="badge" style={{ backgroundColor: paceStyle.border, color: '#fff', fontSize: '0.7rem' }}>
              {paceStyle.label}
            </span>
            <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>
              Temari i simulacres: {snapshot.projectedContentFinishDate} (límit 2027-05-31) · Examen: 2027-06-09
            </span>
          </div>
          <p style={{ margin: 0, fontSize: '0.875rem', color: paceStyle.color, fontWeight: 500 }}>
            {snapshot.paceMessage}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Química</div>
            <strong className="mono">{snapshot.subjectProgress.QUIMICA.percent}%</strong>
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              {' '}({snapshot.subjectProgress.QUIMICA.completed}/{snapshot.subjectProgress.QUIMICA.total})
            </span>
          </div>
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Biologia</div>
            <strong className="mono">{snapshot.subjectProgress.BIOLOGIA.percent}%</strong>
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              {' '}({snapshot.subjectProgress.BIOLOGIA.completed}/{snapshot.subjectProgress.BIOLOGIA.total})
            </span>
          </div>
        </div>
      </section>

      {/* Editor de disponibilitat setmanal */}
      {showAvailabilityEditor && (
        <section className="editorial-card" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>
            Disponibilitat setmanal (minuts per dia)
          </h3>
          <p className="text-xs" style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            En desar, tot el calendari pendent es recalcula automàticament sense sobrecarregar els dies curts.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.6rem', marginBottom: '0.75rem' }}>
            {DAY_LABELS.map(({ dow, label }) => (
              <label key={dow} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.8rem' }}>
                <span style={{ fontWeight: 600 }}>{label}</span>
                <input
                  type="number"
                  min={0}
                  max={480}
                  step={15}
                  value={draftAvail[dow] ?? 0}
                  onChange={(e) =>
                    setDraftAvail((prev) => ({
                      ...prev,
                      [dow]: Math.max(0, Math.min(480, Number(e.target.value) || 0)),
                    }))
                  }
                  style={{
                    padding: '0.35rem 0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-medium)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                />
              </label>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className="text-xs mono" style={{ color: 'var(--text-secondary)' }}>
              Total setmanal: {weeklyTotalMinutes} min ({(weeklyTotalMinutes / 60).toFixed(1)} h)
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setShowAvailabilityEditor(false)}
                style={{
                  padding: '0.4rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--bg-surface)',
                  fontSize: '0.8rem',
                }}
              >
                Cancel·lar
              </button>
              <button
                type="button"
                onClick={() => void handleSaveAvailability()}
                style={{
                  padding: '0.4rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--chem-primary)',
                  color: 'var(--text-inverse)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                Desar i recalcular calendari
              </button>
            </div>
          </div>

          <div style={{ marginTop: '0.9rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              Dies concrets no disponibles (festius, exàmens o imprevistos)
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.5rem' }}>
              <input
                type="date"
                aria-label="Data no disponible"
                value={newUnavailableDate}
                onChange={(e) => setNewUnavailableDate(e.target.value)}
                style={{
                  padding: '0.35rem 0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--bg-surface)',
                  fontSize: '0.8rem',
                }}
              />
              <button
                type="button"
                disabled={!newUnavailableDate}
                onClick={() => {
                  if (newUnavailableDate && !(plannerState.unavailableDates ?? []).includes(newUnavailableDate)) {
                    void toggleUnavailableDate(newUnavailableDate);
                    setNewUnavailableDate('');
                  }
                }}
                style={{
                  padding: '0.35rem 0.7rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--bg-surface)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                Marcar dia no disponible
              </button>
            </div>
            {(plannerState.unavailableDates ?? []).length > 0 && (
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {(plannerState.unavailableDates ?? []).map((dt) => (
                  <button
                    key={dt}
                    type="button"
                    onClick={() => void toggleUnavailableDate(dt)}
                    className="badge"
                    style={{ backgroundColor: '#fee2e2', color: '#991b1b', cursor: 'pointer' }}
                    title="Clica per tornar a habilitar aquest dia"
                  >
                    {dt} ✕
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Pestanyes */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => setActiveTab('calendari')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.45rem 0.9rem',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: activeTab === 'calendari' ? 'var(--chem-primary)' : 'var(--bg-secondary)',
            color: activeTab === 'calendari' ? 'var(--text-inverse)' : 'var(--text-primary)',
            fontSize: '0.85rem',
            fontWeight: 600,
          }}
        >
          <Calendar size={15} />
          Calendari setmanal i diari
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('itinerari')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.45rem 0.9rem',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: activeTab === 'itinerari' ? 'var(--chem-primary)' : 'var(--bg-secondary)',
            color: activeTab === 'itinerari' ? 'var(--text-inverse)' : 'var(--text-primary)',
            fontSize: '0.85rem',
            fontWeight: 600,
          }}
        >
          <Flag size={15} />
          Itinerari i Fites PAU ({snapshot.milestones.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('checklist')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.45rem 0.9rem',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: activeTab === 'checklist' ? 'var(--chem-primary)' : 'var(--bg-secondary)',
            color: activeTab === 'checklist' ? 'var(--text-inverse)' : 'var(--text-primary)',
            fontSize: '0.85rem',
            fontWeight: 600,
          }}
        >
          <ListChecks size={15} />
          Checklist del temari
        </button>
      </div>

      {/* TAB 1: CALENDARI */}
      {activeTab === 'calendari' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {snapshot.difficulties.length > 0 && (
            <section className="editorial-card" style={{ borderLeft: '4px solid #d97706', backgroundColor: '#fffbeb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.45rem' }}>
                <AlertTriangle size={16} color="#b45309" />
                <strong style={{ fontSize: '0.9rem', color: '#92400e' }}>
                  Dificultats detectades ({snapshot.difficulties.length}) · Reforç prioritzat al calendari
                </strong>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {snapshot.difficulties.slice(0, 4).map((diff) => (
                  <div key={diff.subtopic_id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.825rem' }}>
                    <div>
                      <strong>{diff.title}</strong> — <span style={{ color: '#92400e' }}>{diff.reason}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('temari', diff.subject, diff.subtopic_id)}
                      style={{ color: '#b45309', fontWeight: 600, fontSize: '0.8rem' }}
                    >
                      Repassar subtema →
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {upcomingGrouped.length === 0 ? (
            <section className="editorial-card">
              <p style={{ margin: 0 }}>Enhorabona! Has completat totes les tasques programades de l'itinerari.</p>
            </section>
          ) : (
            upcomingGrouped.map(([dateStr, tasks]) => {
              const totalDayMin = tasks.reduce((a, t) => a + t.estimatedMinutes, 0);
              return (
                <section key={dateStr} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <h2 style={{ fontSize: '1rem', margin: 0 }}>{formatDateHeading(dateStr, snapshot.today)}</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>
                        {totalDayMin} min planificats
                      </span>
                      <button
                        type="button"
                        onClick={() => void toggleUnavailableDate(dateStr)}
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border-subtle)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.15rem 0.45rem',
                          backgroundColor: 'var(--bg-surface)',
                        }}
                      >
                        Dia no disponible
                      </button>
                    </div>
                  </div>

                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="editorial-card"
                      style={{
                        borderLeft:
                          task.kind === 'reinforce'
                            ? '4px solid #d97706'
                            : task.isMilestone
                            ? '4px solid #7c3aed'
                            : `4px solid ${task.subject === 'QUIMICA' ? 'var(--chem-primary)' : 'var(--bio-primary)'}`,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                          <SubjectBadge subject={task.subject} />
                          <StatusBadge status={task.verificationStatus} />
                          {task.status === 'postponed' && (
                            <span className="badge" style={{ backgroundColor: '#fef3c7', color: '#92400e' }}>Posposada</span>
                          )}
                          {task.status === 'missed' && (
                            <span className="badge" style={{ backgroundColor: '#fee2e2', color: '#991b1b' }}>Reprogramada</span>
                          )}
                          {task.isMilestone && (
                            <span className="badge" style={{ backgroundColor: '#ede9fe', color: '#5b21b6' }}>Fita PAU</span>
                          )}
                        </div>
                        <span className="text-xs mono" style={{ color: 'var(--text-tertiary)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Clock size={13} /> {task.estimatedMinutes} min
                        </span>
                      </div>

                      <h3 style={{ fontSize: '0.975rem', margin: 0 }}>{task.title}</h3>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        {task.concreteInstruction}
                      </p>
                      <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                        <strong>Objectiu:</strong> {task.learningObjective}
                        {task.officialSourceNote && <span> · {task.officialSourceNote}</span>}
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.2rem' }}>
                        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            onClick={() => void handleTaskAction(task.id, 'completed')}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              padding: '0.35rem 0.7rem',
                              borderRadius: 'var(--radius-sm)',
                              backgroundColor: '#16a34a',
                              color: '#fff',
                              fontSize: '0.78rem',
                              fontWeight: 600,
                            }}
                          >
                            <CheckCircle2 size={14} /> Completar
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleTaskAction(task.id, 'postponed')}
                            style={{
                              padding: '0.35rem 0.65rem',
                              borderRadius: 'var(--radius-sm)',
                              border: '1px solid var(--border-medium)',
                              backgroundColor: 'var(--bg-surface)',
                              fontSize: '0.78rem',
                              fontWeight: 600,
                            }}
                          >
                            Posposar
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleTaskAction(task.id, 'missed')}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.25rem',
                              padding: '0.35rem 0.65rem',
                              borderRadius: 'var(--radius-sm)',
                              border: '1px solid #fecaca',
                              backgroundColor: '#fef2f2',
                              color: '#991b1b',
                              fontSize: '0.78rem',
                            }}
                          >
                            <XCircle size={13} /> No realitzada
                          </button>
                        </div>

                        {task.subtopic_id && (
                          <button
                            type="button"
                            onClick={() => onNavigate('temari', task.subject, task.subtopic_id)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              color: 'var(--chem-primary)',
                              fontSize: '0.82rem',
                              fontWeight: 600,
                            }}
                          >
                            <BookOpen size={14} /> Obrir al Temari <ArrowRight size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </section>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: ITINERARI I FITES PAU */}
      {activeTab === 'itinerari' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
            {snapshot.phases.map((phase) => {
              const phaseTasks = snapshot.tasks.filter((t) => t.phaseId === phase.id);
              const doneCount = phaseTasks.filter((t) => t.status === 'completed').length;
              const pct = phaseTasks.length > 0 ? Math.round((doneCount / phaseTasks.length) * 100) : 0;
              return (
                <div key={phase.id} className="editorial-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>
                    {phase.startDate} → {phase.targetEndDate} · {((phase.assignedMinutes ?? 0) / 60).toFixed(1)} h / {((phase.availableMinutes ?? 0) / 60).toFixed(1)} h disp.
                  </span>
                  <h3 style={{ fontSize: '0.95rem', margin: 0 }}>{phase.title}</h3>
                  <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>{phase.description}</p>
                  <div style={{ marginTop: 'auto', paddingTop: '0.4rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.2rem' }}>
                      <span>{doneCount}/{phaseTasks.length} sessions</span>
                      <strong className="mono">{pct}%</strong>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', backgroundColor: 'var(--bg-secondary)', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', backgroundColor: 'var(--chem-primary)' }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </section>

          <section className="editorial-card">
            <h2 style={{ fontSize: '1.05rem', marginBottom: '0.75rem' }}>Fites d'avaluació, exàmens PAU de referència i simulacres</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {snapshot.milestones.map((m) => (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    padding: '0.6rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: m.status === 'completed' ? '#f0fdf4' : 'var(--bg-surface)',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <SubjectBadge subject={m.subject} />
                      <StatusBadge status={m.verificationStatus} />
                      <strong style={{ fontSize: '0.88rem' }}>{m.title}</strong>
                    </div>
                    <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {m.concreteInstruction}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>
                      {m.scheduledDate} · {m.estimatedMinutes} min
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        void handleTaskAction(m.id, m.status === 'completed' ? 'pending' : 'completed')
                      }
                      style={{
                        padding: '0.3rem 0.65rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: m.status === 'completed' ? '#16a34a' : 'var(--bg-secondary)',
                        color: m.status === 'completed' ? '#fff' : 'var(--text-primary)',
                        fontSize: '0.76rem',
                        fontWeight: 600,
                      }}
                    >
                      {m.status === 'completed' ? 'Feta ✓' : 'Marcar feta'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: CHECKLIST JERÀRQUIC */}
      {activeTab === 'checklist' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <section className="editorial-card" style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <select
              value={checklistSubject}
              onChange={(e) => setChecklistSubject(e.target.value as 'ALL' | 'QUIMICA' | 'BIOLOGIA')}
              style={{ padding: '0.4rem 0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)', fontSize: '0.825rem' }}
            >
              <option value="ALL">Totes les assignatures</option>
              <option value="QUIMICA">Només Química</option>
              <option value="BIOLOGIA">Només Biologia</option>
            </select>
            <select
              value={checklistFilter}
              onChange={(e) => setChecklistFilter(e.target.value as 'ALL' | SubtopicMasteryStatus)}
              style={{ padding: '0.4rem 0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)', fontSize: '0.825rem' }}
            >
              <option value="ALL">Tots els estats</option>
              <option value="not_started">No començat</option>
              <option value="in_progress">En curs</option>
              <option value="studied">Estudiat</option>
              <option value="needs_review">Cal repassar</option>
              <option value="mastered">Dominat</option>
            </select>
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              Nota: un subtema només passa a «Dominat» automàticament en completar els exercicis i sense errors oberts (o per selecció manual).
            </span>
          </section>

          {allBlocks
            .filter((b) => checklistSubject === 'ALL' || b.subject === checklistSubject)
            .map((block) => {
              const allSubs = block.topics.flatMap((t) => t.subtopics);
              const filteredSubs = allSubs.filter((s) => {
                if (checklistFilter === 'ALL') return true;
                return (snapshot.subtopicStatuses[s.subtopic_id] ?? 'not_started') === checklistFilter;
              });
              if (filteredSubs.length === 0) return null;

              const isExpanded = expandedBlocks[block.block_id] ?? true;
              const masteredCount = allSubs.filter(
                (s) => snapshot.subtopicStatuses[s.subtopic_id] === 'mastered'
              ).length;

              return (
                <section key={block.block_id} className="editorial-card" style={{ padding: '0.9rem 1rem' }}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedBlocks((prev) => ({
                        ...prev,
                        [block.block_id]: !isExpanded,
                      }))
                    }
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      textAlign: 'left',
                      gap: '0.5rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      <SubjectBadge subject={block.subject} />
                      <strong style={{ fontSize: '0.95rem' }}>{block.code} · {block.title}</strong>
                      {block.section_kind === 'complementary' && (
                        <span className="badge badge-nuance">Mòdul complementari</span>
                      )}
                    </div>
                    <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>
                      {masteredCount}/{allSubs.length} dominats
                    </span>
                  </button>

                  {isExpanded && (
                    <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {block.topics.map((topic) => {
                        const topicSubs = topic.subtopics.filter((s) => {
                          if (checklistFilter === 'ALL') return true;
                          return (snapshot.subtopicStatuses[s.subtopic_id] ?? 'not_started') === checklistFilter;
                        });
                        if (topicSubs.length === 0) return null;

                        return (
                          <div key={topic.topic_id} style={{ paddingLeft: '0.5rem', borderLeft: '2px solid var(--border-subtle)' }}>
                            <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--text-secondary)' }}>
                              {topic.code} · {topic.title}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                              {topicSubs.map((sub) => {
                                const st = snapshot.subtopicStatuses[sub.subtopic_id] ?? 'not_started';
                                const stMeta = MASTERY_LABELS[st];
                                const isManual = Boolean(plannerState.manualSubtopicStatuses[sub.subtopic_id]);
                                const doneEx = sub.practice_exercises.filter(
                                  (ex) => plannerState.completedExerciseIds[ex.exercise_id]
                                ).length;

                                return (
                                  <div
                                    key={sub.subtopic_id}
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      alignItems: 'center',
                                      flexWrap: 'wrap',
                                      gap: '0.5rem',
                                      padding: '0.45rem 0.6rem',
                                      borderRadius: 'var(--radius-sm)',
                                      backgroundColor: 'var(--bg-secondary)',
                                    }}
                                  >
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', flex: '1 1 260px' }}>
                                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                                          {sub.code} · {sub.title}
                                        </span>
                                        <StatusBadge status={sub.verification_status} />
                                        {sub.is_excluded && (
                                          <span className="badge" style={{ backgroundColor: '#fee2e2', color: '#991b1b' }}>
                                            No avaluable 2027
                                          </span>
                                        )}
                                      </div>
                                      <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                                        Exercicis fets: {doneEx}/{sub.practice_exercises.length} · Targetes: {sub.flashcard_ids.length}
                                      </span>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                                      <select
                                        aria-label={`Estat de ${sub.title}`}
                                        value={isManual ? st : `auto:${st}`}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          if (val.startsWith('auto:')) {
                                            void setSubtopicManualStatus(sub.subtopic_id, null);
                                          } else {
                                            void setSubtopicManualStatus(
                                              sub.subtopic_id,
                                              val as SubtopicMasteryStatus
                                            );
                                          }
                                        }}
                                        style={{
                                          padding: '0.25rem 0.45rem',
                                          borderRadius: 'var(--radius-sm)',
                                          border: '1px solid var(--border-medium)',
                                          backgroundColor: stMeta.bg,
                                          color: stMeta.color,
                                          fontSize: '0.76rem',
                                          fontWeight: 600,
                                        }}
                                      >
                                        <option value={`auto:${st}`}>Auto: {stMeta.label}</option>
                                        <option value="not_started">Manual: No començat</option>
                                        <option value="in_progress">Manual: En curs</option>
                                        <option value="studied">Manual: Estudiat</option>
                                        <option value="needs_review">Manual: Cal repassar</option>
                                        <option value="mastered">Manual: Dominat</option>
                                      </select>
                                      <button
                                        type="button"
                                        onClick={() => onNavigate('temari', sub.subject, sub.subtopic_id)}
                                        style={{
                                          fontSize: '0.78rem',
                                          fontWeight: 600,
                                          color: 'var(--chem-primary)',
                                        }}
                                      >
                                        Obrir →
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
        </div>
      )}
    </div>
  );
};
