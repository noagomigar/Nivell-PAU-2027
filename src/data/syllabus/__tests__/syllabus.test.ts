import { describe, it, expect } from 'vitest';
import {
  SYLLABUS_BLOCKS,
  SYLLABUS_FLASHCARDS,
  getSyllabusBlocksBySubject,
  getAllTopics,
  getAllSubtopics,
  getSubtopicById,
  getSyllabusStats,
  getFlashcardsForSubtopic,
} from '../index';
import { INITIAL_FLASHCARDS } from '../../mockData';
import { CURRICULAR_BLOCKS } from '../../curriculum';
import { buildRuleStatusMap } from '../../../domain/srs/eligibility';

describe('Cobertura completa del Temari Oficial PAU 2027 (Fase 4)', () => {
  it('inclou els 7 blocs oficials de Biologia sense cap omissió', () => {
    const bioBlocks = getSyllabusBlocksBySubject('BIOLOGIA');
    expect(bioBlocks.map((b) => b.block_id)).toEqual([
      'BIO-B1',
      'BIO-B2',
      'BIO-B3',
      'BIO-B4',
      'BIO-B5',
      'BIO-B6',
      'BIO-B7',
    ]);
    for (const block of bioBlocks) {
      expect(block.topics.length).toBeGreaterThan(0);
      expect(block.verification_status).toBe('CONFIRMED_2027');
    }
  });

  it('inclou els 3 apartats i els 12 subapartats oficials de Química PAU 2027', () => {
    const quiTopics = getAllTopics('QUIMICA');
    const codes = quiTopics.map((t) => t.code);

    const expected12 = [
      '1.1', '1.2', '1.3', '1.4',
      '2.1', '2.2', '2.3', '2.4', '2.5',
      '3.1', '3.2', '3.3',
    ];
    for (const code of expected12) {
      expect(codes).toContain(code);
    }
  });

  it('inclou formulació inorgànica i orgànica (IUPAC 2021), prerequisits de 1r, pràctiques avaluables i els 9 pictogrames CLP', () => {
    const quiSubtopics = getAllSubtopics('QUIMICA');
    const ids = quiSubtopics.map((s) => s.subtopic_id);

    expect(ids).toContain('QUI-F.1.1'); // Formulació inorgànica
    expect(ids).toContain('QUI-F.2.1'); // Formulació orgànica IUPAC 2021
    expect(ids).toContain('QUI-PRAC-1.1'); // Suport 1r Batx
    expect(ids).toContain('QUI-PRAC-1.2'); // Suport 1r Batx
    expect(ids).toContain('QUI-PRAC-2.1'); // Pràctiques 2.1–2.2
    expect(ids).toContain('QUI-PRAC-2.3'); // Pràctica 2.3
    expect(ids).toContain('QUI-PRAC-2.4'); // Pràctica 2.4
    expect(ids).toContain('QUI-PRAC-2.6'); // Pràctica 2.6
    expect(ids).toContain('QUI-CLP-01'); // Pictogrames CLP

    const clp = getSubtopicById('QUI-CLP-01')!;
    expect(clp.visual_resources[0].summary_points).toHaveLength(9);

    const formOrg = getSubtopicById('QUI-F.2.1')!;
    expect(formOrg.key_concepts.some((k) => k.includes('IUPAC 2021'))).toBe(true);
  });

  it('no incorpora continguts exclosos (EXCLUDED_2027) com a material avaluable ni amb exercicis', () => {
    const allSubs = getAllSubtopics();
    const excluded = allSubs.filter(
      (s) => s.verification_status === 'EXCLUDED_2027' || s.is_excluded
    );
    expect(excluded.length).toBeGreaterThan(0);

    for (const sub of excluded) {
      expect(sub.verification_status).toBe('EXCLUDED_2027');
      expect(sub.is_excluded).toBe(true);
      expect(sub.practice_exercises).toHaveLength(0);
    }
  });

  it('conserva l’estat REFERENCE_2025 per al detall temàtic de les orientacions de Biologia 2025', () => {
    const bioStats = getSyllabusStats('BIOLOGIA');
    expect(bioStats.reference2025).toBeGreaterThan(0);

    // El detall metabòlic i genètic de 2025 no s'ha convertit en CONFIRMED_2027
    const metab = getSubtopicById('BIO-1.2.2');
    expect(metab?.verification_status).toBe('REFERENCE_2025');
  });

  it('distingeix el material de suport de 1r de Batxillerat amb SUPPORT_ONLY i manté Matemàtiques com a suport', () => {
    const quiStats = getSyllabusStats('QUIMICA');
    expect(quiStats.supportOnly).toBe(2);

    const p1 = getSubtopicById('QUI-PRAC-1.1');
    expect(p1?.verification_status).toBe('SUPPORT_ONLY');
    expect(p1?.is_support_content).toBe(true);

    // Matemàtiques no té temari complet a SYLLABUS_BLOCKS
    expect(getSyllabusBlocksBySubject('MATEMATIQUES')).toHaveLength(0);
    expect(CURRICULAR_BLOCKS.some((b) => b.subject === 'MATEMATIQUES')).toBe(true);
  });

  it('manté identificadors estables únics, referències vàlides i connexió íntegra amb CURRICULAR_BLOCKS', () => {
    const allSubs = getAllSubtopics();
    const idSet = new Set(allSubs.map((s) => s.subtopic_id));
    expect(idSet.size).toBe(allSubs.length);

    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    for (const sub of allSubs) {
      for (const preId of sub.prerequisites) {
        expect(idSet.has(preId)).toBe(true);
      }
      for (const relId of sub.related_subtopics) {
        expect(idSet.has(relId)).toBe(true);
      }
      for (const rid of sub.rule_ids) {
        expect(ruleMap.has(rid)).toBe(true);
      }
      expect(sub.official_references.length).toBeGreaterThan(0);
    }

    expect(SYLLABUS_BLOCKS.length).toBe(13); // 6 blocs Química + 7 blocs Biologia
  });

  it('QUI-2.5.2 conserva càlculs estequiomètrics i volumetries redox com a avaluables i separa l’exclusió de la pràctica 2.5 i la limitació d’ió-electró', () => {
    const redox = getSubtopicById('QUI-2.5.2')!;
    expect(redox.verification_status).toBe('CONFIRMED_2027');
    expect(redox.is_excluded).toBeFalsy();
    expect(redox.title.toLowerCase()).toContain('volumetries redox');
    expect(redox.theory_summary.toLowerCase()).toContain('volumetries redox');
    expect(redox.theory_summary.toLowerCase()).toContain('semireaccions');
    expect(redox.rule_ids).toContain('QUI-B3-REDOX');
    expect(redox.rule_ids).toContain('QUI-B3-REDOX-ION-ELECTRON-EXCL');

    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);
    expect(ruleMap.get('QUI-B3-REDOX')).toBe('CONFIRMED_2027');
    expect(ruleMap.get('QUI-B3-REDOX-ION-ELECTRON-EXCL')).toBe('EXCLUDED_2027');
    expect(ruleMap.get('QUI-PRAC-25-27-EXCL')).toBe('EXCLUDED_2027');

    const pracExcl = getSubtopicById('QUI-PRAC-EXCL')!;
    expect(pracExcl.verification_status).toBe('EXCLUDED_2027');
    expect(pracExcl.exclusion_note?.toLowerCase()).toContain('no exclou les volumetries redox');
  });

  it('distingeix els 3 apartats oficials de Química dels mòduls complementaris (Formulació, Pràctiques i Seguretat)', () => {
    const quiBlocks = getSyllabusBlocksBySubject('QUIMICA');
    const official = quiBlocks.filter((b) => b.section_kind === 'official_part');
    const complementary = quiBlocks.filter((b) => b.section_kind === 'complementary');

    expect(official.map((b) => b.block_id)).toEqual(['QUI-B1', 'QUI-B2', 'QUI-B3', 'QUI-B4']);
    expect(complementary.map((b) => b.block_id)).toEqual(['QUI-FORM', 'QUI-PRAC-SEG']);
  });

  it('inclou el niló general com a exemple confirmat de condensació i manté Niló-6 i PHA com a pendents', () => {
    const polim = getSubtopicById('QUI-3.3.1')!;
    expect(polim.verification_status).toBe('CONFIRMED_2027');
    expect(polim.theory_summary.toLowerCase()).toContain('niló');
    expect(polim.key_concepts.some((k) => k.toLowerCase().includes('niló'))).toBe(true);

    const pendingPolim = getSubtopicById('QUI-3.3.P')!;
    expect(pendingPolim.verification_status).toBe('PENDING_VERIFICATION');
  });

  it('manté els continguts pendents sense convertir-los en confirmats i conserva l’advertència no exhaustiva a Biologia 2025', () => {
    const pendingIds = ['QUI-1.2.P', 'QUI-3.3.P', 'BIO-3.3.P', 'BIO-4.1.P', 'BIO-4.2.P', 'BIO-5.1.P', 'BIO-5.2.P'];
    for (const id of pendingIds) {
      expect(getSubtopicById(id)?.verification_status).toBe('PENDING_VERIFICATION');
    }

    const bioB1 = getSyllabusBlocksBySubject('BIOLOGIA')[0];
    expect(bioB1.description.toLowerCase()).toContain('no exhaustiv');
  });

  it('Fase 5A: BIO-T1.1 (BIO-1.1.1 i BIO-1.1.2) té teoria completa, recursos visuals, exercicis estil PAU i targetes reals', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    for (const subId of ['BIO-1.1.1', 'BIO-1.1.2']) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('REFERENCE_2025');
      expect(sub.content_status).toBe('complete');
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(6);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      for (const vis of sub.visual_resources) {
        expect(vis.didactic_purpose).toBeTruthy();
        expect(vis.alt_text).toBeTruthy();
      }
      expect(sub.practice_exercises.length).toBe(5);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        expect(ex.learning_objective).toBeTruthy();
        expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
        expect(ex.correct_answer).toBeTruthy();
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
        expect(ex.rubric && ex.rubric.length).toBeGreaterThanOrEqual(2);
      }
      const linked = getFlashcardsForSubtopic(subId);
      expect(linked.length).toBeGreaterThanOrEqual(6);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
    }

    expect(
      SYLLABUS_FLASHCARDS.filter((c) => c.subtopic_id?.startsWith('BIO-1.1.'))
    ).toHaveLength(13);
    expect(SYLLABUS_FLASHCARDS.every((c) => c.isDemo === false)).toBe(true);
    expect(INITIAL_FLASHCARDS).toHaveLength(6);
    expect(INITIAL_FLASHCARDS.every((c) => c.isDemo === true)).toBe(true);
  });

  // ─── Correccions d'auditoria BIO-T1.1 ────────────────────────────────────

  it('Auditoria P0: CARD-BIO-112-05 no utilitza "altera" al frontal (frontal no ambigú sobre ΔG)', () => {
    const card = SYLLABUS_FLASHCARDS.find((c) => c.card_id === 'CARD-BIO-112-05')!;
    expect(card).toBeDefined();
    // El frontal NO ha de contenir la paraula "altera" com a verb principal que impliqui que l'enzim modifica ΔG
    expect(card.front.toLowerCase()).not.toContain(' altera ');
    // Ha de preguntar explícitament si l'enzim modifica el ΔG o l'equilibri
    expect(card.front.toLowerCase()).toMatch(/modifica|afecta/);
    // El revers ha de confirmar que NO modifica ΔG
    expect(card.back.toUpperCase()).toContain('NO MODIFICA');
  });

  it('Auditoria P1: BIO-1.1.2 §6 defineix Km (constant de Michaelis) i explica quan [S] = Km → v = Vmax/2', () => {
    const sub = getSubtopicById('BIO-1.1.2')!;
    const cinSection = sub.theory_sections.find(
      (s) => s.title.includes('6') || s.body.includes('Km') || s.body.includes('Michaelis')
    );
    expect(cinSection).toBeDefined();
    expect(cinSection!.body).toContain('Km');
    expect(cinSection!.body).toContain('Michaelis');
    // Ha d'explicar que Km = [S] on v = Vmax/2
    expect(cinSection!.body.toLowerCase()).toMatch(/meitat.*v_m|v_m.*meitat/);
    // Ha de mencionar que Km baix ≈ alta afinitat aparent
    expect(cinSection!.body.toLowerCase()).toContain('afinitat');
  });

  it('Auditoria P1: BIO-1.1.2 §6 distingueix inhibicio no competitiva pura de la inhibicio mixta', () => {
    const sub = getSubtopicById('BIO-1.1.2')!;
    const inhibSection = sub.theory_sections.find(
      (s) => s.body.includes('no competitiu') || s.body.includes('inhibici')
    );
    expect(inhibSection).toBeDefined();
    // Ha de mencionar el model pur explícitament
    expect(inhibSection!.body.toLowerCase()).toContain('model pur');
    // Ha de mencionar la inhibició mixta com a ampliació (sense excloure-la curriculament)
    expect(inhibSection!.body.toLowerCase()).toContain('mixta');
    // NO ha d'atribuir a la Generalitat/PAU una exclusió sense font explícita
    expect(inhibSection!.body.toLowerCase()).not.toContain("no és objecte de les pau");
    // No ha de dir "deforma l'enzim" en la secció de teoria
    expect(inhibSection!.body.toLowerCase()).not.toContain('deforma el centre actiu');
  });

  it('Auditoria P2: BIO-1.1.1 §1 deixa clar des del principi que els lípids no segueixen el patró monòmer–polímer', () => {
    const sub = getSubtopicById('BIO-1.1.1')!;
    const introSection = sub.theory_sections[0]; // §1 és el primer
    expect(introSection.body.toLowerCase()).toContain('lípids');
    expect(introSection.body).toContain('NO segueixen el patró monòmer');
  });

  it('Auditoria P2: CARD-BIO-112-07 no descriu la inhibició no competitiva com "deformant l\'enzim"', () => {
    const card = SYLLABUS_FLASHCARDS.find((c) => c.card_id === 'CARD-BIO-112-07')!;
    expect(card).toBeDefined();
    // La paraula "deformant l'enzim" específicament no ha de ser al revers
    expect(card.back.toLowerCase()).not.toContain("deformant l'enzim");
    // La correcció ha d'incloure el concepte de lloc al·lostèric o model pur
    expect(card.back.toLowerCase()).toMatch(/al·lost|model pur|conformaci/);
  });

  it('Auditoria P2: VIS-BIO-1.1.1-TAB deixa clar que l\'enllaç èster no caracteritza els esteroides', () => {
    const sub = getSubtopicById('BIO-1.1.1')!;
    const tab = sub.visual_resources.find((v) => v.resource_id === 'VIS-BIO-1.1.1-TAB')!;
    expect(tab).toBeDefined();
    const lipidRow = tab.table_rows?.find((r) => r[0] === 'Lípids');
    expect(lipidRow).toBeDefined();
    // La fila dels lípids ha de puntualitzar que l'ester no cobreix els esteroides
    const enlacCol = lipidRow![3]; // columna 'Enllaç característic'
    expect(enlacCol.toLowerCase()).toMatch(/esteroid|no.*ester|excepci/);
  });

  it('Auditoria P2: VIS-BIO-1.1.1-SCH separa nucleòtid (Pas 1a) de fosfolípid (Pas 1b) per evitar confusió amb ATP', () => {
    const sub = getSubtopicById('BIO-1.1.1')!;
    const sch = sub.visual_resources.find((v) => v.resource_id === 'VIS-BIO-1.1.1-SCH')!;
    expect(sch).toBeDefined();
    const points = sch.summary_points!;
    // Ha d'haver un pas 1a per a nucleòtids i un pas 1b per a fosfolípids
    expect(points.some((p) => p.includes('1a') && (p.includes('Nucleòtid') || p.includes('nucleòtid')))).toBe(true);
    expect(points.some((p) => p.includes('1b') && (p.includes('Fosfolípid') || p.includes('fosfolípid')))).toBe(true);
    // El fosfolípid NO ha d'aparèixer barrejat al mateix punt que el nucleòtid
    const nucleotidePas = points.find((p) => p.includes('1a'));
    expect(nucleotidePas).not.toContain('Fosfolípid');
  });

  // ─── Fase 5B: BIO-T1.2 (Metabolisme) ──────────────────────────────────────

  it('Fase 5B: BIO-T1.2 (BIO-1.2.1, BIO-1.2.2 i BIO-1.2.3) té teoria completa, recursos visuals, exercicis estil PAU i targetes reals', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);
    const t12Subtopics = ['BIO-1.2.1', 'BIO-1.2.2', 'BIO-1.2.3'];

    for (const subId of t12Subtopics) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('REFERENCE_2025');
      expect(sub.content_status).toBe('complete');
      expect(sub.official_references.length).toBeGreaterThanOrEqual(1);
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(6);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);

      for (const vis of sub.visual_resources) {
        expect(vis.didactic_purpose).toBeTruthy();
        expect(vis.alt_text).toBeTruthy();
      }

      expect(sub.practice_exercises.length).toBe(5);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        expect(ex.learning_objective).toBeTruthy();
        expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
        expect(ex.correct_answer).toBeTruthy();
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
        expect(ex.rubric && ex.rubric.length).toBeGreaterThanOrEqual(2);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked.length).toBeGreaterThanOrEqual(6);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
    }

    // 13 de BIO-T1.1 + 29 de BIO-T1.2 = 42 targetes anteriors conservades (total catàleg real inclou també BIO-T2.1)
    expect(
      SYLLABUS_FLASHCARDS.filter((c) => c.subtopic_id?.startsWith('BIO-1.2.'))
    ).toHaveLength(29);
    expect(SYLLABUS_FLASHCARDS.every((c) => c.isDemo === false)).toBe(true);
    const cardIds = new Set(SYLLABUS_FLASHCARDS.map((c) => c.card_id));
    expect(cardIds.size).toBe(SYLLABUS_FLASHCARDS.length);
    expect(INITIAL_FLASHCARDS).toHaveLength(6);
    expect(INITIAL_FLASHCARDS.every((c) => c.isDemo === true)).toBe(true);
  });

  it('Fase 5B rigor: BIO-1.2.2 explica les convencions del balanç energètic i BIO-1.2.1 manté SRC-BIO-03 sense inventar intermediaris', () => {
    const bio121 = getSubtopicById('BIO-1.2.1')!;
    const s6 = bio121.theory_sections.find((s) => s.title.includes('6.'))!;
    expect(s6.body).toContain('SRC-BIO-03');

    const bio122 = getSubtopicById('BIO-1.2.2')!;
    const balancSection = bio122.theory_sections.find((s) => s.title.toLowerCase().includes('balanç'))!;
    expect(balancSection).toBeDefined();
    expect(balancSection.body).toContain('30');
    expect(balancSection.body).toContain('36');
    expect(balancSection.body.toLowerCase()).toContain('convenci');
  });

  it('Auditoria BIO-T1.2 P1–P3: terminologia ATP, "Un llevat", activació β-oxidació, Donador/Acceptor i flux cíclic PSI', () => {
    const bio122 = getSubtopicById('BIO-1.2.2')!;
    const s1 = bio122.theory_sections[0];
    expect(s1.body).not.toContain('ATP reals');
    expect(s1.body.toLowerCase()).toContain('estimació bioquímica actual');

    const s3 = bio122.theory_sections[2];
    expect(s3.body.toLowerCase()).toContain('acil-coa');
    expect(s3.body).toContain('AMP + PP');

    const ex03 = bio122.practice_exercises.find((e) => e.exercise_id === 'EX-BIO-1.2.2-03')!;
    expect(ex03.statement).toContain('Un llevat');
    expect(ex03.statement).not.toContain('Una llevat');

    const bio123 = getSubtopicById('BIO-1.2.3')!;
    const s3F = bio123.theory_sections[2];
    expect(s3F.body.toLowerCase()).toContain('flux cíclic');
    expect(s3F.body.toLowerCase()).not.toContain('pau 2027');

    const comp = bio123.visual_resources.find((v) => v.resource_id === 'VIS-BIO-1.2.3-COMP')!;
    for (const row of comp.table_rows ?? []) {
      expect(row[3]).toContain('Donador:');
      expect(row[3]).toContain('Acceptor final:');
    }
  });

  it('Auditoria BIO-T1.2 P2: les 8 targetes revisades són atòmiques i les 7 noves mantenen REFERENCE_2025', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);
    const newIds = [
      'CARD-BIO-121-07',
      'CARD-BIO-121-08',
      'CARD-BIO-122-08',
      'CARD-BIO-122-09',
      'CARD-BIO-122-10',
      'CARD-BIO-122-11',
      'CARD-BIO-123-07',
      'CARD-BIO-123-08',
      'CARD-BIO-123-09',
      'CARD-BIO-123-10',
    ];
    for (const id of newIds) {
      const card = SYLLABUS_FLASHCARDS.find((c) => c.card_id === id);
      expect(card).toBeDefined();
      expect(card!.isDemo).toBe(false);
      expect(card!.rule_ids.every((r) => ruleMap.get(r) === 'REFERENCE_2025')).toBe(true);
    }

    // Comprovar atomicidad de les 3 targetes desdoblades ara (sense localització+productes/enzims barrejats)
    const c12202 = SYLLABUS_FLASHCARDS.find((c) => c.card_id === 'CARD-BIO-122-02')!;
    expect(c12202.front.toLowerCase()).not.toContain('on té lloc');
    const c12301 = SYLLABUS_FLASHCARDS.find((c) => c.card_id === 'CARD-BIO-123-01')!;
    expect(c12301.front.toLowerCase()).not.toContain('on té lloc');
    const c12302 = SYLLABUS_FLASHCARDS.find((c) => c.card_id === 'CARD-BIO-123-02')!;
    expect(c12302.front.toLowerCase()).not.toContain('on té lloc');

    // Comprovar atomicidad de les 8 targetes originals revisades (sense múltiples preguntes '?' separades)
    const reviewedIds = [
      'CARD-BIO-121-03',
      'CARD-BIO-121-05',
      'CARD-BIO-122-02',
      'CARD-BIO-122-03',
      'CARD-BIO-122-04',
      'CARD-BIO-123-01',
      'CARD-BIO-123-02',
      'CARD-BIO-123-05',
    ];
    for (const id of reviewedIds) {
      const card = SYLLABUS_FLASHCARDS.find((c) => c.card_id === id)!;
      expect(card).toBeDefined();
      const qMarks = (card.front.match(/\?/g) ?? []).length;
      expect(qMarks).toBe(1);
    }
  });

  // ─── Fase 5C: BIO-T2.1 (Àcids nucleics, genoma i replicació del DNA) ──────

  it('Fase 5C: BIO-T2.1 (BIO-2.1.1 i BIO-2.1.2) té teoria completa, recursos visuals, exercicis estil PAU i targetes reals atòmiques', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);
    const t21Subtopics = ['BIO-2.1.1', 'BIO-2.1.2'];

    for (const subId of t21Subtopics) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('REFERENCE_2025');
      expect(sub.content_status).toBe('complete');
      expect(sub.official_references.length).toBeGreaterThanOrEqual(1);
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(6);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);

      for (const vis of sub.visual_resources) {
        expect(vis.didactic_purpose).toBeTruthy();
        expect(vis.alt_text).toBeTruthy();
      }

      expect(sub.practice_exercises.length).toBe(5);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        expect(ex.learning_objective).toBeTruthy();
        expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
        expect(ex.correct_answer).toBeTruthy();
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
        expect(ex.rubric && ex.rubric.length).toBeGreaterThanOrEqual(2);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(7);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
        expect(card.rule_ids.some((r) => ruleMap.get(r) === 'REFERENCE_2025')).toBe(true);
      }
    }

    // 13 (BIO-T1.1) + 29 (BIO-T1.2) + 14 (BIO-T2.1) = 56 anteriors (més BIO-T2.2)
    expect(
      SYLLABUS_FLASHCARDS.filter((c) => c.subtopic_id?.startsWith('BIO-2.1.'))
    ).toHaveLength(14);
    expect(INITIAL_FLASHCARDS).toHaveLength(6);
  });

  // ─── Fase 5C-2: BIO-T2.2 (Expressió gènica i regulació) ─────────────────

  it('Fase 5C-2: BIO-T2.2 (BIO-2.2.1 i BIO-2.2.2) té teoria completa, recursos visuals, exercicis estil PAU i targetes atòmiques', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);
    const t22Subtopics = ['BIO-2.2.1', 'BIO-2.2.2'];

    for (const subId of t22Subtopics) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('REFERENCE_2025');
      expect(sub.content_status).toBe('complete');
      expect(sub.official_references.length).toBeGreaterThanOrEqual(1);
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(6);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);

      for (const vis of sub.visual_resources) {
        expect(vis.didactic_purpose).toBeTruthy();
        expect(vis.alt_text).toBeTruthy();
      }

      expect(sub.practice_exercises.length).toBe(5);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        expect(ex.learning_objective).toBeTruthy();
        expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
        expect(ex.correct_answer).toBeTruthy();
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
        expect(ex.rubric && ex.rubric.length).toBeGreaterThanOrEqual(2);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(6);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
        expect(card.rule_ids.some((r) => ruleMap.get(r) === 'REFERENCE_2025')).toBe(true);
      }
    }

    // 13 (T1.1) + 29 (T1.2) + 14 (T2.1) + 12 (T2.2) = 68 anteriors (més BIO-T2.3)
    expect(
      SYLLABUS_FLASHCARDS.filter((c) => c.subtopic_id?.startsWith('BIO-2.2.'))
    ).toHaveLength(12);
  });

  // ─── Fase 5D: BIO-T2.3 (Cicle cel·lular, divisió i càncer) ───────────────

  it('Fase 5D: BIO-T2.3 (BIO-2.3.1 i BIO-2.3.2) té teoria completa, recursos visuals, exercicis estil PAU i targetes atòmiques', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    const s231 = getSubtopicById('BIO-2.3.1')!;
    const s232 = getSubtopicById('BIO-2.3.2')!;
    for (const [sub, expectedCards] of [[s231, 7], [s232, 6]] as const) {
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('REFERENCE_2025');
      expect(sub.content_status).toBe('complete');
      expect(sub.official_references.length).toBeGreaterThanOrEqual(1);
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(6);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      for (const vis of sub.visual_resources) {
        expect(vis.didactic_purpose).toBeTruthy();
        expect(vis.alt_text).toBeTruthy();
      }
      expect(sub.practice_exercises.length).toBe(5);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        expect(ex.learning_objective).toBeTruthy();
        expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
        expect(ex.correct_answer).toBeTruthy();
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
        expect(ex.rubric && ex.rubric.length).toBeGreaterThanOrEqual(2);
      }

      const linked = getFlashcardsForSubtopic(sub.subtopic_id);
      expect(linked).toHaveLength(expectedCards);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
      }
    }

    // 68 anteriors + 13 de BIO-T2.3 = 81 anteriors (més BIO-T2.4)
    expect(
      SYLLABUS_FLASHCARDS.filter((c) => c.subtopic_id?.startsWith('BIO-2.3.'))
    ).toHaveLength(13);
  });

  // ─── Fase 5E: BIO-T2.4 (Genètica mendeliana, quantitativa i poblacional) ──

  it('Fase 5E: BIO-T2.4 (BIO-2.4.1 i BIO-2.4.2) té teoria completa, recursos visuals, exercicis estil PAU i targetes atòmiques', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    for (const subId of ['BIO-2.4.1', 'BIO-2.4.2']) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('REFERENCE_2025');
      expect(sub.content_status).toBe('complete');
      expect(sub.official_references.length).toBeGreaterThanOrEqual(1);
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(6);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      for (const vis of sub.visual_resources) {
        expect(vis.didactic_purpose).toBeTruthy();
        expect(vis.alt_text).toBeTruthy();
      }
      expect(sub.practice_exercises.length).toBe(5);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        expect(ex.learning_objective).toBeTruthy();
        expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
        expect(ex.correct_answer).toBeTruthy();
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
        expect(ex.rubric && ex.rubric.length).toBeGreaterThanOrEqual(2);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(6);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
      }
    }

    // 81 anteriors + 12 de BIO-T2.4 = 93 anteriors (més BIO-T3.1)
    expect(
      SYLLABUS_FLASHCARDS.filter((c) => c.subtopic_id?.startsWith('BIO-2.4.'))
    ).toHaveLength(12);
  });

  // ─── Fase 5F: BIO-T3.1 (Bacteris, arqueus i microscòpia) ─────────────────

  it('Fase 5F: BIO-T3.1 (BIO-3.1.1) té teoria completa, recursos visuals, exercicis estil PAU i targetes atòmiques', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);
    const sub = getSubtopicById('BIO-3.1.1')!;

    expect(sub).toBeDefined();
    expect(sub.verification_status).toBe('REFERENCE_2025');
    expect(sub.content_status).toBe('complete');
    expect(sub.official_references.length).toBeGreaterThanOrEqual(1);
    expect(sub.theory_sections.length).toBeGreaterThanOrEqual(6);
    expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
    for (const vis of sub.visual_resources) {
      expect(vis.didactic_purpose).toBeTruthy();
      expect(vis.alt_text).toBeTruthy();
    }
    expect(sub.practice_exercises.length).toBe(5);
    for (const ex of sub.practice_exercises) {
      expect(ex.is_original_pau_style).toBe(true);
      expect(ex.learning_objective).toBeTruthy();
      expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
      expect(ex.correct_answer).toBeTruthy();
      expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(2);
      expect(ex.rubric && ex.rubric.length).toBeGreaterThanOrEqual(2);
    }

    const linked = getFlashcardsForSubtopic('BIO-3.1.1');
    expect(linked).toHaveLength(7);
    expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
    expect(linked.every((c) => c.isDemo === false)).toBe(true);
    for (const card of linked) {
      expect((card.front.match(/\?/g) ?? []).length).toBe(1);
    }

    // 93 anteriors + 7 de BIO-T3.1 = 100 anteriors (més BIO-T3.2)
    expect(getFlashcardsForSubtopic('BIO-3.1.1')).toHaveLength(7);
  });

  // ─── Fase 5G: BIO-T3.2 (Metabolisme bacterià, cultiu i Gram) ─────────────

  it('Fase 5G: BIO-T3.2 (BIO-3.2.1 i BIO-3.2.2) té teoria completa, recursos visuals, exercicis estil PAU i targetes atòmiques', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    for (const subId of ['BIO-3.2.1', 'BIO-3.2.2']) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('REFERENCE_2025');
      expect(sub.content_status).toBe('complete');
      expect(sub.official_references.length).toBeGreaterThanOrEqual(1);
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(6);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      for (const vis of sub.visual_resources) {
        expect(vis.didactic_purpose).toBeTruthy();
        expect(vis.alt_text).toBeTruthy();
      }
      expect(sub.practice_exercises.length).toBe(5);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        expect(ex.learning_objective).toBeTruthy();
        expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
        expect(ex.correct_answer).toBeTruthy();
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
        expect(ex.rubric && ex.rubric.length).toBeGreaterThanOrEqual(2);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(6);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
      }
    }

    // 100 anteriors + 12 de BIO-T3.2 = 112 anteriors (més BIO-T3.3)
    expect(getFlashcardsForSubtopic('BIO-3.2.1')).toHaveLength(6);
    expect(getFlashcardsForSubtopic('BIO-3.2.2')).toHaveLength(6);
  });

  // ─── Fase 5H: BIO-T3.3 (Genètica bacteriana i formes acel·lulars) ────────

  it('Fase 5H: BIO-T3.3 (BIO-3.3.1 i BIO-3.3.2) té teoria, exercicis i targetes, i BIO-3.3.P segueix PENDING_VERIFICATION', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    for (const [subId, expectedExercises] of [['BIO-3.3.1', 4], ['BIO-3.3.2', 5]] as const) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('REFERENCE_2025');
      expect(sub.content_status).toBe('complete');
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(6);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      expect(sub.practice_exercises.length).toBe(expectedExercises);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(6);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
      }
    }

    // BIO-3.3.P continua pendent i sense targetes/exercicis publicats
    const p33 = getSubtopicById('BIO-3.3.P')!;
    expect(p33.verification_status).toBe('PENDING_VERIFICATION');
    expect(p33.practice_exercises).toHaveLength(0);
    expect(getFlashcardsForSubtopic('BIO-3.3.P')).toHaveLength(0);

    // 112 anteriors + 12 de BIO-T3.3 = 124 targetes fins a BIO-T3.3
    expect(getFlashcardsForSubtopic('BIO-3.3.1')).toHaveLength(6);
    expect(getFlashcardsForSubtopic('BIO-3.3.2')).toHaveLength(6);
  });

  // ─── Blocs 4–7: Immunologia, Biotecnologia, Evolució i Disseny experimental ─

  it('Blocs 4–7: tots els subtemes oficials complets, PENDING_VERIFICATION intactes i 202 targetes reals úniques', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    const ref2025Subtopics: Array<[string, number, number]> = [
      ['BIO-4.1.1', 4, 6],
      ['BIO-4.2.1', 4, 6],
      ['BIO-4.2.2', 4, 5],
      ['BIO-4.3.1', 4, 5],
      ['BIO-5.1.1', 5, 6],
      ['BIO-5.2.1', 5, 6],
      ['BIO-6.1.1', 5, 6],
      ['BIO-6.1.2', 5, 6],
      ['BIO-6.2.1', 5, 6],
      ['BIO-6.2.2', 5, 6],
    ];

    for (const [subId, minEx, expectedCards] of ref2025Subtopics) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('REFERENCE_2025');
      expect(sub.content_status).toBe('complete');
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(4);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      expect(sub.practice_exercises.length).toBeGreaterThanOrEqual(minEx);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(expectedCards);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
      }
    }

    const confirmedB7Subtopics: Array<[string, number, number]> = [
      ['BIO-7.1.1', 5, 5],
      ['BIO-7.2.1', 4, 5],
      ['BIO-7.2.2', 4, 5],
      ['BIO-7.2.3', 4, 5],
    ];

    for (const [subId, minEx, expectedCards] of confirmedB7Subtopics) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('CONFIRMED_2027');
      expect(sub.content_status).toBe('complete');
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(3);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      expect(sub.practice_exercises.length).toBeGreaterThanOrEqual(minEx);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        expect(ex.rule_id && ruleMap.has(ex.rule_id)).toBe(true);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(expectedCards);
      expect(sub.flashcard_ids.filter((id) => !id.startsWith('CARD-BIO-00'))).toEqual(
        linked.map((c) => c.card_id),
      );
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
      }
    }

    // Subtemes PENDING_VERIFICATION continuen intactes i sense exercicis ni targetes
    for (const pendingId of ['BIO-3.3.P', 'BIO-4.1.P', 'BIO-4.2.P', 'BIO-5.1.P', 'BIO-5.2.P']) {
      const pSub = getSubtopicById(pendingId)!;
      expect(pSub).toBeDefined();
      expect(pSub.verification_status).toBe('PENDING_VERIFICATION');
      expect(pSub.practice_exercises).toHaveLength(0);
      expect(getFlashcardsForSubtopic(pendingId)).toHaveLength(0);
    }

    // 124 (fins BIO-T3.3) + 22 (Bloc 4) + 12 (Bloc 5) + 24 (Bloc 6) + 20 (Bloc 7) = 202 targetes reals de Biologia
    const bioCards = SYLLABUS_FLASHCARDS.filter((c) => c.subject === 'BIOLOGIA');
    expect(bioCards).toHaveLength(202);
    expect(new Set(bioCards.map((c) => c.card_id)).size).toBe(202);
  });

  // ─── Fase 6A: Química Apartat 1 (1.1–1.4) ────────────────────────────────

  it('Fase 6A: Química Apartat 1 (1.1–1.4) té tots els subtemes complets, QUI-1.2.P pendent i 282 targetes reals totals', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    const quiB1Subtopics: Array<[string, number, number]> = [
      ['QUI-1.1.1', 4, 5],
      ['QUI-1.1.2', 5, 5],
      ['QUI-1.1.3', 4, 5],
      ['QUI-1.2.1', 4, 5],
      ['QUI-1.2.2', 4, 5],
      ['QUI-1.2.3', 4, 5],
      ['QUI-1.3.1', 4, 5],
      ['QUI-1.3.2', 4, 5],
      ['QUI-1.3.3', 4, 5],
      ['QUI-1.3.4', 4, 5],
      ['QUI-1.4.1', 4, 5],
      ['QUI-1.4.2', 4, 5],
      ['QUI-1.4.3', 4, 5],
      ['QUI-1.4.4', 4, 5],
      ['QUI-1.4.5', 4, 5],
      ['QUI-1.4.6', 4, 5],
    ];

    for (const [subId, minEx, expectedCards] of quiB1Subtopics) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('CONFIRMED_2027');
      expect(sub.content_status).toBe('complete');
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(2);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      expect(sub.practice_exercises.length).toBeGreaterThanOrEqual(minEx);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        if (ex.rule_id) {
          expect(ruleMap.has(ex.rule_id)).toBe(true);
        }
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(expectedCards);
      expect(sub.flashcard_ids.filter((id) => !id.startsWith('CARD-QUI-00'))).toEqual(
        linked.map((c) => c.card_id),
      );
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
      }
    }

    // QUI-1.2.P (Hibridació) segueix PENDING_VERIFICATION sense exercicis ni targetes
    const p12 = getSubtopicById('QUI-1.2.P')!;
    expect(p12.verification_status).toBe('PENDING_VERIFICATION');
    expect(p12.practice_exercises).toHaveLength(0);
    expect(getFlashcardsForSubtopic('QUI-1.2.P')).toHaveLength(0);

    // 80 targetes de Química Apartat 1
    expect(quiB1Subtopics.reduce((acc, [id]) => acc + getFlashcardsForSubtopic(id).length, 0)).toBe(80);
  });

  // ─── Fase 6B: Química Apartat 2 (2.1–2.5) ────────────────────────────────

  it('Fase 6B: Química Apartat 2 (2.1–2.5) té 21 subtemes complets, QUI-2.4.6 exclòs i 387 targetes reals totals', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    const quiB2Subtopics: string[] = [
      'QUI-2.1.1',
      'QUI-2.1.2',
      'QUI-2.1.3',
      'QUI-2.1.4',
      'QUI-2.1.5',
      'QUI-2.2.1',
      'QUI-2.2.2',
      'QUI-2.2.3',
      'QUI-2.3.1',
      'QUI-2.3.2',
      'QUI-2.3.3',
      'QUI-2.4.1',
      'QUI-2.4.2',
      'QUI-2.4.3',
      'QUI-2.4.4',
      'QUI-2.4.5',
      'QUI-2.5.1',
      'QUI-2.5.2',
      'QUI-2.5.3',
      'QUI-2.5.4',
      'QUI-2.5.5',
    ];

    for (const subId of quiB2Subtopics) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('CONFIRMED_2027');
      expect(sub.content_status).toBe('complete');
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(2);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      expect(sub.practice_exercises.length).toBeGreaterThanOrEqual(4);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        if (ex.rule_id) {
          expect(ruleMap.has(ex.rule_id)).toBe(true);
        }
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(5);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
      }
    }

    // QUI-2.4.6 segueix EXCLUDED_2027 sense exercicis ni targetes
    const ex246 = getSubtopicById('QUI-2.4.6')!;
    expect(ex246.verification_status).toBe('EXCLUDED_2027');
    expect(ex246.is_excluded).toBe(true);
    expect(ex246.practice_exercises).toHaveLength(0);
    expect(getFlashcardsForSubtopic('QUI-2.4.6')).toHaveLength(0);

    // 105 targetes de Química Apartat 2
    expect(quiB2Subtopics.reduce((acc, id) => acc + getFlashcardsForSubtopic(id).length, 0)).toBe(105);
  });

  // ─── Fase 6C: Química Apartat 3 (3.1–3.3 Orgànica) + QUI-2.3.2 / QUI-2.5.2 ─

  it('Fase 6C: Química Orgànica (3.1–3.3) completa, QUI-2.3.2/QUI-2.5.2 ampliats i 412 targetes reals totals', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    expect(getSubtopicById('QUI-2.3.2')!.practice_exercises).toHaveLength(5);
    expect(getSubtopicById('QUI-2.5.2')!.practice_exercises).toHaveLength(5);

    const quiOrgSubtopics = ['QUI-3.1.1', 'QUI-3.1.2', 'QUI-3.2.2', 'QUI-3.3.1', 'QUI-3.3.2'];

    for (const subId of quiOrgSubtopics) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe('CONFIRMED_2027');
      expect(sub.content_status).toBe('complete');
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(2);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      expect(sub.practice_exercises.length).toBe(4);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        if (ex.rule_id) {
          expect(ruleMap.has(ex.rule_id)).toBe(true);
        }
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(5);
      expect(sub.flashcard_ids).toEqual(linked.map((c) => c.card_id));
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
      }
    }

    // QUI-3.2.1 segueix EXCLUDED_2027 i QUI-3.3.P segueix PENDING_VERIFICATION
    const ex321 = getSubtopicById('QUI-3.2.1')!;
    expect(ex321.verification_status).toBe('EXCLUDED_2027');
    expect(ex321.is_excluded).toBe(true);
    expect(ex321.practice_exercises).toHaveLength(0);
    expect(getFlashcardsForSubtopic('QUI-3.2.1')).toHaveLength(0);

    const p33 = getSubtopicById('QUI-3.3.P')!;
    expect(p33.verification_status).toBe('PENDING_VERIFICATION');
    expect(p33.practice_exercises).toHaveLength(0);
    expect(getFlashcardsForSubtopic('QUI-3.3.P')).toHaveLength(0);

    // 25 targetes de Química Orgànica
    expect(quiOrgSubtopics.reduce((acc, id) => acc + getFlashcardsForSubtopic(id).length, 0)).toBe(25);
  });

  // ─── Fase final: Mòduls complementaris de Química (QUI-FORM i QUI-PRAC-SEG) ─

  it('Fase final: tots els mòduls complementaris de Química complets i 457 targetes reals totals', () => {
    const ruleMap = buildRuleStatusMap(CURRICULAR_BLOCKS);

    const compConfirmed: Array<[string, number, string]> = [
      ['QUI-F.1.1', 5, 'CONFIRMED_2027'],
      ['QUI-F.2.1', 5, 'CONFIRMED_2027'],
      ['QUI-PRAC-1.1', 4, 'SUPPORT_ONLY'],
      ['QUI-PRAC-1.2', 4, 'SUPPORT_ONLY'],
      ['QUI-PRAC-2.1', 4, 'CONFIRMED_2027'],
      ['QUI-PRAC-2.3', 4, 'CONFIRMED_2027'],
      ['QUI-PRAC-2.4', 4, 'CONFIRMED_2027'],
      ['QUI-PRAC-2.6', 4, 'CONFIRMED_2027'],
      ['QUI-CLP-01', 4, 'CONFIRMED_2027'],
    ];

    for (const [subId, expectedEx, expectedStatus] of compConfirmed) {
      const sub = getSubtopicById(subId)!;
      expect(sub).toBeDefined();
      expect(sub.verification_status).toBe(expectedStatus);
      expect(sub.content_status).toBe('complete');
      expect(sub.theory_sections.length).toBeGreaterThanOrEqual(1);
      expect(sub.visual_resources.length).toBeGreaterThanOrEqual(2);
      expect(sub.practice_exercises).toHaveLength(expectedEx);
      for (const ex of sub.practice_exercises) {
        expect(ex.is_original_pau_style).toBe(true);
        if (ex.rule_id) {
          expect(ruleMap.has(ex.rule_id)).toBe(true);
        }
        expect(ex.step_by_step_solution.length).toBeGreaterThanOrEqual(1);
      }

      const linked = getFlashcardsForSubtopic(subId);
      expect(linked).toHaveLength(5);
      expect(sub.flashcard_ids.filter((id) => !id.startsWith('CARD-QUI-00'))).toEqual(
        linked.map((c) => c.card_id),
      );
      expect(linked.every((c) => c.isDemo === false)).toBe(true);
      for (const card of linked) {
        expect((card.front.match(/\?/g) ?? []).length).toBe(1);
      }
    }

    // QUI-PRAC-EXCL segueix EXCLUDED_2027 sense exercicis ni targetes
    const exPrac = getSubtopicById('QUI-PRAC-EXCL')!;
    expect(exPrac.verification_status).toBe('EXCLUDED_2027');
    expect(exPrac.is_excluded).toBe(true);
    expect(exPrac.practice_exercises).toHaveLength(0);
    expect(getFlashcardsForSubtopic('QUI-PRAC-EXCL')).toHaveLength(0);

    // 202 Biologia + 210 Química Oficial + 45 Química Complementària = 457 targetes reals, més 6 DEMO
    expect(SYLLABUS_FLASHCARDS).toHaveLength(457);
    expect(new Set(SYLLABUS_FLASHCARDS.map((c) => c.card_id)).size).toBe(457);
  });
});
