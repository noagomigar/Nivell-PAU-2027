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
    // Salvaguarda perquè el planificador no quedi bloquejat sense cap minut setmanal
    result[1] = 60;
  }
  return result;
}

function buildReinforcementTasks(
  difficulties: DifficultyRecommendation[]
): Omit<StudyTask, 'scheduledDate' | 'status'>[] {
  return difficulties.slice(0, 4).map((diff) => ({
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
    verificationStatus: 'CONFIRMED_2027',
    prerequisiteSubtopics: [],
  }));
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
  const maxDayCapacity = Math.max(...Object.values(availability));

  const difficulties = detectDifficulties(openErrors, cardStates);
  const subtopicStatuses = computeSubtopicStatuses({
    taskStatuses: plannerState.taskStatuses,
    manualSubtopicStatuses: plannerState.manualSubtopicStatuses,
    completedExerciseIds: plannerState.completedExerciseIds,
    cardStates,
    difficulties,
  });

  const baseTasks = buildBaseItineraryTasks();
  const reinforceTasks = buildReinforcementTasks(difficulties);

  // Separem tasques completades de les pendents/posposades/no realitzades
  const completedTasks: StudyTask[] = [];
  const pendingTemplates: (Omit<StudyTask, 'scheduledDate' | 'status'> & {
    savedStatus: StudyTaskStatus;
  })[] = [];

  const allTemplates = [...reinforceTasks, ...baseTasks];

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
    } else {
      pendingTemplates.push({ ...tpl, savedStatus });
    }
  }

  // Reordenem pendents prioritzant reforç i tasques posposades/no fetes,
  // però respectant estrictament els prerequisits dins del temari.
  const priorityScore = (t: (typeof pendingTemplates)[number]): number => {
    if (t.kind === 'diagnostic') return 0;
    if (t.kind === 'reinforce') return 1;
    if (t.savedStatus === 'missed' || t.savedStatus === 'postponed') return 2;
    if (t.phaseId === 'phase-1') return 3;
    if (t.phaseId === 'phase-2') return 4;
    if (t.phaseId === 'phase-3') return 5;
    if (t.phaseId === 'phase-4') return 6;
    return 7;
  };

  // Mantenim l'ordre topològic relatiu dins de cada nivell de prioritat
  const orderedPending: typeof pendingTemplates = [];
  const remaining = [...pendingTemplates];
  const scheduledSubtopics = new Set<string>(
    completedTasks.map((t) => t.subtopic_id).filter((x): x is string => Boolean(x))
  );

  // Tots els subtemes que ja tenen almenys una tasca pendent al conjunt
  const pendingSubtopics = new Set<string>(
    pendingTemplates.map((t) => t.subtopic_id).filter((x): x is string => Boolean(x))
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

    // Si hi hagués cap cicle extern, agafem el primer element
    if (chosenIdx === -1) chosenIdx = 0;

    const [picked] = remaining.splice(chosenIdx, 1);
    orderedPending.push(picked);
    if (picked.subtopic_id) {
      scheduledSubtopics.add(picked.subtopic_id);
    }
  }

  // Assignació automàtica a dies disponibles a partir d'avui (reprogramació automàtica)
  const scheduleStart = today > plannerState.startDate ? today : plannerState.startDate;
  let currentDate = scheduleStart;
  let usedOnCurrentDate = 0;
  let safetyCounter = 0;

  const scheduledPendingTasks: StudyTask[] = [];

  for (const tpl of orderedPending) {
    while (safetyCounter < 730) {
      const dow = parseLocalDate(currentDate).getDay();
      const cap = availability[dow] ?? 0;

      if (cap <= 0) {
        currentDate = addDaysStr(currentDate, 1);
        usedOnCurrentDate = 0;
        safetyCounter++;
        continue;
      }

      const fitsNormally = usedOnCurrentDate + tpl.estimatedMinutes <= cap;
      const fitsAsOversizeAlone = usedOnCurrentDate === 0 && tpl.estimatedMinutes > maxDayCapacity;

      if (fitsNormally || fitsAsOversizeAlone) {
        scheduledPendingTasks.push({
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

  const projectedFinishDate =
    scheduledPendingTasks.length > 0
      ? scheduledPendingTasks[scheduledPendingTasks.length - 1].scheduledDate
      : today;

  // Càlcul del ritme respecte a la data objectiu (juny 2027)
  const targetFinish = '2027-06-05';
  const diffDays = Math.round(
    (parseLocalDate(projectedFinishDate).getTime() - parseLocalDate(targetFinish).getTime()) /
      (1000 * 60 * 60 * 24)
  );

  let paceStatus: PaceStatus = 'on_track';
  let paceMessage =
    'Vas al dia per completar tot el temari i els simulacres abans de la PAU de juny 2027.';

  if (diffDays <= -14) {
    paceStatus = 'ahead';
    paceMessage = `Vas per davant del calendari previst: acabaries cap al ${projectedFinishDate}, amb marge extra per a repassos.`;
  } else if (diffDays <= 0) {
    paceStatus = 'on_track';
    paceMessage = `Ritme adequat per arribar amb tot preparat abans de l'examen (${projectedFinishDate}).`;
  } else if (diffDays <= 21) {
    paceStatus = 'slightly_behind';
    paceMessage = `Lleuger retard respecte a juny 2027 (finalització estimada: ${projectedFinishDate}). Afegeix ~30 min setmanals o aprofita un dissabte puntual.`;
  } else {
    paceStatus = 'at_risk';
    paceMessage = `Ritme insuficient per acabar abans de juny 2027 (finalització estimada: ${projectedFinishDate}). Convé ampliar la disponibilitat setmanal.`;
  }

  // Progrés per assignatura (només subtemes no exclosos i no pendents de verificació)
  const schedulableItems = getAllSubtopicItems().filter((it) =>
    isSchedulableSubtopic(it.subtopic)
  );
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
    phases: PLANNER_PHASES,
    tasks: allTasks,
    todayTasks,
    upcomingTasks,
    milestones,
    weeklyPlannedMinutes,
    weeklyCompletedMinutes,
    totalMinutesPlanned,
    totalMinutesCompleted,
    paceStatus,
    paceMessage,
    projectedFinishDate,
    difficulties,
    subtopicStatuses,
    subjectProgress,
  };
}
