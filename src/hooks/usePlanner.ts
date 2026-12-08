import { useCallback, useEffect, useMemo, useState } from 'react';
import { buildPlannerSnapshot } from '../domain/planner/scheduler';
import { ProgressRepository } from '../storage/ProgressRepository';
import { AppSettings, CardState, DEFAULT_SETTINGS, PersistedError } from '../types/persistence';
import {
  DEFAULT_PLANNER_STATE,
  PlannerSnapshot,
  PlannerState,
  StudyTaskStatus,
  SubtopicMasteryStatus,
  WeeklyAvailability,
} from '../types/planner';

export interface UsePlannerResult {
  snapshot: PlannerSnapshot;
  plannerState: PlannerState;
  loading: boolean;
  updateAvailability: (availability: WeeklyAvailability) => Promise<void>;
  toggleUnavailableDate: (dateStr: string) => Promise<void>;
  setTaskStatus: (taskId: string, status: StudyTaskStatus) => Promise<void>;
  setSubtopicManualStatus: (subtopicId: string, status: SubtopicMasteryStatus | null) => Promise<void>;
  toggleExerciseCompleted: (exerciseId: string) => Promise<void>;
  resetPlanner: () => Promise<void>;
  refresh: () => Promise<void>;
}

function mergePlannerState(raw?: Partial<PlannerState>): PlannerState {
  if (!raw) {
    return {
      ...DEFAULT_PLANNER_STATE,
      availability: { ...DEFAULT_PLANNER_STATE.availability },
      unavailableDates: [],
    };
  }
  return {
    startDate: raw.startDate ?? DEFAULT_PLANNER_STATE.startDate,
    examDate: raw.examDate ?? DEFAULT_PLANNER_STATE.examDate,
    availability: {
      ...DEFAULT_PLANNER_STATE.availability,
      ...(raw.availability ?? {}),
    },
    unavailableDates: Array.isArray(raw.unavailableDates) ? [...raw.unavailableDates] : [],
    taskStatuses: { ...(raw.taskStatuses ?? {}) },
    manualSubtopicStatuses: { ...(raw.manualSubtopicStatuses ?? {}) },
    completedExerciseIds: { ...(raw.completedExerciseIds ?? {}) },
  };
}

export function usePlanner(repo: ProgressRepository | null, repoReady: boolean): UsePlannerResult {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [openErrors, setOpenErrors] = useState<PersistedError[]>([]);
  const [cardStates, setCardStates] = useState<CardState[]>([]);
  const [loading, setLoading] = useState(true);

  const plannerState = useMemo(() => mergePlannerState(settings.planner), [settings.planner]);

  const refresh = useCallback(async () => {
    if (!repoReady || !repo) return;
    setLoading(true);
    try {
      const [loadedSettings, loadedErrors, loadedCards] = await Promise.all([
        repo.getSettings(),
        repo.listErrors(),
        repo.listCardStates(),
      ]);
      setSettings(loadedSettings);
      setOpenErrors(loadedErrors);
      setCardStates(loadedCards);
    } finally {
      setLoading(false);
    }
  }, [repo, repoReady]);

  useEffect(() => {
    if (repoReady) {
      void refresh();
    }
  }, [repoReady, refresh]);

  const persistPlanner = useCallback(
    async (updater: (prev: PlannerState) => PlannerState) => {
      const nextPlanner = updater(plannerState);
      const totalWeeklyHours = Number(
        (Object.values(nextPlanner.availability).reduce((a, b) => a + b, 0) / 60).toFixed(1)
      );
      const nextSettings: AppSettings = {
        ...settings,
        weeklyHoursTarget: totalWeeklyHours > 0 ? totalWeeklyHours : settings.weeklyHoursTarget,
        planner: nextPlanner,
      };
      setSettings(nextSettings);
      if (repoReady && repo) {
        await repo.updateSettings(nextSettings);
      }
    },
    [plannerState, repo, repoReady, settings]
  );

  const updateAvailability = useCallback(
    async (availability: WeeklyAvailability) => {
      await persistPlanner((prev) => ({
        ...prev,
        availability: { ...availability },
      }));
    },
    [persistPlanner]
  );

  const toggleUnavailableDate = useCallback(
    async (dateStr: string) => {
      await persistPlanner((prev) => {
        const set = new Set(prev.unavailableDates ?? []);
        if (set.has(dateStr)) {
          set.delete(dateStr);
        } else {
          set.add(dateStr);
        }
        return {
          ...prev,
          unavailableDates: Array.from(set).sort(),
        };
      });
    },
    [persistPlanner]
  );

  const setTaskStatus = useCallback(
    async (taskId: string, status: StudyTaskStatus) => {
      const now = new Date().toISOString();
      await persistPlanner((prev) => {
        const existing = prev.taskStatuses[taskId];
        const deferredCount =
          status === 'postponed' || status === 'missed'
            ? (existing?.deferredCount ?? 0) + 1
            : existing?.deferredCount;

        return {
          ...prev,
          taskStatuses: {
            ...prev.taskStatuses,
            [taskId]: {
              status,
              updatedAt: now,
              ...(deferredCount ? { deferredCount } : {}),
            },
          },
        };
      });
    },
    [persistPlanner]
  );

  const setSubtopicManualStatus = useCallback(
    async (subtopicId: string, status: SubtopicMasteryStatus | null) => {
      await persistPlanner((prev) => {
        const nextManual = { ...prev.manualSubtopicStatuses };
        if (status === null) {
          delete nextManual[subtopicId];
        } else {
          nextManual[subtopicId] = status;
        }
        return {
          ...prev,
          manualSubtopicStatuses: nextManual,
        };
      });
    },
    [persistPlanner]
  );

  const toggleExerciseCompleted = useCallback(
    async (exerciseId: string) => {
      await persistPlanner((prev) => {
        const nextCompleted = { ...prev.completedExerciseIds };
        if (nextCompleted[exerciseId]) {
          delete nextCompleted[exerciseId];
        } else {
          nextCompleted[exerciseId] = true;
        }
        return {
          ...prev,
          completedExerciseIds: nextCompleted,
        };
      });
    },
    [persistPlanner]
  );

  const resetPlanner = useCallback(async () => {
    await persistPlanner(() => mergePlannerState(undefined));
  }, [persistPlanner]);

  const snapshot = useMemo(
    () =>
      buildPlannerSnapshot({
        plannerState,
        openErrors,
        cardStates,
      }),
    [plannerState, openErrors, cardStates]
  );

  return {
    snapshot,
    plannerState,
    loading,
    updateAvailability,
    toggleUnavailableDate,
    setTaskStatus,
    setSubtopicManualStatus,
    toggleExerciseCompleted,
    resetPlanner,
    refresh,
  };
}
