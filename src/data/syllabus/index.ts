import { SyllabusBlock, SyllabusSubtopic, SyllabusTopic, SubjectId, Flashcard } from '../../types';
import { CHEMISTRY_SYLLABUS_BLOCKS } from './chemistrySyllabus';
import { BIOLOGY_SYLLABUS_BLOCKS } from './biologySyllabus';
import { SYLLABUS_FLASHCARDS } from './flashcards';

export { SYLLABUS_FLASHCARDS };

export const SYLLABUS_BLOCKS: SyllabusBlock[] = [
  ...CHEMISTRY_SYLLABUS_BLOCKS,
  ...BIOLOGY_SYLLABUS_BLOCKS,
];

export function getFlashcardsForSubtopic(subtopicId: string): Flashcard[] {
  return SYLLABUS_FLASHCARDS.filter((card) => card.subtopic_id === subtopicId);
}

export function getSyllabusBlocksBySubject(subject: SubjectId): SyllabusBlock[] {
  return SYLLABUS_BLOCKS.filter((block) => block.subject === subject);
}

export function getAllTopics(subject?: SubjectId): SyllabusTopic[] {
  const blocks = subject ? getSyllabusBlocksBySubject(subject) : SYLLABUS_BLOCKS;
  return blocks.flatMap((block) => block.topics);
}

export function getAllSubtopics(subject?: SubjectId): SyllabusSubtopic[] {
  return getAllTopics(subject).flatMap((topic) => topic.subtopics);
}

export function getSubtopicById(subtopicId: string): SyllabusSubtopic | undefined {
  return getAllSubtopics().find((sub) => sub.subtopic_id === subtopicId);
}

export function getSyllabusStats(subject: SubjectId): {
  blocks: number;
  topics: number;
  subtopics: number;
  confirmed: number;
  reference2025: number;
  pending: number;
  excluded: number;
  supportOnly: number;
} {
  const blocks = getSyllabusBlocksBySubject(subject);
  const topics = blocks.flatMap((b) => b.topics);
  const subtopics = topics.flatMap((t) => t.subtopics);

  return {
    blocks: blocks.length,
    topics: topics.length,
    subtopics: subtopics.length,
    confirmed: subtopics.filter((s) => s.verification_status === 'CONFIRMED_2027').length,
    reference2025: subtopics.filter((s) => s.verification_status === 'REFERENCE_2025').length,
    pending: subtopics.filter((s) => s.verification_status === 'PENDING_VERIFICATION').length,
    excluded: subtopics.filter((s) => s.verification_status === 'EXCLUDED_2027').length,
    supportOnly: subtopics.filter((s) => s.verification_status === 'SUPPORT_ONLY').length,
  };
}
