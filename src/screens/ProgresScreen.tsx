/**
 * ProgresScreen.tsx
 *
 * Pantalla de seguiment i anàlisi. Gestiona el registre d'errors de la usuaria
 * i les còpies de seguretat.
 *
 * Fase F2: els errors es persisteixen a IndexedDB (DAT-01).
 * Les barres de cobertura curricular continuen sent DEMO (pending F4).
 */

import React, { useState, useEffect, useCallback } from 'react';
import type { ProgressRepository } from '../storage/ProgressRepository';
import type { PersistedError, AppSettings, BackupFile } from '../types/persistence';
import { DEFAULT_SETTINGS } from '../types/persistence';
import {
  recordErrorLogged,
  recordErrorResolved,
} from '../storage/eventFactory';
import { SubjectBadge } from '../components/SubjectBadge';
import { PlaceholderNotice } from '../components/PlaceholderNotice';
import {
  AlertTriangle,
  Download,
  Upload,
  CheckCircle2,
  PlusCircle,
  Loader2,
} from 'lucide-react';

interface ProgresScreenProps {
  repo: ProgressRepository | null;
  repoReady: boolean;
}

type FilterState = 'ALL' | 'OPEN' | 'RESOLVED';

type ErrorType = PersistedError['error_type'];
type SubjectId = PersistedError['subject'];

const ERROR_TYPE_LABELS: Record<ErrorType, string> = {
  concepte: 'Concepte',
  calcul: 'Càlcul',
  unitats: 'Unitats',
  formulacio: 'Formulació',
  terminologia: 'Terminologia',
  lectura_dades: 'Lectura dades',
};

function subjectFromRuleId(ruleId: string): SubjectId {
  if (ruleId.startsWith('QUI')) return 'QUIMICA';
  if (ruleId.startsWith('BIO')) return 'BIOLOGIA';
  return 'MATEMATIQUES';
}

export const ProgresScreen: React.FC<ProgresScreenProps> = ({ repo, repoReady }) => {
  const [errors, setErrors] = useState<PersistedError[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [errorFilter, setErrorFilter] = useState<FilterState>('ALL');
  const [showNewErrorForm, setShowNewErrorForm] = useState(false);
  const [notice, setNotice] = useState<{ text: string; kind: 'ok' | 'error' } | null>(null);

  // Formulari d'afegir error
  const [newTitle, setNewTitle] = useState('');
  const [newRuleId, setNewRuleId] = useState('QUI-B1-LEWIS');
  const [newType, setNewType] = useState<ErrorType>('concepte');
  const [newNote, setNewNote] = useState('');

  // ── Carrega errors i configuració des del repositori ────────────────────────
  const reloadData = useCallback(async () => {
    if (!repo) return;
    setLoading(true);
    try {
      const [loadedErrors, loadedSettings] = await Promise.all([
        repo.listErrors(),
        repo.getSettings(),
      ]);
      setErrors(loadedErrors);
      setSettings(loadedSettings);
    } finally {
      setLoading(false);
    }
  }, [repo]);

  useEffect(() => {
    if (repoReady && repo) {
      reloadData();
    } else if (!repoReady) {
      setLoading(true);
    }
  }, [repo, repoReady, reloadData]);

  const showNotice = (text: string, kind: 'ok' | 'error') => {
    setNotice({ text, kind });
    setTimeout(() => setNotice(null), 5000);
  };

  // ── Afegir nou error ──────────────────────────────────────────────────────────
  const handleAddError = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !repo) return;

    try {
      await recordErrorLogged({
        rule_id: newRuleId,
        subject: subjectFromRuleId(newRuleId),
        error_type: newType,
        title: newTitle,
        note: newNote,
      });
      await reloadData();
      setNewTitle('');
      setNewNote('');
      setShowNewErrorForm(false);
      showNotice('Error registrat i guardat a IndexedDB.', 'ok');
    } catch (err) {
      showNotice(`Error en desar: ${err instanceof Error ? err.message : String(err)}`, 'error');
    }
  };

  // ── Marcar/desmarcar resolt ──────────────────────────────────────────────────
  const handleToggleResolve = async (error: PersistedError) => {
    if (!repo) return;

    try {
      if (!error.resolved) {
        // Registra event error_resolved i reconstrueix la projecció
        await recordErrorResolved(error.event_id);
      } else {
        // Reobrir: actualitza directament la projecció (sense crear nou event)
        // (no hi ha event 'error_reopened' aprovat; s'actualitza la projecció)
        await repo.upsertError({
          ...error,
          resolved: false,
          resolved_at: null,
        });
      }
      await reloadData();
    } catch (err) {
      showNotice(`Error en actualitzar: ${err instanceof Error ? err.message : String(err)}`, 'error');
    }
  };

  // ── Actualitzar configuració ──────────────────────────────────────────────────
  const handleWeeklyHoursChange = async (hours: number) => {
    if (!repo) return;
    const updated: AppSettings = { ...settings, weeklyHoursTarget: hours };
    setSettings(updated);
    try {
      await repo.updateSettings(updated);
      showNotice(`Objectiu setmanal guardat: ${hours} h/setmana a IndexedDB.`, 'ok');
    } catch (err) {
      showNotice(`Error en desar la configuració: ${err instanceof Error ? err.message : String(err)}`, 'error');
    }
  };

  // ── Exportació ────────────────────────────────────────────────────────────────
  const handleExportJSON = async () => {
    if (!repo) {
      showNotice('El repositori no està llest. Recarrega la pàgina.', 'error');
      return;
    }

    try {
      const backup = await repo.exportAll();
      const blob = new Blob([JSON.stringify(backup, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nivell-pau-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);

      const eventCount = backup.events.length;
      showNotice(
        `Còpia de seguretat exportada amb èxit: ${eventCount} event${eventCount !== 1 ? 's' : ''} (DAT-02).`,
        'ok'
      );
    } catch (err) {
      showNotice(`Error en exportar: ${err instanceof Error ? err.message : String(err)}`, 'error');
    }
  };

  // ── Importació ────────────────────────────────────────────────────────────────
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!repo) {
      showNotice('El repositori no està llest. Recarrega la pàgina.', 'error');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const content = event.target?.result as string;
        const parsed: BackupFile = JSON.parse(content);

        // La validació completa es fa dins importAll; si falla, llança un error
        // i NO modifica res a la BD.
        const { imported, skipped } = await repo.importAll(parsed);
        await reloadData();
        showNotice(
          `Còpia importada i guardada a IndexedDB: ${imported} events nous, ${skipped} ja existents.`,
          'ok'
        );
      } catch (err) {
        // importAll no ha modificat res si ha llançat error
        showNotice(
          `Importació rebutjada (dades no modificades): ${err instanceof Error ? err.message : String(err)}`,
          'error'
        );
      }
      e.target.value = '';
    };

    reader.readAsText(file);
  };

  // ── Filtre ────────────────────────────────────────────────────────────────────
  const filteredErrors = errors.filter((err) => {
    if (errorFilter === 'OPEN') return !err.resolved;
    if (errorFilter === 'RESOLVED') return err.resolved;
    return true;
  });

  const openCount = errors.filter((e) => !e.resolved).length;

  // ── Render ────────────────────────────────────────────────────────────────────

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Capçalera */}
      <section>
        <span className="text-xs mono" style={{ color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Seguiment i Anàlisi d'Avaluació · PRG-01
        </span>
        <h1 style={{ marginTop: '0.2rem', marginBottom: '0.35rem' }}>Progrés i Errors</h1>
        <p>
          Gestiona el registre d'errors per no repetir errades a l'examen. Els errors es guarden localment a IndexedDB (DAT-01).
        </p>
      </section>

      {/* Estat de la BD */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem 0.75rem',
          borderRadius: 'var(--radius-sm)',
          backgroundColor: repoReady ? 'var(--status-confirmed-bg)' : 'var(--bg-secondary)',
          border: `1px solid ${repoReady ? 'var(--status-confirmed-border)' : 'var(--border-medium)'}`,
          fontSize: '0.78rem',
          color: repoReady ? 'var(--status-confirmed-text)' : 'var(--text-secondary)',
        }}
      >
        {repoReady ? (
          <>
            <CheckCircle2 size={13} />
            <span>IndexedDB actiu (DAT-01) · Les dades sobreviuen al tancament del navegador.</span>
          </>
        ) : (
          <>
            <Loader2 size={13} style={{ animation: 'spin 1s linear infinite' }} />
            <span>Obrint IndexedDB…</span>
          </>
        )}
      </div>

      {/* Resum visual de cobertura — DEMO (pendent Fase F4) */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
          <span className="placeholder-tag">EXEMPLE DEMO</span>
          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
            Exemple visual de seguiment curricular · pendent Fase F4
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
          {[
            { label: 'Química', pct: 45, color: 'var(--chem-primary)' },
            { label: 'Biologia', pct: 32, color: 'var(--bio-primary)' },
            { label: 'Matemàtiques', pct: 10, color: 'var(--math-primary)' },
          ].map(({ label, pct, color }) => (
            <div key={label} className="editorial-card" style={{ padding: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{label}</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{pct}% (mostra)</span>
              </div>
              <div style={{ height: '6px', borderRadius: '3px', backgroundColor: 'var(--border-subtle)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${pct}%`, backgroundColor: color, borderRadius: '3px', transition: 'width 0.5s ease' }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Registre d'errors */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Registre d'errors</h2>
            {repoReady && !loading && (
              <span style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)' }}>
                {openCount} obert{openCount !== 1 ? 's' : ''} · {errors.length} total — guardat a IndexedDB
              </span>
            )}
          </div>
          <button
            onClick={() => setShowNewErrorForm((v) => !v)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
              backgroundColor: 'var(--chem-primary)', color: '#fff',
              padding: '0.45rem 0.85rem', borderRadius: 'var(--radius-sm)',
              fontSize: '0.8rem', fontWeight: 600,
            }}
          >
            <PlusCircle size={14} />
            Afegir error
          </button>
        </div>

        {/* Formulari afegir error */}
        {showNewErrorForm && (
          <form
            onSubmit={handleAddError}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem',
              marginBottom: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}
          >
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>
                Títol de l'error *
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Ex: Vaig oblidar els parells solitaris a l'oxigen"
                required
                style={{
                  width: '100%', padding: '0.45rem 0.65rem',
                  borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)',
                  fontSize: '0.85rem', backgroundColor: 'var(--bg-primary)',
                  boxSizing: 'border-box',
                }}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>
                  ID de regla
                </label>
                <input
                  type="text"
                  value={newRuleId}
                  onChange={(e) => setNewRuleId(e.target.value)}
                  style={{
                    width: '100%', padding: '0.45rem 0.65rem',
                    borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)',
                    fontSize: '0.85rem', backgroundColor: 'var(--bg-primary)',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>
                  Tipus d'error
                </label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as ErrorType)}
                  style={{
                    width: '100%', padding: '0.45rem 0.65rem',
                    borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)',
                    fontSize: '0.85rem', backgroundColor: 'var(--bg-primary)',
                    boxSizing: 'border-box',
                  }}
                >
                  {(Object.entries(ERROR_TYPE_LABELS) as [ErrorType, string][]).map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>
                Nota (opcional)
              </label>
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Explica que va anar malament i com ho recordaràs la propera vegada…"
                rows={2}
                style={{
                  width: '100%', padding: '0.45rem 0.65rem',
                  borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)',
                  fontSize: '0.85rem', backgroundColor: 'var(--bg-primary)',
                  resize: 'vertical', boxSizing: 'border-box',
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="submit"
                disabled={!repoReady}
                style={{
                  backgroundColor: 'var(--chem-primary)', color: '#fff',
                  padding: '0.45rem 0.85rem', borderRadius: 'var(--radius-sm)',
                  fontSize: '0.82rem', fontWeight: 600,
                  opacity: repoReady ? 1 : 0.5, cursor: repoReady ? 'pointer' : 'not-allowed',
                }}
              >
                Guardar error
              </button>
              <button
                type="button"
                onClick={() => setShowNewErrorForm(false)}
                style={{
                  backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-medium)',
                  padding: '0.45rem 0.85rem', borderRadius: 'var(--radius-sm)',
                  fontSize: '0.82rem', color: 'var(--text-secondary)',
                }}
              >
                Cancel·lar
              </button>
            </div>
          </form>
        )}

        {/* Filtre */}
        <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.75rem' }}>
          {(['ALL', 'OPEN', 'RESOLVED'] as FilterState[]).map((f) => (
            <button
              key={f}
              onClick={() => setErrorFilter(f)}
              style={{
                padding: '0.3rem 0.7rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.78rem', fontWeight: 600,
                backgroundColor: errorFilter === f ? 'var(--chem-primary)' : 'var(--bg-secondary)',
                color: errorFilter === f ? '#fff' : 'var(--text-secondary)',
                border: `1px solid ${errorFilter === f ? 'var(--chem-primary)' : 'var(--border-medium)'}`,
              }}
            >
              {f === 'ALL' ? 'Tots' : f === 'OPEN' ? 'Oberts' : 'Resolts'}
            </button>
          ))}
        </div>

        {/* Llista d'errors */}
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
            Carregant errors des d'IndexedDB…
          </div>
        ) : filteredErrors.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
            {errors.length === 0
              ? 'Cap error registrat. Quan identifiquis un error, afegeix-lo aquí per fer-ne seguiment.'
              : 'Cap error coincideix amb el filtre seleccionat.'}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {filteredErrors.map((err) => (
              <div
                key={err.event_id}
                className="editorial-card"
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                  gap: '0.75rem', flexWrap: 'wrap',
                  opacity: err.resolved ? 0.75 : 1,
                  borderLeft: err.resolved ? '3px solid var(--border-subtle)' : '3px solid var(--status-ref2025-border)',
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.3rem' }}>
                    <SubjectBadge subject={err.subject} />
                    <span style={{
                      fontSize: '0.72rem', fontWeight: 600, padding: '0.1rem 0.4rem',
                      borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)',
                    }}>
                      {ERROR_TYPE_LABELS[err.error_type]}
                    </span>
                    <span className="text-xs mono" style={{ color: 'var(--text-tertiary)' }}>
                      {err.rule_id} · {err.logged_at.slice(0, 16).replace('T', ' ')}
                    </span>
                  </div>

                  <div style={{
                    fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)',
                    textDecoration: err.resolved ? 'line-through' : 'none',
                  }}>
                    {err.title}
                  </div>

                  {err.note && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      {err.note}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => handleToggleResolve(err)}
                  disabled={!repoReady}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                    padding: '0.35rem 0.65rem', borderRadius: 'var(--radius-sm)',
                    fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap',
                    backgroundColor: err.resolved ? 'var(--status-confirmed-bg)' : 'var(--bg-secondary)',
                    color: err.resolved ? 'var(--status-confirmed-text)' : 'var(--text-secondary)',
                    border: err.resolved ? '1px solid var(--status-confirmed-border)' : '1px solid var(--border-medium)',
                    opacity: repoReady ? 1 : 0.5, cursor: repoReady ? 'pointer' : 'not-allowed',
                  }}
                >
                  <CheckCircle2 size={13} />
                  {err.resolved ? 'Resolt' : 'Marcar resolt'}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Configuració personal (DAT-01) */}
      <section className="editorial-card">
        <div style={{ marginBottom: '0.65rem' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0 }}>Configuració personal</h2>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Dedicació setmanal prevista (4–6 hores segons PLN-02). Es guarda directament a IndexedDB.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {[4, 5, 6].map((h) => {
            const active = settings.weeklyHoursTarget === h;
            return (
              <button
                key={h}
                onClick={() => handleWeeklyHoursChange(h)}
                disabled={!repoReady}
                style={{
                  padding: '0.45rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  backgroundColor: active ? 'var(--chem-primary)' : 'var(--bg-secondary)',
                  color: active ? '#fff' : 'var(--text-primary)',
                  border: `1px solid ${active ? 'var(--chem-primary)' : 'var(--border-medium)'}`,
                  opacity: repoReady ? 1 : 0.6,
                  cursor: repoReady ? 'pointer' : 'not-allowed',
                }}
              >
                {h} h / setmana
              </button>
            );
          })}
        </div>
      </section>

      {/* Còpia de seguretat (DAT-02) */}
      <section className="editorial-card">
        <div style={{ marginBottom: '0.65rem' }}>
          <h2 style={{ fontSize: '1.15rem', margin: 0 }}>Còpia de seguretat (DAT-02)</h2>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Exporta tots els events persistits a IndexedDB en format JSON. La importació valida l'estructura i fusiona per event_id (idempotent).
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.75rem' }}>
          <button
            onClick={handleExportJSON}
            disabled={!repoReady}
            style={{
              backgroundColor: repoReady ? 'var(--chem-primary)' : 'var(--border-medium)',
              color: '#FFFFFF',
              padding: '0.55rem 1rem', borderRadius: 'var(--radius-md)',
              fontWeight: 600, fontSize: '0.85rem',
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              boxShadow: repoReady ? 'var(--shadow-subtle)' : 'none',
              opacity: repoReady ? 1 : 0.6,
              cursor: repoReady ? 'pointer' : 'not-allowed',
            }}
          >
            <Download size={15} />
            Exportar progrés (JSON)
          </button>

          <label
            style={{
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-medium)',
              padding: '0.55rem 1rem', borderRadius: 'var(--radius-md)',
              fontWeight: 500, fontSize: '0.85rem',
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              cursor: repoReady ? 'pointer' : 'not-allowed',
              opacity: repoReady ? 1 : 0.6,
            }}
          >
            <Upload size={15} />
            Importar còpia (JSON)
            <input
              type="file"
              accept=".json"
              style={{ display: 'none' }}
              onChange={handleImportJSON}
              disabled={!repoReady}
            />
          </label>
        </div>

        {notice && (
          <div
            role="alert"
            style={{
              marginTop: '0.75rem', padding: '0.55rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: notice.kind === 'ok' ? 'var(--status-confirmed-bg)' : '#FEF2F2',
              border: `1px solid ${notice.kind === 'ok' ? 'var(--status-confirmed-border)' : '#FCA5A5'}`,
              color: notice.kind === 'ok' ? 'var(--status-confirmed-text)' : '#991B1B',
              fontSize: '0.8rem', display: 'flex', alignItems: 'flex-start', gap: '0.4rem',
            }}
          >
            {notice.kind === 'ok'
              ? <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: '1px' }} />
              : <AlertTriangle size={15} style={{ flexShrink: 0, marginTop: '1px' }} />
            }
            <span>{notice.text}</span>
          </div>
        )}
      </section>

      <PlaceholderNotice
        phase="Pendent Fase F4"
        title="Projeccions de progrés curricular"
        description="El càlcul real de cobertura per tema es calcularà a partir dels events registrats a IndexedDB quan s'implementi la Fase F4."
      />

      <PlaceholderNotice
        phase="Pendent Fase F7"
        title="Sincronització mòbil-ordinador (DAT-04 / DAT-05)"
        description="La sincronització remota s'incorporarà en la fase F7 com a mecanisme multi-dispositiu."
      />
    </div>
  );
};
