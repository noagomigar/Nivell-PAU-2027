import { BIOLOGY_SYLLABUS_BLOCKS } from '../../data/syllabus/biologySyllabus';
import { CHEMISTRY_SYLLABUS_BLOCKS } from '../../data/syllabus/chemistrySyllabus';
import { SyllabusBlock, SyllabusSubtopic, SyllabusTopic } from '../../types';
import { PhaseId, PlannerPhase, StudyTask } from '../../types/planner';

export interface SubtopicIndexItem {
  block: SyllabusBlock;
  topic: SyllabusTopic;
  subtopic: SyllabusSubtopic;
}

export const PLANNER_PHASES: PlannerPhase[] = [
  {
    id: 'phase-1',
    order: 1,
    title: 'Fase 1 · Fonaments i prerequisits',
    subtitle: 'Construcció de coneixements fonamentals',
    startDate: '2026-12-08',
    targetEndDate: '2027-01-18',
    description:
      'Diagnòstic inicial, prerequisits de 1r de Batxillerat, formulació bàsica, càlculs químics i seguretat al laboratori.',
  },
  {
    id: 'phase-2',
    order: 2,
    title: 'Fase 2 · Temari oficial PAU 2027',
    subtitle: 'Desenvolupament progressiu per blocs',
    startDate: '2027-01-19',
    targetEndDate: '2027-03-31',
    description:
      'Estudi complet i seqüenciat dels blocs oficials de Biologia i Química respectant estrictament les dependències.',
  },
  {
    id: 'phase-3',
    order: 3,
    title: 'Fase 3 · Consolidació i repassos acumulatius',
    subtitle: 'Integració transversal i punts febles',
    startDate: '2027-04-01',
    targetEndDate: '2027-04-28',
    description:
      'Repassos acumulatius multi-bloc, reforç dels temes amb errors oberts i proves d’avaluació acumulativa.',
  },
  {
    id: 'phase-4',
    order: 4,
    title: 'Fase 4 · Exàmens PAU de referència',
    subtitle: 'Aplicació amb models oficials (≥ 60% del temari)',
    startDate: '2027-04-29',
    targetEndDate: '2027-05-21',
    description:
      'Resolució guiada de models i exàmens reals de referència (SRC-BIO-05, SRC-BIO-06 i SRC-QUI-05) un cop consolidat el temari.',
  },
  {
    id: 'phase-5',
    order: 5,
    title: 'Fase 5 · Simulacres i repàs final',
    subtitle: 'Preparació final per a juny 2027',
    startDate: '2027-05-22',
    targetEndDate: '2027-06-08',
    description:
      'Simulacres cronometrats estil PAU, anàlisi d’errors recurrents i repàs final d’alta rendibilitat.',
  },
];

export function getAllSyllabusBlocks(): SyllabusBlock[] {
  return [...CHEMISTRY_SYLLABUS_BLOCKS, ...BIOLOGY_SYLLABUS_BLOCKS];
}

export function getAllSubtopicItems(): SubtopicIndexItem[] {
  const items: SubtopicIndexItem[] = [];
  for (const block of getAllSyllabusBlocks()) {
    for (const topic of block.topics) {
      for (const subtopic of topic.subtopics) {
        items.push({ block, topic, subtopic });
      }
    }
  }
  return items;
}

export function isSchedulableSubtopic(subtopic: SyllabusSubtopic): boolean {
  return !subtopic.is_excluded && subtopic.verification_status !== 'PENDING_VERIFICATION';
}

/**
 * Ordenació topològica que garanteix que cap subtema s'assigni abans dels seus prerequisits.
 */
export function topologicalOrderSubtopics(items: SubtopicIndexItem[]): SubtopicIndexItem[] {
  const byId = new Map<string, SubtopicIndexItem>();
  for (const item of items) {
    byId.set(item.subtopic.subtopic_id, item);
  }

  const visited = new Set<string>();
  const visiting = new Set<string>();
  const ordered: SubtopicIndexItem[] = [];

  // Prioritza primer els continguts de suport/fonament i alterna Biologia i Química dins de cada grup
  const supportItems = items.filter(
    (it) => it.subtopic.is_support_content || it.block.section_kind === 'complementary'
  );
  const officialItems = items.filter(
    (it) => !it.subtopic.is_support_content && it.block.section_kind !== 'complementary'
  );

  const interleaveBySubject = (list: SubtopicIndexItem[]): SubtopicIndexItem[] => {
    const bio = list.filter((x) => x.subtopic.subject === 'BIOLOGIA');
    const qui = list.filter((x) => x.subtopic.subject === 'QUIMICA');
    const out: SubtopicIndexItem[] = [];
    const maxLen = Math.max(bio.length, qui.length);
    for (let i = 0; i < maxLen; i++) {
      if (i < qui.length) out.push(qui[i]);
      if (i < bio.length) out.push(bio[i]);
    }
    return out;
  };

  const visit = (item: SubtopicIndexItem) => {
    const id = item.subtopic.subtopic_id;
    if (visited.has(id) || visiting.has(id)) return;
    visiting.add(id);

    for (const prereqId of item.subtopic.prerequisites) {
      const prereq = byId.get(prereqId);
      if (prereq && !visited.has(prereqId)) {
        visit(prereq);
      }
    }

    visiting.delete(id);
    visited.add(id);
    ordered.push(item);
  };

  for (const item of [...interleaveBySubject(supportItems), ...interleaveBySubject(officialItems)]) {
    visit(item);
  }

  return ordered;
}

function createSubtopicTasks(
  item: SubtopicIndexItem,
  phaseId: PhaseId
): Omit<StudyTask, 'scheduledDate' | 'status'>[] {
  const { block, topic, subtopic } = item;
  const theoryTitles = subtopic.theory_sections.map((s) => s.title);
  const exerciseIds = subtopic.practice_exercises.map((e) => e.exercise_id);
  const flashcardIds = subtopic.flashcard_ids;
  const objective =
    subtopic.learning_objectives[0] ??
    subtopic.theory_summary ??
    `Assolir els conceptes clau de ${subtopic.title}`;

  // Si té prou exercicis i teoria, dividim en sessió d'estudi (45 min) + sessió de pràctica/targetes (30 min)
  // per aprofitar tant dies de 60-120 min (dl/dc/dj) com dies de 30 min (dt/dv).
  if (exerciseIds.length >= 2 && theoryTitles.length >= 2) {
    const firstExercises = exerciseIds.slice(0, Math.ceil(exerciseIds.length / 2));
    const restExercises = exerciseIds.slice(Math.ceil(exerciseIds.length / 2));
    const splitTheory = theoryTitles.slice(0, 3);

    return [
      {
        id: `task:${subtopic.subtopic_id}:study`,
        subject: subtopic.subject,
        block_id: block.block_id,
        topic_id: topic.topic_id,
        subtopic_id: subtopic.subtopic_id,
        phaseId,
        kind: 'study',
        title: `${subtopic.code} · ${subtopic.title} (Teoria i primers exercicis)`,
        concreteInstruction: `Llegeix les seccions "${splitTheory.join('", "')}" i resol els exercicis ${firstExercises.join(', ')}.`,
        theorySectionTitles: theoryTitles,
        exerciseIds: firstExercises,
        flashcardIds: flashcardIds.slice(0, 3),
        learningObjective: objective,
        estimatedMinutes: 45,
        verificationStatus: subtopic.verification_status,
        prerequisiteSubtopics: subtopic.prerequisites,
      },
      {
        id: `task:${subtopic.subtopic_id}:practice`,
        subject: subtopic.subject,
        block_id: block.block_id,
        topic_id: topic.topic_id,
        subtopic_id: subtopic.subtopic_id,
        phaseId,
        kind: 'study',
        title: `${subtopic.code} · ${subtopic.title} (Pràctica PAU i targetes)`,
        concreteInstruction: `Resol els exercicis ${restExercises.join(', ')}${flashcardIds.length > 0 ? ` i repassa ${flashcardIds.length} targetes atòmiques` : ''}.`,
        theorySectionTitles: [],
        exerciseIds: restExercises,
        flashcardIds,
        learningObjective: `Consolidar ${subtopic.title} amb pràctica autònoma estil PAU.`,
        estimatedMinutes: 30,
        verificationStatus: subtopic.verification_status,
        prerequisiteSubtopics: [subtopic.subtopic_id, ...subtopic.prerequisites],
      },
    ];
  }

  return [
    {
      id: `task:${subtopic.subtopic_id}:study`,
      subject: subtopic.subject,
      block_id: block.block_id,
      topic_id: topic.topic_id,
      subtopic_id: subtopic.subtopic_id,
      phaseId,
      kind: 'study',
      title: `${subtopic.code} · ${subtopic.title}`,
      concreteInstruction: `Estudia "${theoryTitles.slice(0, 2).join('", "') || subtopic.title}"${exerciseIds.length > 0 ? `, fes ${exerciseIds.join(', ')}` : ''}${flashcardIds.length > 0 ? ` i repassa ${flashcardIds.length} targetes` : ''}.`,
      theorySectionTitles: theoryTitles,
      exerciseIds,
      flashcardIds,
      learningObjective: objective,
      estimatedMinutes: exerciseIds.length > 0 ? 45 : 30,
      verificationStatus: subtopic.verification_status,
      prerequisiteSubtopics: subtopic.prerequisites,
    },
  ];
}

/**
 * Construeix la seqüència ordenada de tasques base de l'itinerari complet fins a juny 2027.
 */
export function buildBaseItineraryTasks(): Omit<StudyTask, 'scheduledDate' | 'status'>[] {
  const allItems = getAllSubtopicItems().filter((it) => isSchedulableSubtopic(it.subtopic));
  const orderedSubtopics = topologicalOrderSubtopics(allItems);

  const tasks: Omit<StudyTask, 'scheduledDate' | 'status'>[] = [];

  // 1. Diagnòstic inicial (Phase 1)
  tasks.push({
    id: 'milestone:diagnostic-inicial',
    subject: 'QUIMICA',
    block_id: 'QUI-PREREQ',
    topic_id: 'QUI-PREREQ-T1',
    phaseId: 'phase-1',
    kind: 'diagnostic',
    title: 'Avaluació diagnòstica inicial (Química i Biologia)',
    concreteInstruction:
      'Completa una sessió breu a Estudi ràpid (10 targetes mixtes) i revisa el mapa de prerequisits per calibrar el punt de partida.',
    theorySectionTitles: [],
    exerciseIds: [],
    flashcardIds: [],
    learningObjective: 'Detectar llacunes de 1r de Batxillerat abans d’entrar al temari oficial.',
    estimatedMinutes: 30,
    verificationStatus: 'CONFIRMED_2027',
    isMilestone: true,
    prerequisiteSubtopics: [],
  });

  // 2. Tasques d'estudi respectant l'ordre topològic (Phase 1 per suport, Phase 2 per temari oficial)
  const completedInBlockCount = new Map<string, number>();
  const totalInBlock = new Map<string, number>();
  for (const item of orderedSubtopics) {
    totalInBlock.set(item.block.block_id, (totalInBlock.get(item.block.block_id) ?? 0) + 1);
  }

  for (const item of orderedSubtopics) {
    const isSupport =
      Boolean(item.subtopic.is_support_content) || item.block.section_kind === 'complementary';
    const phaseId: PhaseId = isSupport ? 'phase-1' : 'phase-2';
    tasks.push(...createSubtopicTasks(item, phaseId));

    const prevCount = completedInBlockCount.get(item.block.block_id) ?? 0;
    const nextCount = prevCount + 1;
    completedInBlockCount.set(item.block.block_id, nextCount);

    // En completar un bloc oficial, inserim una fita d'avaluació de bloc
    if (!isSupport && nextCount === totalInBlock.get(item.block.block_id)) {
      tasks.push({
        id: `milestone:block-eval:${item.block.block_id}`,
        subject: item.block.subject,
        block_id: item.block.block_id,
        topic_id: item.topic.topic_id,
        phaseId: 'phase-2',
        kind: 'block_eval',
        title: `Avaluació de bloc · ${item.block.code} ${item.block.title}`,
        concreteInstruction: `Resol 2 exercicis representatius del bloc ${item.block.code} sense consultar les solucions i repassa les targetes pendents del bloc.`,
        theorySectionTitles: [],
        exerciseIds: item.topic.subtopics.flatMap((s) => s.practice_exercises.slice(0, 1).map((e) => e.exercise_id)).slice(0, 3),
        flashcardIds: item.topic.subtopics.flatMap((s) => s.flashcard_ids.slice(0, 2)).slice(0, 6),
        learningObjective: `Comprovar el domini del bloc ${item.block.code} abans de consolidar.`,
        estimatedMinutes: 30,
        verificationStatus: item.block.verification_status,
        isMilestone: true,
        prerequisiteSubtopics: [item.subtopic.subtopic_id],
      });
    }
  }

  // 3. Fase 3: Consolidació i proves acumulatives
  tasks.push(
    {
      id: 'milestone:cumulative-qui',
      subject: 'QUIMICA',
      block_id: 'QUI-1',
      topic_id: 'QUI-1.1',
      phaseId: 'phase-3',
      kind: 'cumulative_eval',
      title: 'Prova acumulativa · Química global (Blocs 1, 2 i 3)',
      concreteInstruction:
        'Combina 1 exercici d’estructura/enllaç, 1 d’equilibri/àcid-base o redox i 1 d’orgànica en una sola sessió.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Integrar càlculs, raonament i formulació de tots tres apartats de Química.',
      estimatedMinutes: 60,
      verificationStatus: 'CONFIRMED_2027',
      isMilestone: true,
      prerequisiteSubtopics: [],
    },
    {
      id: 'milestone:cumulative-bio',
      subject: 'BIOLOGIA',
      block_id: 'BIO-1',
      topic_id: 'BIO-1.1',
      phaseId: 'phase-3',
      kind: 'cumulative_eval',
      title: 'Prova acumulativa · Biologia global (Blocs 1 a 7)',
      concreteInstruction:
        'Repassa processos transversals (metabolisme, genètica molecular, evolució i immunologia) combinant exercicis d’interpretació experimental.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Connectar els 7 blocs de Biologia sense errades conceptuals.',
      estimatedMinutes: 60,
      verificationStatus: 'REFERENCE_2025',
      officialSourceNote:
        'Estructura de referència basada en les orientacions 2025/2026 (SRC-BIO-01..06); pendent de confirmació definitiva 2027 si escau.',
      isMilestone: true,
      prerequisiteSubtopics: [],
    }
  );

  // 4. Fase 4: Exàmens reals PAU de referència disponibles al projecte (només >= 60% del temari)
  tasks.push(
    {
      id: 'milestone:official-exam:SRC-QUI-05',
      subject: 'QUIMICA',
      block_id: 'QUI-2',
      topic_id: 'QUI-2.3',
      phaseId: 'phase-4',
      kind: 'official_exam',
      title: 'Examen PAU de referència · Química (SRC-QUI-05)',
      concreteInstruction:
        'Realitza el model/examen oficial de referència SRC-QUI-05 en condicions d’examen (90 min, calculadora permesa) i compara amb la pauta.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Practicar format real PAU de Química i gestió del temps.',
      estimatedMinutes: 90,
      verificationStatus: 'CONFIRMED_2027',
      officialSourceNote: 'Font oficial registrada al projecte: SRC-QUI-05.',
      isMilestone: true,
      prerequisiteSubtopics: [],
    },
    {
      id: 'milestone:official-exam:SRC-BIO-05',
      subject: 'BIOLOGIA',
      block_id: 'BIO-3',
      topic_id: 'BIO-3.1',
      phaseId: 'phase-4',
      kind: 'official_exam',
      title: 'Examen PAU de referència · Biologia (SRC-BIO-05)',
      concreteInstruction:
        'Resol les qüestions del model/examen de referència SRC-BIO-05 i verifica la precisió del vocabulari científic en català.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Practicar preguntes contextualitzades i experimentals de Biologia.',
      estimatedMinutes: 90,
      verificationStatus: 'REFERENCE_2025',
      officialSourceNote: 'Font oficial registrada al projecte: SRC-BIO-05 (referència 2025).',
      isMilestone: true,
      prerequisiteSubtopics: [],
    },
    {
      id: 'milestone:official-exam:SRC-BIO-06',
      subject: 'BIOLOGIA',
      block_id: 'BIO-4',
      topic_id: 'BIO-4.1',
      phaseId: 'phase-4',
      kind: 'official_exam',
      title: 'Segon examen PAU de referència · Biologia (SRC-BIO-06)',
      concreteInstruction:
        'Completa les preguntes de SRC-BIO-06 cronometrant-te i registra qualsevol dubte al registre d’errors.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Consolidar l’anàlisi de gràfics, genètica i biotecnologia estil PAU.',
      estimatedMinutes: 90,
      verificationStatus: 'REFERENCE_2025',
      officialSourceNote: 'Font oficial registrada al projecte: SRC-BIO-06 (referència 2025).',
      isMilestone: true,
      prerequisiteSubtopics: [],
    }
  );

  // 5. Fase 5: Simulacres cronometrats, anàlisi d'errors i repàs final
  tasks.push(
    {
      id: 'milestone:timed-mock-qui',
      subject: 'QUIMICA',
      block_id: 'QUI-2',
      topic_id: 'QUI-2.4',
      phaseId: 'phase-5',
      kind: 'timed_mock',
      title: 'Simulacre cronometrat final · Química PAU (90 min)',
      concreteInstruction:
        'Simulacre complet de 90 minuts seleccionant 1 problema de cada bloc oficial i repassant totes les unitats i xifres significatives.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Validar velocitat de càlcul i precisió sota pressió de temps.',
      estimatedMinutes: 90,
      verificationStatus: 'CONFIRMED_2027',
      isMilestone: true,
      prerequisiteSubtopics: [],
    },
    {
      id: 'milestone:timed-mock-bio',
      subject: 'BIOLOGIA',
      block_id: 'BIO-1',
      topic_id: 'BIO-1.1',
      phaseId: 'phase-5',
      kind: 'timed_mock',
      title: 'Simulacre cronometrat final · Biologia PAU (90 min)',
      concreteInstruction:
        'Simulacre complet de 90 minuts prioritzant justificacions experimentals, rutes metabòliques i problemes de genètica.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Validar claredat expositiva i rigor biològic en temps real.',
      estimatedMinutes: 90,
      verificationStatus: 'REFERENCE_2025',
      isMilestone: true,
      prerequisiteSubtopics: [],
    },
    {
      id: 'milestone:error-analysis-final',
      subject: 'QUIMICA',
      block_id: 'QUI-1',
      topic_id: 'QUI-1.1',
      phaseId: 'phase-5',
      kind: 'error_analysis',
      title: 'Anàlisi final d’errors i repàs d’alta rendibilitat',
      concreteInstruction:
        'Revisa tots els errors pendents a Progrés, repassa les targetes amb dificultat i tanca els últims detalls abans de la PAU.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Arribar a l’examen sense errors recurrents oberts.',
      estimatedMinutes: 60,
      verificationStatus: 'CONFIRMED_2027',
      isMilestone: true,
      prerequisiteSubtopics: [],
    }
  );

  return tasks;
}
