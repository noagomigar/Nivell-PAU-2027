import { describe, expect, it } from 'vitest';
import {
  PLANNER_PHASES,
  buildBaseItineraryTasks,
  getAllSubtopicItems,
  isSchedulableSubtopic,
  topologicalOrderSubtopics,
} from '../itinerary';
import { computeSubtopicStatuses, detectDifficulties } from '../mastery';
import { buildPlannerSnapshot } from '../scheduler';
import { DEFAULT_PLANNER_STATE, PlannerState } from '../../../types/planner';
import { CardState, PersistedError } from '../../../types/persistence';

describe('Planner Itinerary & Prerequisites', () => {
  it('contains all 5 phases up to June 2027', () => {
    expect(PLANNER_PHASES).toHaveLength(5);
    expect(PLANNER_PHASES[0].id).toBe('phase-1');
    expect(PLANNER_PHASES[4].id).toBe('phase-5');
  });

  it('orders subtopics strictly after their prerequisites', () => {
    const items = getAllSubtopicItems().filter((it) => isSchedulableSubtopic(it.subtopic));
    const ordered = topologicalOrderSubtopics(items);
    const indexById = new Map<string, number>();
    ordered.forEach((it, idx) => indexById.set(it.subtopic.subtopic_id, idx));

    for (const it of ordered) {
      const myIdx = indexById.get(it.subtopic.subtopic_id)!;
      for (const prereq of it.subtopic.prerequisites) {
        const prereqIdx = indexById.get(prereq);
        if (prereqIdx !== undefined) {
          expect(prereqIdx).toBeLessThan(myIdx);
        }
      }
    }
  });

  it('places official PAU exams in Phase 4 after >= 60% of study tasks', () => {
    const baseTasks = buildBaseItineraryTasks();
    const studyTasks = baseTasks.filter((t) => t.kind === 'study');
    const examIndices = baseTasks
      .map((t, idx) => (t.kind === 'official_exam' ? idx : -1))
      .filter((idx) => idx !== -1);

    expect(examIndices.length).toBeGreaterThanOrEqual(3);
    const firstExamIdx = Math.min(...examIndices);
    const studyBeforeFirstExam = baseTasks
      .slice(0, firstExamIdx)
      .filter((t) => t.kind === 'study').length;

    expect(studyBeforeFirstExam / studyTasks.length).toBeGreaterThanOrEqual(0.6);
    expect(baseTasks[0].kind).toBe('diagnostic');
  });
});

describe('Planner Scheduler & Adaptation', () => {
  it('respects weekly availability and does not overload 30-min Tue/Fri days', () => {
    const state: PlannerState = {
      ...DEFAULT_PLANNER_STATE,
      startDate: '2026-12-08',
    };
    const snapshot = buildPlannerSnapshot({
      plannerState: state,
      openErrors: [],
      cardStates: [],
      today: '2026-12-08', // dimarts (30 min)
    });

    const tuesdayTasks = snapshot.tasks.filter(
      (t) => t.scheduledDate === '2026-12-08' && t.status !== 'completed'
    );
    const tuesdayMinutes = tuesdayTasks.reduce((a, t) => a + t.estimatedMinutes, 0);
    expect(tuesdayMinutes).toBeLessThanOrEqual(30);
    expect(snapshot.todayTasks.length).toBeGreaterThan(0);
  });

  it('automatically reschedules postponed and missed tasks starting from today', () => {
    const base = buildBaseItineraryTasks();
    const firstStudy = base.find((t) => t.kind === 'study')!;
    const state: PlannerState = {
      ...DEFAULT_PLANNER_STATE,
      taskStatuses: {
        [firstStudy.id]: {
          status: 'missed',
          updatedAt: '2026-12-07T18:00:00.000Z',
          deferredCount: 1,
        },
      },
    };

    const snapshot = buildPlannerSnapshot({
      plannerState: state,
      openErrors: [],
      cardStates: [],
      today: '2026-12-10', // dijous (120 min)
    });

    const rescheduled = snapshot.tasks.find((t) => t.id === firstStudy.id)!;
    expect(rescheduled.status).toBe('missed');
    expect(rescheduled.scheduledDate >= '2026-12-10').toBe(true);
  });
});

describe('Mastery & Difficulty Detection', () => {
  it('never marks a subtopic mastered solely from theory without completing exercises', () => {
    const items = getAllSubtopicItems().filter(
      (it) => isSchedulableSubtopic(it.subtopic) && it.subtopic.practice_exercises.length > 0
    );
    const sample = items[0].subtopic;

    const statusesOnlyTheory = computeSubtopicStatuses({
      taskStatuses: {
        [`task:${sample.subtopic_id}:study`]: {
          status: 'completed',
          updatedAt: '2026-12-08T10:00:00.000Z',
        },
      },
      manualSubtopicStatuses: {},
      completedExerciseIds: {},
      cardStates: [],
      difficulties: [],
    });

    expect(statusesOnlyTheory[sample.subtopic_id]).not.toBe('mastered');
    expect(statusesOnlyTheory[sample.subtopic_id]).toBe('in_progress');
  });

  it('detects difficulties from open errors and weak cards and schedules reinforcement', () => {
    const items = getAllSubtopicItems().filter(
      (it) => isSchedulableSubtopic(it.subtopic) && it.subtopic.rule_ids.length > 0
    );
    const sample = items[0].subtopic;

    const openErrors: PersistedError[] = [
      {
        event_id: 'err-1',
        rule_id: sample.rule_ids[0],
        subject: sample.subject,
        error_type: 'calcul',
        title: 'Error de càlcul',
        note: 'Unitats incorrectes',
        logged_at: '2026-12-08T09:00:00.000Z',
        resolved: false,
        resolved_at: null,
      },
    ];

    const cardStates: CardState[] =
      sample.flashcard_ids.length > 0
        ? [
            {
              card_id: sample.flashcard_ids[0],
              level: 'oblidada',
              last_reviewed_at: '2026-12-08T09:00:00.000Z',
              review_count: 1,
              repetitions: 0,
              ease_factor: 2.5,
              interval_days: 1,
              lapses: 1,
              due_date: '2026-12-09',
              last_review_date: '2026-12-08',
              last_day_outcome: 'negative',
            },
          ]
        : [];

    const difficulties = detectDifficulties(openErrors, cardStates);
    expect(difficulties.some((d) => d.subtopic_id === sample.subtopic_id)).toBe(true);

    const snapshot = buildPlannerSnapshot({
      plannerState: DEFAULT_PLANNER_STATE,
      openErrors,
      cardStates,
      today: '2026-12-10',
    });

    expect(snapshot.tasks.some((t) => t.kind === 'reinforce' && t.subtopic_id === sample.subtopic_id)).toBe(
      true
    );
    expect(snapshot.subtopicStatuses[sample.subtopic_id]).toBe('needs_review');
  });
});
