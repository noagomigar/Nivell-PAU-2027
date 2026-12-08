import React, { useState, useEffect } from 'react';
import { ScreenId, SubjectId } from './types';
import { Navigation } from './components/Navigation';
import { IniciScreen } from './screens/IniciScreen';
import { PlanificadorScreen } from './screens/PlanificadorScreen';
import { TemariScreen } from './screens/TemariScreen';
import { EstudiRapidScreen } from './screens/EstudiRapidScreen';
import { TargetesScreen } from './screens/TargetesScreen';
import { ProgresScreen } from './screens/ProgresScreen';
import { useRepository } from './hooks/useRepository';
import { usePlanner } from './hooks/usePlanner';

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('inici');
  const [targetSubject, setTargetSubject] = useState<SubjectId | undefined>(undefined);
  const [targetSubtopicId, setTargetSubtopicId] = useState<string | undefined>(undefined);

  // Repositori IndexedDB (DAT-01, DAT-03)
  const { repo, ready: repoReady, error: repoError } = useRepository();
  const planner = usePlanner(repo, repoReady);

  const handleNavigate = (screen: ScreenId, subject?: SubjectId, subtopicId?: string) => {
    setCurrentScreen(screen);
    if (subject) {
      setTargetSubject(subject);
    }
    setTargetSubtopicId(subtopicId);
    if (screen === 'inici' || screen === 'planificador') {
      void planner.refresh();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    // Registre preparatori de Service Worker per a la PWA (TEC-02 / NFR-01)
    if ('serviceWorker' in navigator && import.meta.env.PROD) {
      navigator.serviceWorker
        .register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL })
        .catch(() => {
          // Mode offline pendent de decisió O-01
        });
    }
  }, []);

  // Avís d'error de BD (no bloqueja la navegació, les pantalles segueixen funcionant)
  const dbErrorBanner = repoError ? (
    <div
      role="alert"
      style={{
        backgroundColor: '#FEF2F2',
        borderBottom: '1px solid #FCA5A5',
        padding: '0.5rem 1rem',
        fontSize: '0.8rem',
        color: '#991B1B',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
      }}
    >
      <strong>Advertència (DAT-01):</strong> IndexedDB no disponible. Les dades no es persistiran en aquesta sessió.{' '}
      <span style={{ color: '#6B7280' }}>{repoError}</span>
    </div>
  ) : null;

  return (
    <div className="app-container">
      {dbErrorBanner}
      <Navigation
        currentScreen={currentScreen}
        onNavigate={(screen) => handleNavigate(screen)}
      />

      <main className="screen-container">
        {currentScreen === 'inici' && (
          <IniciScreen onNavigate={handleNavigate} repo={repo} repoReady={repoReady} planner={planner} />
        )}

        {currentScreen === 'planificador' && (
          <PlanificadorScreen planner={planner} onNavigate={handleNavigate} />
        )}

        {currentScreen === 'temari' && (
          <TemariScreen
            initialSubject={targetSubject || 'QUIMICA'}
            initialSubtopicId={targetSubtopicId}
            completedExerciseIds={planner.plannerState.completedExerciseIds}
            onToggleExerciseCompleted={(exerciseId) => void planner.toggleExerciseCompleted(exerciseId)}
          />
        )}

        {currentScreen === 'estudi-rapid' && (
          <EstudiRapidScreen repo={repo} repoReady={repoReady} />
        )}

        {currentScreen === 'targetes' && (
          <TargetesScreen repo={repo} repoReady={repoReady} />
        )}

        {currentScreen === 'progres' && (
          <ProgresScreen repo={repo} repoReady={repoReady} />
        )}
      </main>
    </div>
  );
};

export default App;
