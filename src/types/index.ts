export type ScreenId = 'inici' | 'planificador' | 'temari' | 'estudi-rapid' | 'targetes' | 'progres';

export type SubjectId = 'QUIMICA' | 'BIOLOGIA' | 'MATEMATIQUES';

export type VerificationStatus =
  | 'CONFIRMED_2027'
  | 'OFFICIAL_CURRENT'
  | 'REFERENCE_2025'
  | 'SUPPORT_ONLY'
  | 'EXCLUDED_2027'
  | 'NEEDS_REVIEW'
  | 'PENDING_VERIFICATION';

export type ScopeCondition = 'none' | 'task_dependent' | 'depth_unspecified' | 'partial';

export interface ScopeRule {
  rule_id: string;
  node_id: string;
  block_id: string;
  title: string;
  description: string;
  verification_status: VerificationStatus;
  scope_condition: ScopeCondition;
  assessment_modes: string[];
  source_ref: string;
  difficulty_cap?: 'basic' | 'intermediate';
  nuance_note?: string;
}

export interface CurricularBlock {
  block_id: string;
  subject: SubjectId;
  order: number;
  code: string;
  title: string;
  description: string;
  rules: ScopeRule[];
}

// ─── Estructura jeràrquica del Temari: Matèria -> Bloc -> Tema -> Subtema ───

export interface SourceLocator {
  source_id: string;
  title: string;
  locator: string;
  url?: string;
}

export interface SubtopicTheorySection {
  title: string;
  body: string;
}

export interface SubtopicVisualResource {
  resource_id: string;
  title: string;
  kind: 'schema' | 'table' | 'diagram' | 'pictogram_table' | 'lab_protocol';
  description: string;
  didactic_purpose?: string;
  alt_text?: string;
  table_headers?: string[];
  table_rows?: string[][];
  summary_points?: string[];
  source_ref?: string;
}

export interface SubtopicExercise {
  exercise_id: string;
  title: string;
  statement: string;
  /** Tots els exercicis creats s'identifiquen com a pràctica original estil PAU. */
  is_original_pau_style: true;
  difficulty: 'basic' | 'intermediate';
  learning_objective?: string;
  rule_id?: string;
  assessment_mode?: string;
  correct_answer?: string;
  step_by_step_solution: string[];
  rubric?: string[];
}

export interface SyllabusSubtopic {
  subtopic_id: string;
  topic_id: string;
  block_id: string;
  subject: SubjectId;
  code: string;
  title: string;
  verification_status: VerificationStatus;
  scope_condition?: ScopeCondition;
  /** Distingeix continguts de suport / prerequisits (p. ex. 1r de Batxillerat) del temari avaluable de 2n. */
  is_support_content?: boolean;
  /** Marca apartats oficialment NO AVALUABLES (mai presentats com a estudi avaluable). */
  is_excluded?: boolean;
  exclusion_note?: string;
  rule_ids: string[];
  official_references: SourceLocator[];
  learning_objectives: string[];
  key_concepts: string[];
  theory_summary: string;
  theory_sections: SubtopicTheorySection[];
  visual_resources: SubtopicVisualResource[];
  practice_exercises: SubtopicExercise[];
  flashcard_ids: string[];
  prerequisites: string[];
  related_subtopics: string[];
  /** 'complete' si ja té teoria extensa i exercicis desenvolupats; 'structured' si té l'estructura documental llesta per ampliar. */
  content_status: 'complete' | 'structured';
}

export interface SyllabusTopic {
  topic_id: string;
  block_id: string;
  subject: SubjectId;
  code: string;
  title: string;
  description: string;
  verification_status: VerificationStatus;
  subtopics: SyllabusSubtopic[];
}

export interface SyllabusBlock {
  block_id: string;
  subject: SubjectId;
  order: number;
  code: string;
  title: string;
  description: string;
  verification_status: VerificationStatus;
  /** Distingeix els apartats oficials de la Generalitat dels mòduls complementaris (p. ex. formulació, suport 1r, pràctiques i CLP). */
  section_kind?: 'official_part' | 'complementary';
  topics: SyllabusTopic[];
}

// ─── Targetes, errors i microestudi ───────────────────────────────────────────

export interface Flashcard {
  card_id: string;
  rule_ids: string[];
  subject: SubjectId;
  topic: string;
  front: string;
  back: string;
  details?: string;
  level: 'facil' | 'be' | 'dificil' | 'oblidada' | 'nova';
  /** Identifica les targetes de demostració inicials (catàleg DEMO). */
  isDemo?: boolean;
  subtopic_id?: string;
}

export type ErrorType =
  | 'concepte'
  | 'calcul'
  | 'unitats'
  | 'formulacio'
  | 'terminologia'
  | 'lectura_dades';

export interface ErrorLogEntry {
  id: string;
  rule_id: string;
  subject: SubjectId;
  error_type: ErrorType;
  title: string;
  note: string;
  timestamp: string;
  resolved: boolean;
}

export interface MicroSessionOption {
  durationMinutes: 3 | 5 | 10 | 15;
  title: string;
  subtitle: string;
  composition: string[];
  recommendedWhen: string;
  estimatedItems: string;
}
