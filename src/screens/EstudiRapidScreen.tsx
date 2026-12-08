import React, { useState } from 'react';
import type { ProgressRepository } from '../storage/ProgressRepository';
import { recordSessionCompleted } from '../storage/eventFactory';
import { PlaceholderNotice } from '../components/PlaceholderNotice';
import {
  Zap,
  CheckCircle2,
  FileEdit,
  ArrowRight
} from 'lucide-react';

interface EstudiRapidScreenProps {
  repo: ProgressRepository | null;
  repoReady: boolean;
}

export const EstudiRapidScreen: React.FC<EstudiRapidScreenProps> = ({ repo, repoReady }) => {
  const [activeSession, setActiveSession] = useState(false);
  const [revealedSolution, setRevealedSolution] = useState(false);
  const [rubricMarks, setRubricMarks] = useState<Record<number, boolean>>({});
  const [sessionCompleted, setSessionCompleted] = useState(false);

  const handleStartSession = () => {
    setActiveSession(true);
    setRevealedSolution(false);
    setRubricMarks({});
    setSessionCompleted(false);
  };

  const handleToggleRubric = (index: number) => {
    setRubricMarks((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Capçalera */}
      <section>
        <span className="text-xs mono" style={{ color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Microestudi Adaptatiu · MIC-01
        </span>
        <h1 style={{ marginTop: '0.2rem', marginBottom: '0.35rem' }}>Estudi ràpid</h1>
        <p>
          Exercicis de resolució activa al teu ritme. Comença quan vulguis i atura't quan decideixis.
        </p>
      </section>

      {!activeSession ? (
        <>
          {/* Pantalla inicial: botó únic per començar */}
          <section className="editorial-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Treballa l'exercici a la teva llibreta de paper i utilitza la rúbrica per autoevaluar-te. No hi ha límit de temps.
            </p>
            <button
              onClick={handleStartSession}
              style={{
                backgroundColor: 'var(--chem-primary)',
                color: 'var(--text-inverse)',
                padding: '0.75rem 2rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                fontSize: '0.925rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: 'var(--shadow-card)'
              }}
            >
              <Zap size={18} />
              Començar
            </button>
          </section>

          <PlaceholderNotice
            phase="Pendent Fase F5"
            title="Compositor automàtic de sessions (TEC-13)"
            description="El compositor dinàmic calcularà el paquet òptim de targetes i exercicis segons el teu historial d'errors recents."
          />
        </>
      ) : (
        /* Sessió en curs (Demostració interactiva amb exercici i rúbrica oficial) */
        <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: 'var(--bg-secondary)',
              padding: '0.65rem 1rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-medium)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-chem">Estudi lliure</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Exercici 1 de 1 · Resolució activa</span>
            </div>
            <button
              onClick={() => setActiveSession(false)}
              style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}
            >
              Sortir de la sessió
            </button>
          </div>

          {/* Enunciat de l'exercici (Fidel al marc oficial PAU) */}
          <div className="editorial-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                Ítem de calibratge · QUI-B1-RPECV-GEO
              </span>
              <span className="badge badge-confirmed">Confirmat PAU 2027</span>
            </div>

            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
              Exercici d'enllaç i geometria molecular
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '1rem', lineHeight: 1.5 }}>
              Considera la molècula de trifluorur de bor (<strong>BF₃</strong>) i la molècula d'amoníac (<strong>NH₃</strong>).
              <br /><br />
              <strong>1.</strong> Dibuixa l'estructura de Lewis de cadascuna indicant clarament tots els parells d'electrons (enllaçants i no enllaçants).
              <br />
              <strong>2.</strong> Justifica la geometria molecular de cadascuna segons la teoria de repulsió de parells d'electrons de la capa de valència (RPECV) i indica si són molècules polars.
            </p>

            {/* Avís paper-first */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'var(--bg-secondary)',
                padding: '0.65rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.825rem',
                color: 'var(--text-secondary)',
                marginBottom: '1rem'
              }}
            >
              <FileEdit size={16} style={{ color: 'var(--chem-primary)' }} />
              <span>
                <strong>Principi PRD-06:</strong> Desenvolupa la resposta a la teva llibreta de paper abans de revelar la solució oficial.
              </span>
            </div>

            {!revealedSolution ? (
              <button
                onClick={() => setRevealedSolution(true)}
                style={{
                  width: '100%',
                  backgroundColor: 'var(--chem-primary)',
                  color: 'var(--text-inverse)',
                  padding: '0.65rem',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                He acabat en paper · Revelar solució i rúbrica
                <ArrowRight size={15} />
              </button>
            ) : (
              /* Solució i Rúbrica Oficial (Autoevaluació TST-02) */
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <h4 style={{ fontSize: '0.95rem', marginBottom: '0.35rem', color: 'var(--chem-primary)' }}>
                    Model de resposta oficial de referència:
                  </h4>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-primary)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                    <p style={{ marginBottom: '0.4rem' }}>
                      <strong>BF₃:</strong> B té 3 electrons de valència; forma 3 enllaços simples amb F. 3 dominis electrònics, 0 parells solitaris al B. Geometria <strong>plana trigonal</strong> (angle 120°). Molècula <strong>apolar</strong> per simetria (suma vectorial de moments dipolars nul·la).
                    </p>
                    <p>
                      <strong>NH₃:</strong> N té 5 electrons de valència; 3 enllaços simples amb H i 1 parell no enllaçant. 4 dominis electrònics (disposició tetraèdrica). Geometria molecular <strong>piramidal trigonal</strong> (angle ~107° per repulsió del parell solitari). Molècula <strong>polar</strong> (μ ≠ 0).
                    </p>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <h4 style={{ fontSize: '0.95rem', margin: 0 }}>Rúbrica d'autoevaluació oficial:</h4>
                    <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>TST-02 / TST-06</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {[
                      'He dibuixat tots els parells solitaris del fluor (3 parells a cada F)',
                      'He indicat correctament la geometria de cadascuna (plana trigonal vs piramidal trigonal)',
                      'He justificat la polaritat mitjançant la simetria geomètrica i suma de moments dipolars'
                    ].map((criterion, idx) => {
                      const checked = !!rubricMarks[idx];
                      return (
                        <div
                          key={idx}
                          onClick={() => handleToggleRubric(idx)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.65rem',
                            padding: '0.5rem 0.75rem',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: checked ? 'var(--status-confirmed-bg)' : 'var(--bg-surface)',
                            border: checked ? '1px solid var(--status-confirmed-border)' : '1px solid var(--border-subtle)',
                            cursor: 'pointer',
                            fontSize: '0.825rem'
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => {}}
                            style={{ accentColor: 'var(--chem-primary)', cursor: 'pointer' }}
                          />
                          <span style={{ color: checked ? 'var(--status-confirmed-text)' : 'var(--text-primary)', fontWeight: checked ? 600 : 400 }}>
                            {criterion}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {!sessionCompleted ? (
                  <button
                    onClick={async () => {
                      if (repoReady && repo) {
                        await recordSessionCompleted({
                          session_type: 'free',
                          duration_minutes: 0,
                          items_worked: 1,
                        });
                      }
                      setSessionCompleted(true);
                    }}
                    style={{
                      backgroundColor: 'var(--chem-primary)',
                      color: 'var(--text-inverse)',
                      padding: '0.65rem',
                      borderRadius: 'var(--radius-md)',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <CheckCircle2 size={16} />
                    Completar i registrar sessió
                  </button>
                ) : (
                  <div
                    style={{
                      backgroundColor: 'var(--status-confirmed-bg)',
                      border: '1px solid var(--status-confirmed-border)',
                      padding: '0.85rem',
                      borderRadius: 'var(--radius-md)',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem',
                      alignItems: 'center'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--status-confirmed-text)', fontWeight: 700 }}>
                      <CheckCircle2 size={18} />
                      Sessió completada amb èxit!
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--status-confirmed-text)', margin: 0 }}>
                      {repoReady
                        ? "La sessió s'ha registrat a IndexedDB (DAT-01) i s'ha sumat a la dedicació setmanal."
                        : "Sessió completada en memòria (IndexedDB no disponible)."}
                    </p>
                    <button
                      onClick={() => setActiveSession(false)}
                      style={{
                        marginTop: '0.5rem',
                        padding: '0.45rem 1rem',
                        backgroundColor: 'var(--chem-primary)',
                        color: '#FFFFFF',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.8rem',
                        fontWeight: 600
                      }}
                    >
                      Nova sessió
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
