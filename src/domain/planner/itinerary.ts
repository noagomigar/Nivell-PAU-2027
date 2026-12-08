import { BIOLOGY_SYLLABUS_BLOCKS } from '../../data/syllabus/biologySyllabus';
import { CHEMISTRY_SYLLABUS_BLOCKS } from '../../data/syllabus/chemistrySyllabus';
import { SyllabusBlock, SyllabusSubtopic, SyllabusTopic } from '../../types';
import { PhaseId, PlannerPhase, StudyTask } from '../../types/planner';

export interface SubtopicIndexItem {
  block: SyllabusBlock;
  topic: SyllabusTopic;
  subtopic: SyllabusSubtopic;
}

export const CONTENT_DEADLINE = '2027-05-31';
export const FINAL_REVIEW_START = '2027-06-01';
export const FINAL_REVIEW_END = '2027-06-08';

export const PLANNER_PHASES: PlannerPhase[] = [
  {
    id: 'phase-1',
    order: 1,
    title: 'Fase 1 · Fonaments i prerequisits',
    subtitle: 'Construcció de coneixements fonamentals (Química i Biologia)',
    startDate: '2026-12-08',
    targetEndDate: '2027-01-18',
    description:
      'Diagnòstic inicial amb exercicis de Química i Biologia, prerequisits de 1r de Batxillerat (amb pes addicional en Química) i primers fonaments moleculars de Biologia.',
  },
  {
    id: 'phase-2',
    order: 2,
    title: 'Fase 2 · Temari oficial PAU 2027',
    subtitle: 'Desenvolupament progressiu intercalat per blocs',
    startDate: '2027-01-19',
    targetEndDate: '2027-03-31',
    description:
      'Estudi seqüenciat dels blocs oficials de Biologia i Química intercalats, respectant estrictament les dependències i amb avaluacions de bloc.',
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
    targetEndDate: '2027-05-18',
    description:
      'Resolució guiada dels exàmens de referència registrats (SRC-QUI-05, SRC-BIO-05 i SRC-BIO-06) un cop consolidat el temari.',
  },
  {
    id: 'phase-5',
    order: 5,
    title: 'Fase 5 · Simulacres (fins 31/05) i repàs lleuger (01–08/06)',
    subtitle: 'Tancament de simulacres el 31 de maig i preparació final suau',
    startDate: '2027-05-19',
    targetEndDate: '2027-05-31',
    description:
      'Tots els simulacres importants i l’anàlisi d’errors acaben com a màxim el 31/05/2027. De l’1 al 8 de juny es reserven només repassos lleugers abans de l’examen del 09/06.',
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

function isPhase1FoundationItem(item: SubtopicIndexItem): boolean {
  if (item.subtopic.subtopic_id.startsWith('QUI-PRAC-2')) {
    return false;
  }
  return (
    Boolean(item.subtopic.is_support_content) ||
    item.block.section_kind === 'complementary' ||
    item.block.block_id === 'BIO-B1'
  );
}

/**
 * Ordenació topològica que garanteix que cap subtema s'assigni abans dels seus prerequisits,
 * intercalant Biologia i Química des del principi (2:1 en prerequisits de Fase 1 i 1:1 a Fase 2).
 */
export function topologicalOrderSubtopics(items: SubtopicIndexItem[]): SubtopicIndexItem[] {
  const byId = new Map<string, SubtopicIndexItem>();
  for (const item of items) {
    byId.set(item.subtopic.subtopic_id, item);
  }

  const visited = new Set<string>();
  const visiting = new Set<string>();
  const ordered: SubtopicIndexItem[] = [];

  const phase1Items = items.filter((it) => isPhase1FoundationItem(it));
  const phase2Items = items.filter((it) => !isPhase1FoundationItem(it));

  const interleaveWeighted = (
    list: SubtopicIndexItem[],
    quiPerBio: number
  ): SubtopicIndexItem[] => {
    const qui = list.filter((x) => x.subtopic.subject === 'QUIMICA');
    const bio = list.filter((x) => x.subtopic.subject === 'BIOLOGIA');
    const out: SubtopicIndexItem[] = [];
    let qi = 0;
    let bi = 0;
    while (qi < qui.length || bi < bio.length) {
      for (let k = 0; k < quiPerBio && qi < qui.length; k++) {
        out.push(qui[qi++]);
      }
      if (bi < bio.length) {
        out.push(bio[bi++]);
      }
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

  // Fase 1: 2 de Química per cada 1 de Biologia (pes extra en prerequisits de Química però Biologia des de la setmana 1)
  // Fase 2: 1 de Química per cada 1 de Biologia
  const candidates = [
    ...interleaveWeighted(phase1Items, 2),
    ...interleaveWeighted(phase2Items, 1),
  ];

  for (const item of candidates) {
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

  // Exercicis representatius reals d'ambdues assignatures per al diagnòstic inicial
  const quiDiagEx = allItems
    .filter((it) => it.subtopic.subject === 'QUIMICA' && it.subtopic.practice_exercises.length > 0)
    .slice(0, 2)
    .map((it) => it.subtopic.practice_exercises[0].exercise_id);
  const bioDiagEx = allItems
    .filter((it) => it.subtopic.subject === 'BIOLOGIA' && it.subtopic.practice_exercises.length > 0)
    .slice(0, 2)
    .map((it) => it.subtopic.practice_exercises[0].exercise_id);
  const diagExercises = [...quiDiagEx, ...bioDiagEx];

  // 1. Diagnòstic inicial breu però representatiu d'ambdues assignatures (mai només 10 targetes)
  tasks.push({
    id: 'milestone:diagnostic-inicial',
    subject: 'QUIMICA',
    block_id: 'QUI-PREREQ',
    topic_id: 'QUI-PREREQ-T1',
    phaseId: 'phase-1',
    kind: 'diagnostic',
    title: 'Avaluació diagnòstica inicial (Química i Biologia)',
    concreteInstruction: `Resol els exercicis representatius de Química (${quiDiagEx.join(', ')}) i Biologia (${bioDiagEx.join(', ')}) en paper i complementa amb una primera presa de contacte a Estudi ràpid. Nota: 10 targetes no basten per mesurar el domini dels prerequisits; cal comprovar-ho amb aquests exercicis.`,
    theorySectionTitles: [],
    exerciseIds: diagExercises,
    flashcardIds: [],
    learningObjective:
      'Calibrar el punt de partida real en Química i Biologia mitjançant exercicis representatius d’ambdues matèries.',
    estimatedMinutes: 30,
    verificationStatus: 'SUPPORT_ONLY',
    officialSourceNote:
      'Diagnòstic transversal: Química segons orientacions 2027 (SRC-QUI-01) i Biologia segons referència 2025 (SRC-BIO-01..06).',
    isMilestone: true,
    prerequisiteSubtopics: [],
  });

  // 2. Tasques d'estudi respectant l'ordre topològic (Fase 1 i Fase 2)
  const completedInBlockCount = new Map<string, number>();
  const totalInBlock = new Map<string, number>();
  for (const item of orderedSubtopics) {
    totalInBlock.set(item.block.block_id, (totalInBlock.get(item.block.block_id) ?? 0) + 1);
  }

  for (const item of orderedSubtopics) {
    const isPhase1 = isPhase1FoundationItem(item);
    const phaseId: PhaseId = isPhase1 ? 'phase-1' : 'phase-2';
    tasks.push(...createSubtopicTasks(item, phaseId));

    const prevCount = completedInBlockCount.get(item.block.block_id) ?? 0;
    const nextCount = prevCount + 1;
    completedInBlockCount.set(item.block.block_id, nextCount);

    // En completar un bloc oficial (no complementari), inserim una fita d'avaluació de bloc
    if (item.block.section_kind !== 'complementary' && nextCount === totalInBlock.get(item.block.block_id)) {
      tasks.push({
        id: `milestone:block-eval:${item.block.block_id}`,
        subject: item.block.subject,
        block_id: item.block.block_id,
        topic_id: item.topic.topic_id,
        phaseId,
        kind: 'block_eval',
        title: `Avaluació de bloc · ${item.block.code} ${item.block.title}`,
        concreteInstruction: `Resol 2 exercicis representatius del bloc ${item.block.code} sense consultar les solucions i repassa les targetes pendents del bloc.`,
        theorySectionTitles: [],
        exerciseIds: item.topic.subtopics.flatMap((s) => s.practice_exercises.slice(0, 1).map((e) => e.exercise_id)).slice(0, 3),
        flashcardIds: item.topic.subtopics.flatMap((s) => s.flashcard_ids.slice(0, 2)).slice(0, 6),
        learningObjective: `Comprovar el domini del bloc ${item.block.code} abans de consolidar.`,
        estimatedMinutes: 30,
        verificationStatus: item.block.verification_status,
        officialSourceNote:
          item.block.verification_status === 'REFERENCE_2025'
            ? 'Contingut basat en referència 2025 (pendent de confirmació definitiva 2027 si escau).'
            : undefined,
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
        'Estructura de referència 2025 (SRC-BIO-01..06); no confirmada específicament com a definitiva 2027.',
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
      officialSourceNote: 'Font registrada al projecte: SRC-BIO-05 (referència 2025, no confirmada específicament per 2027).',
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
      officialSourceNote: 'Font registrada al projecte: SRC-BIO-06 (referència 2025, no confirmada específicament per 2027).',
      isMilestone: true,
      prerequisiteSubtopics: [],
    }
  );

  // 5. Fase 5 (fins 31/05/2027): Simulacres cronometrats i anàlisi d'errors
  tasks.push(
    {
      id: 'milestone:timed-mock-qui',
      subject: 'QUIMICA',
      block_id: 'QUI-2',
      topic_id: 'QUI-2.4',
      phaseId: 'phase-5',
      kind: 'timed_mock',
      title: 'Simulacre cronometrat · Química PAU (90 min)',
      concreteInstruction:
        'Simulacre complet de 90 minuts seleccionant 1 problema de cada bloc oficial i repassant unitats i xifres significatives.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Validar velocitat de càlcul i precisió sota pressió de temps abans del 31/05.',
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
      title: 'Simulacre cronometrat · Biologia PAU (90 min)',
      concreteInstruction:
        'Simulacre complet de 90 minuts prioritzant justificacions experimentals, rutes metabòliques i problemes de genètica.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Validar claredat expositiva i rigor biològic en temps real abans del 31/05.',
      estimatedMinutes: 90,
      verificationStatus: 'REFERENCE_2025',
      officialSourceNote: 'Basat en l’estructura de referència 2025 (SRC-BIO-05/06).',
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
      title: 'Tancament d’errors abans del 31 de maig',
      concreteInstruction:
        'Revisa tots els errors pendents a Progrés i tanca els dubtes oberts de Química i Biologia abans d’entrar a la setmana de repàs lleuger.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Arribar a l’1 de juny sense temari ni errors greus pendents.',
      estimatedMinutes: 60,
      verificationStatus: 'CONFIRMED_2027',
      isMilestone: true,
      prerequisiteSubtopics: [],
    },
    // Setmana 01–08/06/2027: Únicament repasos lleugers i preparació final
    {
      id: 'milestone:light-review-qui',
      subject: 'QUIMICA',
      block_id: 'QUI-1',
      topic_id: 'QUI-1.1',
      phaseId: 'phase-5',
      kind: 'light_review',
      title: 'Repàs lleuger final · Fórmules i nomenclatura de Química',
      concreteInstruction:
        'Sessió suau (sense sobrecarregar): repassa fórmules clau, constants, unitats i targetes ràpides de Química.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Mantenir la memòria fresca i la calma abans de la PAU.',
      estimatedMinutes: 30,
      verificationStatus: 'CONFIRMED_2027',
      isMilestone: true,
      prerequisiteSubtopics: [],
    },
    {
      id: 'milestone:light-review-bio',
      subject: 'BIOLOGIA',
      block_id: 'BIO-1',
      topic_id: 'BIO-1.1',
      phaseId: 'phase-5',
      kind: 'light_review',
      title: 'Repàs lleuger final · Esquemes i processos de Biologia',
      concreteInstruction:
        'Sessió suau: revisa els esquemes visuals clau (metabolisme, genètica, immunologia) i descansa adequadament.',
      theorySectionTitles: [],
      exerciseIds: [],
      flashcardIds: [],
      learningObjective: 'Consolidar la visió global de Biologia sense fatiga prèvia a l’examen.',
      estimatedMinutes: 30,
      verificationStatus: 'REFERENCE_2025',
      officialSourceNote: 'Referència 2025 (SRC-BIO-01..06).',
      isMilestone: true,
      prerequisiteSubtopics: [],
    }
  );

  return tasks;
}
