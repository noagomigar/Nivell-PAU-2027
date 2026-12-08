import { Flashcard, ErrorLogEntry, MicroSessionOption } from '../types';

export const INITIAL_FLASHCARDS: Flashcard[] = [
  {
    card_id: 'CARD-QUI-001',
    rule_ids: ['QUI-B1-RPECV-GEO'],
    subject: 'QUIMICA',
    topic: 'Geometria Molecular',
    front: 'Quina és la geometria i l\'angle aproximat d\'una molècula tipus AB₃E₁ com l\'amoníac (NH₃)?',
    back: 'Piramidal trigonal. Angle lleugerament inferior a 109,5° (~107°) a causa de la repulsió del parell d\'electrons no enllaçants sobre els enllaços N-H.',
    details: 'Regla RPECV: 4 dominis electrònics (disposició tetraèdrica), 3 enllaçants i 1 no enllaçant.',
    level: 'be',
    isDemo: true
  },
  {
    card_id: 'CARD-QUI-002',
    rule_ids: ['QUI-B1-LEWIS'],
    subject: 'QUIMICA',
    topic: 'Enllaç químic',
    front: 'A les estructures de Lewis de la PAU, és obligatori dibuixar els parells no enllaçants dels àtoms adjacents?',
    back: 'Sí. És criteri oficial estricte incloure tots els parells solitaris, tant de l\'àtom central com dels àtoms perifèrics (com halògens o oxigen).',
    details: 'Regla QUI-B1-LEWIS / Ficha SRC-QUI-01.',
    level: 'dificil',
    isDemo: true
  },
  {
    card_id: 'CARD-QUI-003',
    rule_ids: ['QUI-FORM-ORG'],
    subject: 'QUIMICA',
    topic: 'Formulació orgànica',
    front: 'Quin és el límit oficial de grups funcionals per formular i anomenar a la PAU 2027 (SRC-QUI-03)?',
    back: 'Un sol grup funcional de la taula oficial (a més de possibles enllaços múltiples C-C). Benzè com a únic aromàtic.',
    details: 'No confongueu formular/anomenar amb identificar grups en estructures multifuncionals donades (que sí és permès).',
    level: 'facil',
    isDemo: true
  },
  {
    card_id: 'CARD-BIO-001',
    rule_ids: ['BIO-X-PEDIGRI'],
    subject: 'BIOLOGIA',
    topic: 'Genètica / Pedigrís',
    front: 'Com es dedueix si un caràcter és recessiu o dominant en un arbre genealògic?',
    back: 'Si dos progenitors sans tenen descendència afectada, l\'al·lel responsable és recessiu. Si el caràcter apareix en totes les generacions sense saltar-ne cap, sol ser dominant.',
    details: 'Procediment transversal BIO-X-PEDIGRI confirmat a SRC-BIO-07.',
    level: 'be',
    isDemo: true
  },
  {
    card_id: 'CARD-BIO-002',
    rule_ids: ['BIO-B1-DETALLE'],
    subject: 'BIOLOGIA',
    topic: 'Metabolisme',
    front: 'Quin és el balanç net d\'ATP i NADH produïts directament en la glicòlisi per molècula de glucosa?',
    back: 'Net: 2 ATP (per fosforilació a nivell de substrat) i 2 NADH (a més de 2 molècules de piruvat).',
    details: 'Glicòlisi citoplasmàtica; referència temàtica BIO-B1-DETALLE.',
    level: 'oblidada',
    isDemo: true
  },
  {
    card_id: 'CARD-BIO-003',
    rule_ids: ['BIO-X-RESULTADOS'],
    subject: 'BIOLOGIA',
    topic: 'Disseny experimental',
    front: 'Quina és la funció d\'un "grup control" en un disseny experimental de les PAU?',
    back: 'Permet comprovar que els canvis en la variable dependent són provocats exclusivament per la variable independent que s\'està testejant i no per factors ambientals.',
    details: 'Procediment BIO-X-RESULTADOS (SRC-BIO-07).',
    level: 'facil',
    isDemo: true
  }
];

export const INITIAL_ERROR_LOG: ErrorLogEntry[] = [
  {
    id: 'ERR-001',
    rule_id: 'QUI-B1-LEWIS',
    subject: 'QUIMICA',
    error_type: 'concepte',
    title: 'Omissió de parells solitaris a l\'oxigen',
    note: 'A l\'estructura de Lewis de l\'aigua no vaig dibuixar els dos parells no enllaçants de l\'oxigen. Penalitzat com a fórmula incompleta.',
    timestamp: '2026-11-28 17:30',
    resolved: false
  },
  {
    id: 'ERR-002',
    rule_id: 'QUI-B2-TERMOQ',
    subject: 'QUIMICA',
    error_type: 'unitats',
    title: 'Confusió d\'unitats kJ vs J en càlcul d\'energia lliure de Gibbs',
    note: 'Vaig restar ΔH (en kJ) menys TΔS (en J/K) sense passar ΔS a kJ. Sempre convertir abans a la mateixa unitat.',
    timestamp: '2026-11-27 19:15',
    resolved: true
  },
  {
    id: 'ERR-003',
    rule_id: 'BIO-X-PEDIGRI',
    subject: 'BIOLOGIA',
    error_type: 'lectura_dades',
    title: 'Interpretació errònia d\'herència lligada al sexe',
    note: 'Vaig assumir herència autosòmica quan només els mascles presentaven el fenotip afectat i les mares n\'eren portadores asimptomàtiques.',
    timestamp: '2026-11-26 18:45',
    resolved: false
  }
];

export const MICRO_SESSION_OPTIONS: MicroSessionOption[] = [
  {
    durationMinutes: 3,
    title: 'Pausa activa de repàs',
    subtitle: 'Targetes pendents de màxima prioritat',
    composition: ['2 targetes pendents de repàs (mostra DEMO)'],
    recommendedWhen: 'Moments lliures entre classes o desplaçaments.',
    estimatedItems: '2 targetes'
  },
  {
    durationMinutes: 5,
    title: 'Microestudi de focus',
    subtitle: 'Targetes pendents + 1 exercici breu guiat',
    composition: ['3 targetes pendents (mostra DEMO)', '1 exercici ràpid de resolució en paper'],
    recommendedWhen: 'Abans de començar la sessió diària.',
    estimatedItems: '3 targetes + 1 exercici'
  },
  {
    durationMinutes: 10,
    title: 'Sessió de reforç',
    subtitle: 'Repassos + revisió de tema amb error obert',
    composition: ['4 targetes de repàs (mostra DEMO)', '1 exercici d\'enllaç i geometria (QUI-B1-RPECV-GEO)', 'Autoevaluació amb rúbrica oficial'],
    recommendedWhen: 'Consolidació a mitja tarda.',
    estimatedItems: '4 targetes + 1 exercici'
  },
  {
    durationMinutes: 15,
    title: 'Sessió completa integrada',
    subtitle: 'Bloc combinat de Química i Biologia',
    composition: ['6 targetes (catàleg complet disponible a la DEMO)', '1 exercici d\'aplicació o procediment transversal', 'Autoevaluació amb rúbrica oficial'],
    recommendedWhen: 'Dedicació principal del pla setmanal.',
    estimatedItems: '6 targetes + 1 exercici'
  }
];

export const STUDY_SUMMARY = {
  weeklyHoursTarget: 5, // dedicació de 4 a 6 hores setmanals segons PLN-02
  hoursCompletedThisWeek: 3.2,
  daysActiveThisWeek: 4,
  streakDays: 6,
  cardsDueToday: INITIAL_FLASHCARDS.length,
  errorsOpenCount: 2,
  nextExamYear: 2027,
  lastVisitedTopic: {
    rule_id: 'QUI-B1-RPECV-GEO',
    title: 'Geometria molecular (RPECV)',
    subject: 'QUIMICA' as const,
    blockTitle: 'Bloc 1: Estructura atòmica i enllaç'
  }
};
