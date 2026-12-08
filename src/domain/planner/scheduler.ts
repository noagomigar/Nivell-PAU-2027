import { VerificationStatus } from '../../types';
import { CardState, PersistedError } from '../../types/persistence';
import {
  DEFAULT_WEEKLY_AVAILABILITY,
  DifficultyRecommendation,
  PaceStatus,
  PlannerSnapshot,
  PlannerState,
  StudyTask,
  StudyTaskStatus,
  WeeklyAvailability,
} from '../../types/planner';
import {
  CONTENT_DEADLINE,
  FINAL_REVIEW_START,
  PLANNER_PHASES,
  buildBaseItineraryTasks,
  getAllSubtopicItems,
  isSchedulableSubtopic,
} from './itinerary';
import { computeSubtopicStatuses, detectDifficulties } from './mastery';

export function toLocalDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDaysStr(dateStr: string, days: number): string {
  const dt = parseLocalDate(dateStr);
  dt.setDate(dt.getDate() + days);
  return toLocalDateStr(dt);
}

export function getWeekBounds(dateStr: string): { weekStart: string; weekEnd: string } {
  const dt = parseLocalDate(dateStr);
  const dow = dt.getDay(); // 0=dg, 1=dl ... 6=ds
  const diffToMonday = dow === 0 ? -6 : 1 - dow;
  const monday = new Date(dt);
  monday.setDate(dt.getDate() + diffToMonday);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return {
    weekStart: toLocalDateStr(monday),
    weekEnd: toLocalDateStr(sunday),
  };
}

function normalizeAvailability(avail?: WeeklyAvailability): WeeklyAvailability {
  const result: WeeklyAvailability = { ...DEFAULT_WEEKLY_AVAILABILITY };
  if (!avail) return result;
  for (let d = 0; d <= 6; d++) {
    const val = avail[d];
    if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
      result[d] = Math.min(480, Math.round(val));
    }
  }
  const total = Object.values(result).reduce((acc, v) => acc + v, 0);
  if (total <= 0) {
    result[1] = 60;
  }
  return result;
}

function buildReinforcementTasks(
  difficulties: DifficultyRecommendation[],
  statusBySubtopic: Map<string, VerificationStatus>
): Omit<StudyTask, 'scheduledDate' | 'status'>[] {
  return difficulties.slice(0, 4).map((diff) => {
    const verificationStatus = statusBySubtopic.get(diff.subtopic_id) ?? 'REFERENCE_2025';
    return {
      id: `reinforce:${diff.subtopic_id}`,
      subject: diff.subject,
      block_id: diff.subtopic_id.split('-').slice(0, 2).join('-'),
      topic_id: diff.subtopic_id,
      subtopic_id: diff.subtopic_id,
      phaseId: 'phase-3',
      kind: 'reinforce',
      title: `Reforç dirigit · ${diff.title}`,
      concreteInstruction: `${diff.reason}. Repeteix ${diff.repeatExerciseIds.join(', ') || 'els exercicis del subtema'} i repassa ${diff.weakCardIds.length} targetes febles.`,
      theorySectionTitles: [],
      exerciseIds: diff.repeatExerciseIds,
      flashcardIds: diff.weakCardIds,
      learningObjective: `Resoldre les dificultats detectades a ${diff.title}.`,
      estimatedMinutes: 30,
      verificationStatus,
      officialSourceNote:
        verificationStatus === 'REFERENCE_2025'
          ? 'Subtema basat en referència 2025.'
          : undefined,
      prerequisiteSubtopics: [],
    };
  });
}

function computeAvailableMinutesBetween(
  startDate: string,
  endDate: string,
  availability: WeeklyAvailability,
  unavailableSet: Set<string>
): number {
  if (startDate > endDate) return 0;
  let total = 0;
  let cur = startDate;
  let guard = 0;
  while (cur <= endDate && guard < 1000) {
    if (!unavailableSet.has(cur)) {
      const dow = parseLocalDate(cur).getDay();
      total += availability[dow] ?? 0;
    }
    cur = addDaysStr(cur, 1);
    guard++;
  }
  return total;
}

function scheduleTaskQueue(
  queue: (Omit<StudyTask, 'scheduledDate' | 'status'> & { savedStatus: StudyTaskStatus })[],
  startDate: string,
  availability: WeeklyAvailability,
  unavailableSet: Set<string>
): StudyTask[] {
  const maxDayCapacity = Math.max(...Object.values(availability));
  let currentDate = startDate;
  let usedOnCurrentDate = 0;
  let safetyCounter = 0;
  let prevPhaseId: string | null = null;
  const scheduled: StudyTask[] = [];

  for (const tpl of queue) {
    // Evita que dues fases consecutives comparteixin el mateix dia natural
    if (prevPhaseId !== null && prevPhaseId !== tpl.phaseId && usedOnCurrentDate > 0) {
      currentDate = addDaysStr(currentDate, 1);
      usedOnCurrentDate = 0;
    }
    prevPhaseId = tpl.phaseId;

    while (safetyCounter < 730) {
      const dow = parseLocalDate(currentDate).getDay();
      const cap = unavailableSet.has(currentDate) ? 0 : (availability[dow] ?? 0);

      if (cap <= 0) {
        currentDate = addDaysStr(currentDate, 1);
        usedOnCurrentDate = 0;
        safetyCounter++;
        continue;
      }

      const fitsNormally = usedOnCurrentDate + tpl.estimatedMinutes <= cap;
      const fitsAsOversizeAlone = usedOnCurrentDate === 0 && tpl.estimatedMinutes > maxDayCapacity;

      if (fitsNormally || fitsAsOversizeAlone) {
        scheduled.push({
          ...tpl,
          scheduledDate: currentDate,
          status: tpl.savedStatus,
        });
        usedOnCurrentDate += tpl.estimatedMinutes;
        break;
      }

      currentDate = addDaysStr(currentDate, 1);
      usedOnCurrentDate = 0;
      safetyCounter++;
    }
  }

  return scheduled;
}

export function buildPlannerSnapshot(params: {
  plannerState: PlannerState;
  openErrors: PersistedError[];
  cardStates: CardState[];
  today?: string;
}): PlannerSnapshot {
  const today = params.today ?? toLocalDateStr(new Date());
  const { plannerState, openErrors, cardStates } = params;
  const availability = normalizeAvailability(plannerState.availability);
  const unavailableSet = new Set(plannerState.unavailableDates ?? []);

  const allItems = getAllSubtopicItems();
  const statusBySubtopic = new Map<string, VerificationStatus>();
  for (const it of allItems) {
    statusBySubtopic.set(it.subtopic.subtopic_id, it.subtopic.verification_status);
  }

  const difficulties = detectDifficulties(openErrors, cardStates);
  const subtopicStatuses = computeSubtopicStatuses({
    taskStatuses: plannerState.taskStatuses,
    manualSubtopicStatuses: plannerState.manualSubtopicStatuses,
    completedExerciseIds: plannerState.completedExerciseIds,
    cardStates,
    difficulties,
  });

  const baseTasks = buildBaseItineraryTasks();
  const reinforceTasks = buildReinforcementTasks(difficulties, statusBySubtopic);
  const allTemplates = [...reinforceTasks, ...baseTasks];

  const completedTasks: StudyTask[] = [];
  const pendingContentTemplates: (Omit<StudyTask, 'scheduledDate' | 'status'> & {
    savedStatus: StudyTaskStatus;
  })[] = [];
  const pendingLightReviewTemplates: (Omit<StudyTask, 'scheduledDate' | 'status'> & {
    savedStatus: StudyTaskStatus;
  })[] = [];

  for (const tpl of allTemplates) {
    const rec = plannerState.taskStatuses[tpl.id];
    const savedStatus: StudyTaskStatus = rec?.status ?? 'pending';

    if (savedStatus === 'completed') {
      const doneDate = rec?.updatedAt ? rec.updatedAt.slice(0, 10) : today;
      completedTasks.push({
        ...tpl,
        scheduledDate: doneDate,
        status: 'completed',
      });
    } else if (tpl.kind === 'light_review') {
      pendingLightReviewTemplates.push({ ...tpl, savedStatus });
    } else {
      pendingContentTemplates.push({ ...tpl, savedStatus });
    }
  }

  const priorityScore = (t: (typeof pendingContentTemplates)[number]): number => {
    if (t.kind === 'diagnostic') return 0;
    if (t.kind === 'reinforce') return 1;
    if (t.savedStatus === 'missed' || t.savedStatus === 'postponed') return 2;
    if (t.phaseId === 'phase-1') return 3;
    if (t.phaseId === 'phase-2') return 4;
    if (t.phaseId === 'phase-3') return 5;
    if (t.phaseId === 'phase-4') return 6;
    return 7;
  };

  const orderedPending: typeof pendingContentTemplates = [];
  const remaining = [...pendingContentTemplates];
  const scheduledSubtopics = new Set<string>(
    completedTasks.map((t) => t.subtopic_id).filter((x): x is string => Boolean(x))
  );
  const pendingSubtopics = new Set<string>(
    pendingContentTemplates.map((t) => t.subtopic_id).filter((x): x is string => Boolean(x))
  );

  while (remaining.length > 0) {
    let chosenIdx = -1;
    let bestScore = Infinity;

    for (let i = 0; i < remaining.length; i++) {
      const candidate = remaining[i];
      const prereqsReady = candidate.prerequisiteSubtopics.every(
        (pre) =>
          pre === candidate.subtopic_id ||
          scheduledSubtopics.has(pre) ||
          !pendingSubtopics.has(pre)
      );
      if (!prereqsReady) continue;

      const score = priorityScore(candidate);
      if (score < bestScore) {
        bestScore = score;
        chosenIdx = i;
        if (score === 0) break;
      }
    }

    if (chosenIdx === -1) chosenIdx = 0;

    const [picked] = remaining.splice(chosenIdx, 1);
    orderedPending.push(picked);
    if (picked.subtopic_id) {
      scheduledSubtopics.add(picked.subtopic_id);
    }
  }

  const scheduleStart = today > plannerState.startDate ? today : plannerState.startDate;
  const scheduledContentTasks = scheduleTaskQueue(
    orderedPending,
    scheduleStart,
    availability,
    unavailableSet
  );

  // Els repassos lleugers finals van exclusivament a la finestra 01/06/2027 - 08/06/2027 (o a partir d'avui si ja hi som)
  const lightReviewStart = scheduleStart > FINAL_REVIEW_START ? scheduleStart : FINAL_REVIEW_START;
  const scheduledLightReviews = scheduleTaskQueue(
    pendingLightReviewTemplates,
    lightReviewStart,
    availability,
    unavailableSet
  );

  const scheduledPendingTasks = [...scheduledContentTasks, ...scheduledLightReviews];

  const allTasks = [...completedTasks, ...scheduledPendingTasks].sort((a, b) =>
    a.scheduledDate.localeCompare(b.scheduledDate)
  );

  const todayTasks = allTasks.filter(
    (t) => t.scheduledDate === today && t.status !== 'completed'
  );
  const upcomingTasks = allTasks
    .filter((t) => t.scheduledDate > today && t.status !== 'completed')
    .slice(0, 12);
  const milestones = allTasks.filter((t) => t.isMilestone);

  const { weekStart, weekEnd } = getWeekBounds(today);
  const weekTasks = allTasks.filter(
    (t) => t.scheduledDate >= weekStart && t.scheduledDate <= weekEnd
  );
  const weeklyPlannedMinutes = weekTasks.reduce((acc, t) => acc + t.estimatedMinutes, 0);
  const weeklyCompletedMinutes = weekTasks
    .filter((t) => t.status === 'completed')
    .reduce((acc, t) => acc + t.estimatedMinutes, 0);

  const totalMinutesPlanned = allTasks.reduce((acc, t) => acc + t.estimatedMinutes, 0);
  const totalMinutesCompleted = completedTasks.reduce((acc, t) => acc + t.estimatedMinutes, 0);

  // Càlcul estricte respecte a la data límit real del temari i simulacres (2027-05-31)
  const availableMinutesUntilDeadline = computeAvailableMinutesBetween(
    scheduleStart,
    CONTENT_DEADLINE,
    availability,
    unavailableSet
  );
  const remainingContentMinutes = scheduledContentTasks.reduce(
    (acc, t) => acc + t.estimatedMinutes,
    0
  );
  const deficitMinutes = Math.max(0, remainingContentMinutes - availableMinutesUntilDeadline);

  const projectedContentFinishDate =
    scheduledContentTasks.length > 0
      ? scheduledContentTasks[scheduledContentTasks.length - 1].scheduledDate
      : today;

  const projectedFinishDate =
    scheduledPendingTasks.length > 0
      ? scheduledPendingTasks[scheduledPendingTasks.length - 1].scheduledDate
      : today;

  // Càlcul dinàmic de fases cronològiques, consecutives i sense solapaments
  let prevPhaseEnd: string | null = null;
  const dynamicPhases = PLANNER_PHASES.map((basePhase) => {
    const phaseTasks = allTasks.filter((t) => t.phaseId === basePhase.id);
    const phaseContentTasks = phaseTasks.filter((t) => t.kind !== 'light_review');

    const firstTaskDate =
      phaseContentTasks.length > 0 ? phaseContentTasks[0].scheduledDate : basePhase.startDate;
    const startDate =
      prevPhaseEnd !== null
        ? addDaysStr(prevPhaseEnd, 1) <= firstTaskDate
          ? addDaysStr(prevPhaseEnd, 1)
          : firstTaskDate
        : scheduleStart < firstTaskDate
        ? scheduleStart
        : firstTaskDate;

    const lastTaskDate =
      phaseContentTasks.length > 0
        ? phaseContentTasks[phaseContentTasks.length - 1].scheduledDate
        : startDate;
    const targetEndDate =
      basePhase.id === 'phase-5'
        ? CONTENT_DEADLINE
        : lastTaskDate >= startDate
        ? lastTaskDate
        : startDate;

    prevPhaseEnd = targetEndDate;

    const assignedMinutes = phaseContentTasks.reduce((acc, t) => acc + t.estimatedMinutes, 0);
    const availableMinutes = computeAvailableMinutesBetween(
      startDate,
      targetEndDate,
      availability,
      unavailableSet
    );

    return {
      ...basePhase,
      startDate,
      targetEndDate,
      assignedMinutes,
      availableMinutes,
    };
  });

  const overloadedPhases = dynamicPhases
    .filter((p) => (p.assignedMinutes ?? 0) > (p.availableMinutes ?? 0))
    .map((p) => p.id);

  // Verificació setmanal (cap setmana pendent pot superar la seva capacitat disponible)
  const pendingByWeek = new Map<string, number>();
  for (const t of scheduledPendingTasks) {
    const { weekStart: ws } = getWeekBounds(t.scheduledDate);
    pendingByWeek.set(ws, (pendingByWeek.get(ws) ?? 0) + t.estimatedMinutes);
  }
  const overloadedWeeks: string[] = [];
  for (const [ws, mins] of pendingByWeek.entries()) {
    const we = addDaysStr(ws, 6);
    const weekCap = computeAvailableMinutesBetween(ws, we, availability, unavailableSet);
    if (mins > weekCap) {
      overloadedWeeks.push(ws);
    }
  }

  const diffDaysToDeadline = Math.round(
    (parseLocalDate(projectedContentFinishDate).getTime() -
      parseLocalDate(CONTENT_DEADLINE).getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const neededH = (remainingContentMinutes / 60).toFixed(1);
  const availH = (availableMinutesUntilDeadline / 60).toFixed(1);
  const deficitH = (deficitMinutes / 60).toFixed(1);

  let paceStatus: PaceStatus;
  let paceMessage: string;

  if (
    deficitMinutes > 0 ||
    projectedContentFinishDate > CONTENT_DEADLINE ||
    overloadedPhases.length > 0 ||
    overloadedWeeks.length > 0
  ) {
    paceStatus = deficitMinutes > 0 && deficitMinutes <= 180 ? 'slightly_behind' : 'at_risk';
    const extraDetails: string[] = [];
    if (overloadedPhases.length > 0) {
      extraDetails.push(`fases sobrecarregades: ${overloadedPhases.join(', ')}`);
    }
    if (overloadedWeeks.length > 0) {
      extraDetails.push(`setmanes sobrecarregades: ${overloadedWeeks.join(', ')}`);
    }
    paceMessage = `Dèficit de ${deficitH} h fins al 31/05/2027: resten ${neededH} h de temari, avaluacions i simulacres, però només tens ${availH} h disponibles (finalització prevista: ${projectedContentFinishDate})${extraDetails.length > 0 ? ` · ${extraDetails.join(' · ')}` : ''}. Cal ampliar la disponibilitat setmanal o recuperar dies.`;
  } else if (diffDaysToDeadline <= -14) {
    paceStatus = 'ahead';
    paceMessage = `Ritme avançat: resten ${neededH} h i disposes de ${availH} h fins al 31/05/2027. Tancaràs temari i simulacres cap al ${projectedContentFinishDate}, amb marge per a la setmana suau de juny.`;
  } else {
    paceStatus = 'on_track';
    paceMessage = `Ritme adequat: resten ${neededH} h i disposes de ${availH} h fins al 31/05/2027 (finalització de temari i simulacres: ${projectedContentFinishDate}).`;
  }

  const schedulableItems = allItems.filter((it) => isSchedulableSubtopic(it.subtopic));
  const subjectProgress = {
    QUIMICA: { completed: 0, total: 0, mastered: 0, percent: 0 },
    BIOLOGIA: { completed: 0, total: 0, mastered: 0, percent: 0 },
  };

  for (const { subtopic } of schedulableItems) {
    if (subtopic.subject !== 'QUIMICA' && subtopic.subject !== 'BIOLOGIA') continue;
    const bucket = subjectProgress[subtopic.subject];
    bucket.total++;
    const st = subtopicStatuses[subtopic.subtopic_id] ?? 'not_started';
    if (st === 'mastered') {
      bucket.mastered++;
      bucket.completed++;
    } else if (st === 'studied') {
      bucket.completed++;
    }
  }

  subjectProgress.QUIMICA.percent =
    subjectProgress.QUIMICA.total > 0
      ? Math.round((subjectProgress.QUIMICA.completed / subjectProgress.QUIMICA.total) * 100)
      : 0;
  subjectProgress.BIOLOGIA.percent =
    subjectProgress.BIOLOGIA.total > 0
      ? Math.round((subjectProgress.BIOLOGIA.completed / subjectProgress.BIOLOGIA.total) * 100)
      : 0;

  return {
    today,
    phases: dynamicPhases,
    tasks: allTasks,
    todayTasks,
    upcomingTasks,
    milestones,
    weeklyPlannedMinutes,
    weeklyCompletedMinutes,
    totalMinutesPlanned,
    totalMinutesCompleted,
    availableMinutesUntilDeadline,
    remainingContentMinutes,
    deficitMinutes,
    projectedContentFinishDate,
    overloadedPhases,
    overloadedWeeks,
    paceStatus,
    paceMessage,
    projectedFinishDate,
    difficulties,
    subtopicStatuses,
    subjectProgress,
  };
}
