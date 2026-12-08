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

describe('Planner Corrections (Hours, Dates, Interleaving, Unavailable Days, Diagnostic, Verification)', () => {
  it('interleaves Biology and Chemistry from the very start while keeping extra Chemistry prerequisite weight', () => {
    const baseTasks = buildBaseItineraryTasks();
    const firstSixStudy = baseTasks.filter((t) => t.kind === 'study').slice(0, 6);
    const hasBio = firstSixStudy.some((t) => t.subject === 'BIOLOGIA');
    const hasQui = firstSixStudy.some((t) => t.subject === 'QUIMICA');
    expect(hasBio).toBe(true);
    expect(hasQui).toBe(true);
  });

  it('includes representative exercises from both subjects in the initial diagnostic', () => {
    const baseTasks = buildBaseItineraryTasks();
    const diag = baseTasks.find((t) => t.kind === 'diagnostic')!;
    expect(diag.exerciseIds.length).toBeGreaterThanOrEqual(4);
    expect(diag.exerciseIds.some((id) => id.includes('QUI'))).toBe(true);
    expect(diag.exerciseIds.some((id) => id.includes('BIO'))).toBe(true);
  });

  it('schedules all content, evaluations and mocks by 2027-05-31 and reserves 2027-06-01..08 for light_review only', () => {
    const snapshot = buildPlannerSnapshot({
      plannerState: DEFAULT_PLANNER_STATE,
      openErrors: [],
      cardStates: [],
      today: '2026-12-08',
    });

    expect(snapshot.deficitMinutes).toBe(0);
    expect(snapshot.projectedContentFinishDate <= '2027-05-31').toBe(true);

    const juneTasks = snapshot.tasks.filter(
      (t) => t.scheduledDate >= '2027-06-01' && t.scheduledDate <= '2027-06-08'
    );
    expect(juneTasks.length).toBeGreaterThan(0);
    expect(juneTasks.every((t) => t.kind === 'light_review')).toBe(true);
  });

  it('reports deficit and never shows on_track/ahead when weekly availability cannot fit remaining tasks before 2027-05-31', () => {
    const lowAvailState: PlannerState = {
      ...DEFAULT_PLANNER_STATE,
      availability: { 1: 60, 2: 0, 3: 60, 4: 0, 5: 0, 6: 0, 0: 0 }, // 2h/week
    };
    const snapshot = buildPlannerSnapshot({
      plannerState: lowAvailState,
      openErrors: [],
      cardStates: [],
      today: '2026-12-08',
    });

    expect(snapshot.deficitMinutes).toBeGreaterThan(0);
    expect(snapshot.paceStatus).toBe('at_risk');
    expect(snapshot.paceMessage).toContain('Dèficit');
  });

  it('skips unavailableDates and redistributes without overloading subsequent days', () => {
    const state: PlannerState = {
      ...DEFAULT_PLANNER_STATE,
      unavailableDates: ['2026-12-08', '2026-12-10'], // dimarts i dijous no disponibles
    };
    const snapshot = buildPlannerSnapshot({
      plannerState: state,
      openErrors: [],
      cardStates: [],
      today: '2026-12-08',
    });

    expect(snapshot.tasks.some((t) => t.scheduledDate === '2026-12-08')).toBe(false);
    expect(snapshot.tasks.some((t) => t.scheduledDate === '2026-12-10')).toBe(false);

    // Dimecres 2026-12-09 té màxim 60 min: no s'ha de sobrecarregar
    const wedMinutes = snapshot.tasks
      .filter((t) => t.scheduledDate === '2026-12-09')
      .reduce((acc, t) => acc + t.estimatedMinutes, 0);
    expect(wedMinutes).toBeLessThanOrEqual(60);
  });

  it('never marks REFERENCE_2025 Biology milestones as CONFIRMED_2027', () => {
    const baseTasks = buildBaseItineraryTasks();
    const ref2025MilestoneIds = new Set([
      'milestone:cumulative-bio',
      'milestone:official-exam:SRC-BIO-05',
      'milestone:official-exam:SRC-BIO-06',
      'milestone:timed-mock-bio',
      'milestone:light-review-bio',
    ]);
    const refBioMilestones = baseTasks.filter((t) => ref2025MilestoneIds.has(t.id));
    expect(refBioMilestones).toHaveLength(5);
    expect(refBioMilestones.every((m) => m.verificationStatus === 'REFERENCE_2025')).toBe(true);
  });

  it('never exceeds 6h/week in any week and never assigns more hours to a phase than its real period capacity', () => {
    const snapshot = buildPlannerSnapshot({
      plannerState: DEFAULT_PLANNER_STATE,
      openErrors: [],
      cardStates: [],
      today: '2026-12-08',
    });

    expect(snapshot.overloadedPhases).toEqual([]);
    expect(snapshot.overloadedWeeks).toEqual([]);
    for (let i = 0; i < snapshot.phases.length; i++) {
      const phase = snapshot.phases[i];
      expect(phase.assignedMinutes ?? 0).toBeLessThanOrEqual(phase.availableMinutes ?? 0);
      expect(phase.targetEndDate <= '2027-05-31').toBe(true);
      if (i > 0) {
        expect(snapshot.phases[i - 1].targetEndDate < phase.startDate).toBe(true);
      }
    }
    expect(snapshot.phases[4].targetEndDate).toBe('2027-05-31');

    // Cada tasca pertany a una única fase
    const taskIds = snapshot.tasks.map((t) => t.id);
    expect(new Set(taskIds).size).toBe(taskIds.length);
  });
});
