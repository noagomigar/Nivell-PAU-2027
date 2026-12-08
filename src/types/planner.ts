import { SubjectId, VerificationStatus } from './index';

export type SubtopicMasteryStatus =
  | 'not_started'
  | 'in_progress'
  | 'studied'
  | 'needs_review'
  | 'mastered';

export type StudyTaskStatus = 'pending' | 'completed' | 'postponed' | 'missed';

export type StudyTaskKind =
  | 'study'
  | 'reinforce'
  | 'diagnostic'
  | 'block_eval'
  | 'cumulative_eval'
  | 'official_exam'
  | 'timed_mock'
  | 'error_analysis'
  | 'light_review';

export type PhaseId = 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4' | 'phase-5';

export interface PlannerPhase {
  id: PhaseId;
  order: number;
  title: string;
  subtitle: string;
  startDate: string; // YYYY-MM-DD
  targetEndDate: string; // YYYY-MM-DD
  description: string;
  assignedMinutes?: number;
  availableMinutes?: number;
}

/** Minuts disponibles per dia de la setmana (0=diumenge, 1=dilluns ... 6=dissabte). */
export type WeeklyAvailability = Record<number, number>;

export const DEFAULT_WEEKLY_AVAILABILITY: WeeklyAvailability = {
  1: 120, // Dilluns ~2 h
  2: 30,  // Dimarts ~30 min
  3: 60,  // Dimecres ~1 h
  4: 120, // Dijous ~2 h
  5: 30,  // Divendres ~30 min
  6: 0,   // Dissabte (variable)
  0: 0,   // Diumenge (variable)
};

export interface StudyTask {
  id: string;
  scheduledDate: string; // YYYY-MM-DD
  subject: SubjectId;
  block_id: string;
  topic_id: string;
  subtopic_id?: string;
  phaseId: PhaseId;
  kind: StudyTaskKind;
  title: string;
  concreteInstruction: string;
  theorySectionTitles: string[];
  exerciseIds: string[];
  flashcardIds: string[];
  learningObjective: string;
  estimatedMinutes: number;
  verificationStatus: VerificationStatus;
  status: StudyTaskStatus;
  isMilestone?: boolean;
  officialSourceNote?: string;
  prerequisiteSubtopics: string[];
}

export interface TaskStatusRecord {
  status: StudyTaskStatus;
  updatedAt: string;
  deferredCount?: number;
}

export interface PlannerState {
  startDate: string; // YYYY-MM-DD
  examDate: string;  // YYYY-MM-DD (juny 2027)
  availability: WeeklyAvailability;
  unavailableDates: string[]; // YYYY-MM-DD
  taskStatuses: Record<string, TaskStatusRecord>;
  manualSubtopicStatuses: Record<string, SubtopicMasteryStatus>;
  completedExerciseIds: Record<string, boolean>;
}

export const DEFAULT_PLANNER_STATE: PlannerState = {
  startDate: '2026-12-08',
  examDate: '2027-06-09',
  availability: { ...DEFAULT_WEEKLY_AVAILABILITY },
  unavailableDates: [],
  taskStatuses: {},
  manualSubtopicStatuses: {},
  completedExerciseIds: {},
};

export type PaceStatus = 'ahead' | 'on_track' | 'slightly_behind' | 'at_risk';

export interface DifficultyRecommendation {
  subtopic_id: string;
  rule_id: string;
  subject: SubjectId;
  title: string;
  openErrorCount: number;
  weakCardIds: string[];
  repeatExerciseIds: string[];
  reason: string;
}

export interface PlannerSnapshot {
  today: string;
  phases: PlannerPhase[];
  tasks: StudyTask[];
  todayTasks: StudyTask[];
  upcomingTasks: StudyTask[];
  milestones: StudyTask[];
  weeklyPlannedMinutes: number;
  weeklyCompletedMinutes: number;
  totalMinutesPlanned: number;
  totalMinutesCompleted: number;
  availableMinutesUntilDeadline: number;
  remainingContentMinutes: number;
  deficitMinutes: number;
  projectedContentFinishDate: string;
  overloadedPhases: PhaseId[];
  overloadedWeeks: string[];
  paceStatus: PaceStatus;
  paceMessage: string;
  projectedFinishDate: string;
  difficulties: DifficultyRecommendation[];
  subtopicStatuses: Record<string, SubtopicMasteryStatus>;
  subjectProgress: {
    QUIMICA: { completed: number; total: number; mastered: number; percent: number };
    BIOLOGIA: { completed: number; total: number; mastered: number; percent: number };
  };
}
