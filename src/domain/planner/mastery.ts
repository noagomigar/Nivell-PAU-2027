import { CardState, PersistedError } from '../../types/persistence';
import {
  DifficultyRecommendation,
  SubtopicMasteryStatus,
  TaskStatusRecord,
} from '../../types/planner';
import { getAllSubtopicItems, isSchedulableSubtopic } from './itinerary';

export function detectDifficulties(
  openErrors: PersistedError[],
  cardStates: CardState[]
): DifficultyRecommendation[] {
  const unresolvedErrors = openErrors.filter((e) => !e.resolved);
  const weakCardSet = new Set(
    cardStates
      .filter((c) => c.level === 'oblidada' || c.level === 'dificil')
      .map((c) => c.card_id)
  );

  const items = getAllSubtopicItems().filter((it) => isSchedulableSubtopic(it.subtopic));
  const recommendations: DifficultyRecommendation[] = [];

  for (const { subtopic } of items) {
    const ruleSet = new Set(subtopic.rule_ids);
    const matchingErrors = unresolvedErrors.filter((err) => ruleSet.has(err.rule_id));
    const weakCards = subtopic.flashcard_ids.filter((id) => weakCardSet.has(id));

    if (matchingErrors.length === 0 && weakCards.length === 0) {
      continue;
    }

    const errorRuleIds = new Set(matchingErrors.map((e) => e.rule_id));
    const repeatExercises = subtopic.practice_exercises
      .filter((ex) => (ex.rule_id ? errorRuleIds.has(ex.rule_id) : false))
      .map((ex) => ex.exercise_id);

    const fallbackExercises =
      repeatExercises.length > 0
        ? repeatExercises
        : subtopic.practice_exercises.slice(0, 2).map((ex) => ex.exercise_id);

    const reasons: string[] = [];
    if (matchingErrors.length > 0) {
      reasons.push(
        `${matchingErrors.length} error${matchingErrors.length > 1 ? 's' : ''} obert${matchingErrors.length > 1 ? 's' : ''}`
      );
    }
    if (weakCards.length > 0) {
      reasons.push(
        `${weakCards.length} target${weakCards.length > 1 ? 'es' : 'a'} feble${weakCards.length > 1 ? 's' : ''}`
      );
    }

    recommendations.push({
      subtopic_id: subtopic.subtopic_id,
      rule_id: matchingErrors[0]?.rule_id ?? subtopic.rule_ids[0] ?? subtopic.subtopic_id,
      subject: subtopic.subject,
      title: `${subtopic.code} · ${subtopic.title}`,
      openErrorCount: matchingErrors.length,
      weakCardIds: weakCards,
      repeatExerciseIds: fallbackExercises,
      reason: reasons.join(' · '),
    });
  }

  return recommendations.sort(
    (a, b) =>
      b.openErrorCount * 2 +
      b.weakCardIds.length -
      (a.openErrorCount * 2 + a.weakCardIds.length)
  );
}

export function computeSubtopicStatuses(params: {
  taskStatuses: Record<string, TaskStatusRecord>;
  manualSubtopicStatuses: Record<string, SubtopicMasteryStatus>;
  completedExerciseIds: Record<string, boolean>;
  cardStates: CardState[];
  difficulties: DifficultyRecommendation[];
}): Record<string, SubtopicMasteryStatus> {
  const {
    taskStatuses,
    manualSubtopicStatuses,
    completedExerciseIds,
    cardStates,
    difficulties,
  } = params;

  const cardById = new Map<string, CardState>();
  for (const c of cardStates) {
    cardById.set(c.card_id, c);
  }

  const diffBySubtopic = new Map<string, DifficultyRecommendation>();
  for (const d of difficulties) {
    diffBySubtopic.set(d.subtopic_id, d);
  }

  const result: Record<string, SubtopicMasteryStatus> = {};
  const items = getAllSubtopicItems();

  for (const { subtopic } of items) {
    const id = subtopic.subtopic_id;
    const manual = manualSubtopicStatuses[id];
    if (manual) {
      result[id] = manual;
      continue;
    }

    const diff = diffBySubtopic.get(id);
    const studyTaskDone = taskStatuses[`task:${id}:study`]?.status === 'completed';
    const practiceTaskDone = taskStatuses[`task:${id}:practice`]?.status === 'completed';

    const totalEx = subtopic.practice_exercises.length;
    const completedEx = subtopic.practice_exercises.filter(
      (ex) => Boolean(completedExerciseIds[ex.exercise_id])
    ).length;

    const reviewedCards = subtopic.flashcard_ids.filter((cid) => {
      const st = cardById.get(cid);
      return st && st.review_count > 0;
    }).length;

    const hasAnyActivity =
      studyTaskDone || practiceTaskDone || completedEx > 0 || reviewedCards > 0;

    if (diff && (diff.openErrorCount > 0 || (hasAnyActivity && diff.weakCardIds.length > 0))) {
      result[id] = 'needs_review';
      continue;
    }

    // Mai es marca "mastered" només per llegir teoria: cal haver completat exercicis i no tenir errors ni targetes febles.
    const exercisesSatisfied =
      totalEx > 0 ? completedEx >= totalEx : practiceTaskDone || studyTaskDone;
    const cardsSatisfied =
      subtopic.flashcard_ids.length === 0 || reviewedCards >= 1 || practiceTaskDone;

    if (
      exercisesSatisfied &&
      cardsSatisfied &&
      (totalEx > 0 || subtopic.flashcard_ids.length > 0) &&
      !diff
    ) {
      result[id] = 'mastered';
      continue;
    }

    if (completedEx > 0 || (totalEx === 0 && studyTaskDone)) {
      result[id] = 'studied';
      continue;
    }

    if (hasAnyActivity) {
      result[id] = 'in_progress';
      continue;
    }

    result[id] = 'not_started';
  }

  return result;
}
