import React, { useState, useEffect } from 'react';
import { ScreenId, SubjectId } from '../types';
import { STUDY_SUMMARY } from '../data/mockData';
import type { ProgressRepository } from '../storage/ProgressRepository';
import { DEFAULT_SETTINGS, AppSettings, SessionCompletedPayload } from '../types/persistence';
import { SubjectBadge } from '../components/SubjectBadge';
import { StatusBadge } from '../components/StatusBadge';
import {
  Calendar,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Zap,
  FileText
} from 'lucide-react';

interface IniciScreenProps {
  onNavigate: (screen: ScreenId, subject?: SubjectId) => void;
  repo: ProgressRepository | null;
  repoReady: boolean;
}

export const IniciScreen: React.FC<IniciScreenProps> = ({ onNavigate, repo, repoReady }) => {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [hoursCompletedThisWeek, setHoursCompletedThisWeek] = useState(0);
  const [daysActiveThisWeek, setDaysActiveThisWeek] = useState(0);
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
      setDaysActiveThisWeek(activeDays.size);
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
      {/* Capçalera Editorial d'Inici */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <span className="text-xs mono" style={{ color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Pla de preparació PAU {settings.examYear} · Convocatòria Catalana
            </span>
            <h1 style={{ marginTop: '0.2rem', marginBottom: '0.35rem' }}>Què toca avui?</h1>
            <p>
              Centra't en sessions breus d'estudi actiu i resolució en paper per a consolidar el temari oficial.
            </p>
          </div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: 'var(--bg-secondary)',
              padding: '0.35rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-medium)',
              fontSize: '0.8rem',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}
          >
            <CheckCircle2 size={15} color="var(--chem-primary)" />
            <span>
              {reviewedCardsCount} targetes repassades · {openErrorsCount} errors oberts
            </span>
          </div>
        </div>
      </section>

      {/* Targeta Principal: Sessió recomanada del dia */}
      <section
        className="editorial-card"
        style={{
          borderLeft: '4px solid var(--chem-primary)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="placeholder-tag">DEMO</span>
            <span className="badge badge-chem">Sessió recomanada (proposta teòrica)</span>
            <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>10 minuts</span>
          </div>
          <Zap size={18} style={{ color: 'var(--chem-primary)' }} />
        </div>

        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>
          Repàs actiu de Química i consolidació RPECV
        </h2>
        <p style={{ marginBottom: '1.25rem', fontSize: '0.9rem' }}>
          Mostra de composició de sessió (MIC-02). Catàleg de prova amb {STUDY_SUMMARY.cardsDueToday} targetes disponibles i 1 tema amb error d'exemple.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
          <button
            onClick={() => onNavigate('estudi-rapid')}
            style={{
              backgroundColor: 'var(--chem-primary)',
              color: 'var(--text-inverse)',
              padding: '0.65rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: '0.9rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: 'var(--shadow-subtle)',
              transition: 'background-color var(--transition-fast)'
            }}
          >
            Començar sessió ara
            <ArrowRight size={16} />
          </button>

          <button
            onClick={() => onNavigate('targetes')}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              padding: '0.65rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 500,
              fontSize: '0.875rem',
              border: '1px solid var(--border-subtle)'
            }}
          >
            Veure cua de targetes ({STUDY_SUMMARY.cardsDueToday})
          </button>
        </div>
      </section>

      {/* Targeta de progrés de dedicació setmanal (PLN-02: 4-6h) */}
      <section className="editorial-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={16} style={{ color: 'var(--text-secondary)' }} />
              <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Dedicació setmanal</h3>
            </div>
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              Objectiu configurat: {settings.weeklyHoursTarget} h setmanals (PLN-02: 4–6 h)
            </span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {hoursCompletedThisWeek}h
            </span>
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}> / {settings.weeklyHoursTarget}h</span>
          </div>
        </div>

        {/* Barra de progrés */}
        <div
          style={{
            height: '8px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-full)',
            overflow: 'hidden',
            marginBottom: '0.85rem'
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${hoursPercent}%`,
              backgroundColor: 'var(--chem-primary)',
              borderRadius: 'var(--radius-full)',
              transition: 'width 0.4s ease'
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', flexWrap: 'wrap', gap: '0.35rem' }}>
          <span>{daysActiveThisWeek} {daysActiveThisWeek === 1 ? 'dia actiu' : 'dies actius'} aquesta setmana ({hoursPercent}% de l'objectiu)</span>
          <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>
            {repoReady ? 'Dades persistides a IndexedDB' : 'Carregant…'}
          </span>
        </div>
      </section>

      {/* Continuar on ho vas deixar */}
      <section className="editorial-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span className="placeholder-tag">DEMO</span>
            <span className="text-xs mono" style={{ textTransform: 'uppercase', color: 'var(--text-tertiary)', fontWeight: 600 }}>
              Continuar on ho vas deixar (tema de mostra)
            </span>
          </div>
          <SubjectBadge subject={STUDY_SUMMARY.lastVisitedTopic.subject} size="sm" />
        </div>

        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>
          {STUDY_SUMMARY.lastVisitedTopic.title}
        </h3>
        <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          {STUDY_SUMMARY.lastVisitedTopic.blockTitle} · Codi oficial <span className="mono">{STUDY_SUMMARY.lastVisitedTopic.rule_id}</span>
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <StatusBadge status="CONFIRMED_2027" condition="task_dependent" />
          <button
            onClick={() => onNavigate('temari', STUDY_SUMMARY.lastVisitedTopic.subject)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'var(--chem-primary)',
              fontWeight: 600,
              fontSize: '0.85rem'
            }}
          >
            Obrir tema <ArrowRight size={14} />
          </button>
        </div>
      </section>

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

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
          {/* Química */}
          <div
            className="editorial-card"
            onClick={() => onNavigate('temari', 'QUIMICA')}
            style={{ cursor: 'pointer', borderTop: '3px solid var(--chem-primary)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <SubjectBadge subject="QUIMICA" />
              <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Prioritària</span>
            </div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>Química</h3>
            <p style={{ fontSize: '0.825rem', marginBottom: '0.75rem' }}>
              4 blocs temàtics + Formulació inorgànica i orgànica (SRC-QUI-03).
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>22 regles canòniques</span>
              <BookOpen size={15} style={{ color: 'var(--chem-primary)' }} />
            </div>
          </div>

          {/* Biologia */}
          <div
            className="editorial-card"
            onClick={() => onNavigate('temari', 'BIOLOGIA')}
            style={{ cursor: 'pointer', borderTop: '3px solid var(--bio-primary)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <SubjectBadge subject="BIOLOGIA" />
              <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Prioritària</span>
            </div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>Biologia</h3>
            <p style={{ fontSize: '0.825rem', marginBottom: '0.75rem' }}>
              7 blocs oficials + Procediments transversals confirmats (SRC-BIO-07).
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>7 blocs + 7 procediments</span>
              <BookOpen size={15} style={{ color: 'var(--bio-primary)' }} />
            </div>
          </div>

          {/* Matemàtiques */}
          <div
            className="editorial-card"
            onClick={() => onNavigate('temari', 'MATEMATIQUES')}
            style={{ cursor: 'pointer', borderTop: '3px solid var(--math-primary)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <SubjectBadge subject="MATEMATIQUES" />
              <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Suport</span>
            </div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>Matemàtiques</h3>
            <p style={{ fontSize: '0.825rem', marginBottom: '0.75rem' }}>
              Eines de suport. Pendent d'incorporar fonts oficials PAU (SUB-03).
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-pending">Pendent fonts (SUB-03)</span>
              <BookOpen size={15} style={{ color: 'var(--math-primary)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Recordatori editorial: Resolució en paper (PRD-06) */}
      <section
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.75rem',
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '0.85rem 1rem'
        }}
      >
        <FileText size={18} style={{ color: 'var(--chem-primary)', flexShrink: 0, marginTop: '2px' }} />
        <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Principi de treball (PRD-06):</strong> Els apunts extensos i el desenvolupament numèric d'exercicis es fan preferentment en paper. L'aplicació guia les sessions, presenta els criteris oficials de correcció i registra el teu progrés.
        </div>
      </section>
    </div>
  );
};
