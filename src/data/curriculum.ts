import { CurricularBlock } from '../types';

export const CURRICULAR_BLOCKS: CurricularBlock[] = [
  // --- QUÍMICA ---
  {
    block_id: 'QUI-B1',
    subject: 'QUIMICA',
    order: 1,
    code: 'Bloc 1',
    title: 'Estructura atòmica, taula periòdica, enllaç químic i forces intermoleculars',
    description: 'Models atòmics, configuracions electròniques, periodicitat, enllaç iònic i covalent, geometria molecular RPECV i forces intermoleculars.',
    rules: [
      {
        rule_id: 'QUI-B1-CONF-ELEC',
        node_id: 'QUI-ATOMIC',
        block_id: 'QUI-B1',
        title: 'Configuracions electròniques i periodicitat',
        description: 'Configuracions electròniques; ubicació en grup, període i bloc (s, p, d, f); sèries isoelectròniques.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['identify_from_given', 'compute'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B1-PROP-PER',
        node_id: 'QUI-ATOMIC',
        block_id: 'QUI-B1',
        title: 'Propietats periòdiques',
        description: 'Radi atòmic i iònic, energia d\'ionització, afinitat electrònica i electronegativitat amb justificació per càrrega nuclear efectiva i apantallament.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B1-FOTON',
        node_id: 'QUI-ATOMIC',
        block_id: 'QUI-B1',
        title: 'Energia del fotó i radiació electromagnètica',
        description: 'Relació entre l\'energia del fotó, la freqüència i la longitud d\'ona (E = h·ν = h·c/λ).',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'partial',
        assessment_modes: ['compute'],
        source_ref: 'SRC-QUI-01 §1.1.2',
        nuance_note: 'La relació amb el nombre d\'ona procedeix només de calibratge i roman pendent de localització; no s\'aplica per defecte.'
      },
      {
        rule_id: 'QUI-B1-BORN-HABER',
        node_id: 'QUI-ENLLAC',
        block_id: 'QUI-B1',
        title: 'Enllaç iònic i cicle de Born-Haber',
        description: 'Identificació, definició i signes d\'energia d\'ionització, afinitat electrònica i energia reticular.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['identify_from_given', 'justify'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B1-LEWIS',
        node_id: 'QUI-ENLLAC',
        block_id: 'QUI-B1',
        title: 'Estructures de Lewis',
        description: 'Estructures de Lewis de molècules i ions, amb els parells no enllaçants dels àtoms centrals i adjacents.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['compute', 'justify'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B1-RPECV-GEO',
        node_id: 'QUI-ENLLAC',
        block_id: 'QUI-B1',
        title: 'Geometria molecular (RPECV)',
        description: 'Predicció de geometria des d\'estructures de Lewis en molècules amb un o diversos àtoms centrals. Geometries incloses: lineal AB₂, plana trigonal AB₃, tetraèdrica AB₄, i derivades (AB₂E₁, AB₃E₁, AB₂E₂).',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'task_dependent',
        assessment_modes: ['predict_geometry_from_lewis'],
        source_ref: 'SRC-QUI-01',
        nuance_note: 'SO₂ bloquejat per a tasques que exigeixin dibuixar o justificar formes ressonants; geometries AB₅ i AB₆ excloses expressament.'
      },
      {
        rule_id: 'QUI-B1-POLARIDAD',
        node_id: 'QUI-ENLLAC',
        block_id: 'QUI-B1',
        title: 'Polaritat d\'enllaç i polaritat molecular',
        description: 'Diferència d\'electronegativitat i moment dipolar global considerant la simetria geomètrica.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B1-FUERZAS-INTERMOL',
        node_id: 'QUI-ENLLAC',
        block_id: 'QUI-B1',
        title: 'Forces intermoleculars',
        description: 'Forces de Van der Waals (dispersió, dipol-dipol) i enllaços d\'hidrogen (O-H, N-H, F-H); relació amb punts d\'ebullició i propietats físiques.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B1-DETALLE-CUANTICO',
        node_id: 'QUI-ATOMIC',
        block_id: 'QUI-B1',
        title: 'Detall quàntic i hibridació d\'orbitals',
        description: 'Hibridacions sp, sp², sp³ i nombres quàntics detallats.',
        verification_status: 'PENDING_VERIFICATION',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'SRC-QUI-01 (recontrast pendent)',
        nuance_note: 'Sense evidència que s\'exigeixi expressament com a requisit a la PAU 2027.'
      }
    ]
  },
  {
    block_id: 'QUI-B2',
    subject: 'QUIMICA',
    order: 2,
    code: 'Bloc 2',
    title: 'Termodinàmica química i cinètica química',
    description: 'Entalpia de reacció, energia lliure de Gibbs, espontaneïtat, teoria de col·lisions i velocitat de reacció.',
    rules: [
      {
        rule_id: 'QUI-B2-TERMOQ',
        node_id: 'QUI-TERMO',
        block_id: 'QUI-B2',
        title: 'Entalpia estàndard de reacció',
        description: 'Càlcul d\'entalpia a partir d\'entalpies estàndard de formació; relació amb calor a pressió constant (qp = ΔH); estequiometria energètica.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['compute'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B2-GIBBS',
        node_id: 'QUI-TERMO',
        block_id: 'QUI-B2',
        title: 'Energia lliure de Gibbs i espontaneïtat',
        description: 'Entropia estàndard, equació de Gibbs (ΔG° = ΔH° - TΔS°), criteri d\'espontaneïtat (ΔG° < 0) i interval de temperatures.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['compute', 'justify'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B2-CIN-COLISIONES',
        node_id: 'QUI-CINETICA',
        block_id: 'QUI-B2',
        title: 'Teoria de col·lisions',
        description: 'Condicions de xoc eficaç, orientació i energia d\'activació necessària.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify'],
        source_ref: 'SRC-QUI-01 §2.2.1'
      },
      {
        rule_id: 'QUI-B2-CIN-FACTORES',
        node_id: 'QUI-CINETICA',
        block_id: 'QUI-B2',
        title: 'Factors que modifiquen la velocitat',
        description: 'Efecte de temperatura, concentració i catalitzadors; diferència entre acció cinètica i paràmetres termodinàmics.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B2-CIN-ORDENES',
        node_id: 'QUI-CINETICA',
        block_id: 'QUI-B2',
        title: 'Llei de velocitat i ordres de reacció',
        description: 'Llei diferencial de velocitat i determinació d\'ordres 0, 1 i 2 a partir de dades experimentals.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['compute', 'interpret_data'],
        source_ref: 'SRC-QUI-01 p. 11',
        nuance_note: 'Equació d\'Arrhenius i estat de transició exclosos expressament.'
      }
    ]
  },
  {
    block_id: 'QUI-B3',
    subject: 'QUIMICA',
    order: 3,
    code: 'Bloc 3',
    title: 'Equilibri químic, àcid-base, solubilitat i redox',
    description: 'Constants d\'equilibri Kc i Kp, principi de Le Châtelier, pH de dissolucions, producte de solubilitat i processos electroquímics.',
    rules: [
      {
        rule_id: 'QUI-B3-EQ-KC',
        node_id: 'QUI-EQUILIBRI',
        block_id: 'QUI-B3',
        title: 'Equilibri homogeni i principi de Le Châtelier',
        description: 'Constant Kc; concentracions d\'equilibri després d\'una pertorbació; resposta a canvis de pressió, volum, temperatura i concentració.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['compute', 'justify'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B3-SOL-RELACION',
        node_id: 'QUI-SOLUBILITAT',
        block_id: 'QUI-B3',
        title: 'Relació entre solubilitat i Kps',
        description: 'Interpretació de la constant de producte de solubilitat i la concentració d\'ions en dissolució saturada.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['interpret_solubility_kps_relation'],
        source_ref: 'SRC-QUI-01 p. 12'
      },
      {
        rule_id: 'QUI-B3-SOL-CALC',
        node_id: 'QUI-SOLUBILITAT',
        block_id: 'QUI-B3',
        title: 'Càlcul quantitatiu de solubilitat des de Kps',
        description: 'Càlcul numèric de solubilitat molar s a partir de Kps.',
        verification_status: 'PENDING_VERIFICATION',
        scope_condition: 'none',
        assessment_modes: ['compute_molar_solubility_from_kps'],
        source_ref: 'SRC-QUI-01 (concreció de càlculs pendent)',
        nuance_note: 'Pendent de verificació de les operacions concretes exigibles el 2027.'
      },
      {
        rule_id: 'QUI-B3-SOL-LECHATELIER',
        node_id: 'QUI-SOLUBILITAT',
        block_id: 'QUI-B3',
        title: 'Efecte de l\'ió comú i precipitació',
        description: 'Predicció de la solubilitat segons Le Châtelier davant l\'addició d\'un ió comú o variació de pH.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['predict_solubility_le_chatelier', 'justify'],
        source_ref: 'SRC-QUI-01 p. 12',
        nuance_note: 'Exclosa la comparació Qps vs Kps en barreges de dissolucions.'
      },
      {
        rule_id: 'QUI-B3-AB-EQUILIBRIOS',
        node_id: 'QUI-ACID-BASE',
        block_id: 'QUI-B3',
        title: 'Equilibris d\'àcids i bases forts i febles (Ka, Kb, Kw, pH)',
        description: 'Teories d\'Arrhenius i Brønsted-Lowry, grau de dissociació, càlcul de pH, Ka, Kb i Kw = 1,0×10⁻¹⁴ a 25 °C.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['compute', 'justify'],
        source_ref: 'SRC-QUI-01 §2.4.1–2.4.3, pp. 7–8, 12',
        nuance_note: 'Exclòs el càlcul numèric del pH de sals solubles de bases febles.'
      },
      {
        rule_id: 'QUI-B3-AB-HIDROLISIS',
        node_id: 'QUI-ACID-BASE',
        block_id: 'QUI-B3',
        title: 'Parells conjugats i hidròlisi qualitativa de sals',
        description: 'Predicció qualitativa del caràcter àcid, bàsic o neutre de dissolucions salines.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify'],
        source_ref: 'SRC-QUI-01 §2.4.4, p. 8 i p. 12'
      },
      {
        rule_id: 'QUI-B3-AB-VALORACIONES',
        node_id: 'QUI-ACID-BASE',
        block_id: 'QUI-B3',
        title: 'Valoracions àcid-base',
        description: 'Neutralització, elecció d\'indicador per interval de viratge, material de laboratori i càlculs de concentració.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['compute', 'justify'],
        source_ref: 'SRC-QUI-01 §2.4.5, p. 8 i p. 15'
      },
      {
        rule_id: 'QUI-B3-REDOX',
        node_id: 'QUI-REDOX',
        block_id: 'QUI-B3',
        title: 'Processos redox, càlculs estequiomètrics, volumetries redox i potencial estàndard',
        description: 'Nombre d\'oxidació, ajust de semireaccions amb electrons i reacció global, càlculs estequiomètrics i volumetries redox, potencial estàndard E° i criteri d\'espontaneïtat (E° > 0).',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'partial',
        assessment_modes: ['compute', 'justify'],
        source_ref: 'SRC-QUI-01 §2.5.1–2.5.3, p. 8 i p. 14',
        nuance_note: 'Les volumetries redox i els càlculs estequiomètrics són avaluables (§2.5.2). No serà pregunta directa la igualació pel mètode de l\'ió-electró en medi àcid o bàsic (excepte electròlisi de l\'aigua), tot i que cal saber ajustar semireaccions amb electrons i la reacció global.'
      },
      {
        rule_id: 'QUI-B3-REDOX-ION-ELECTRON-EXCL',
        node_id: 'QUI-REDOX',
        block_id: 'QUI-B3',
        title: 'Igualació directa pel mètode de l\'ió-electró (medi àcid/bàsic)',
        description: 'No serà objecte de pregunta directa la igualació de reaccions redox pel mètode de l\'ió-electró en medi àcid o bàsic (excepte electròlisi de l\'aigua).',
        verification_status: 'EXCLUDED_2027',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'SRC-QUI-01 §2.5.2, p. 8 i p. 14'
      },
      {
        rule_id: 'QUI-B3-ELECTROQ',
        node_id: 'QUI-REDOX',
        block_id: 'QUI-B3',
        title: 'Piles galvàniques, electròlisi i lleis de Faraday',
        description: 'Cel·les electroquímiques, piles de combustible, corrosió i càlculs estequiomètrics amb la constant de Faraday (F = 96 500 C·mol⁻¹).',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['compute', 'justify'],
        source_ref: 'SRC-QUI-01 §2.5.4–2.5.5, p. 9 i p. 15'
      }
    ]
  },
  {
    block_id: 'QUI-B4',
    subject: 'QUIMICA',
    order: 4,
    code: 'Bloc 4',
    title: 'Química orgànica, polímers i espectroscòpia',
    description: 'Isomeria, reconeixement de reaccions orgàniques, polímers de condensació i addició, i espectroscòpia IR i de masses senzilla.',
    rules: [
      {
        rule_id: 'QUI-B4-ISOMERIA',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Isomeria estructural i estereoisomeria',
        description: 'Isomeria de cadena, posició i funció; estereoisomeria geomètrica (cis/trans o Z/E) i òptica (carbonis asimètrics).',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['identify_from_given', 'justify'],
        source_ref: 'SRC-QUI-01'
      },
      {
        rule_id: 'QUI-B4-REACT-TIPOS',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Reconeixement del tipus de reacció orgànica',
        description: 'Reconèixer si una reacció donada és de substitució, addició, eliminació o condensació.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['recognize_reaction_type'],
        source_ref: 'SRC-QUI-01',
        nuance_note: 'Només reconèixer el tipus a partir d\'una reacció donada; exclòs predir productes d\'uns reactius.'
      },
      {
        rule_id: 'QUI-B4-ESPECTROSCOPIA',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Espectroscòpia IR i masses senzilla',
        description: 'Assignació de bandes d\'infraroig a grups funcionals característics i identificació de l\'ió molecular en espectres de masses.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['interpret_spectrum_simple'],
        source_ref: 'SRC-QUI-01 §1.1.3, p. 3 i p. 11',
        nuance_note: 'UV i RMN exclosos expressament.'
      },
      {
        rule_id: 'QUI-B4-GF-IDENT',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Identificació de grups funcionals en molècules donades',
        description: 'Reconeixement de grups funcionals orgànics (incloses molècules multifuncionals i biomolècules) i parells solitaris en heteroàtoms.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['identify_from_given'],
        source_ref: 'SRC-QUI-01 §3.1.1, p. 10 i p. 12'
      },
      {
        rule_id: 'QUI-B4-ISOM-ESTRUCT',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Isomeria constitucional (cadena, posició i funció)',
        description: 'Identificació i formulació d\'isòmers constitucionals a partir d\'una fórmula molecular.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['identify_from_given'],
        source_ref: 'SRC-QUI-01 §3.1.1, p. 10 i p. 12'
      },
      {
        rule_id: 'QUI-B4-ISOM-GEOM',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Estereoisomeria geomètrica (cis/trans)',
        description: 'Identificació i representació d\'isòmers geomètrics cis/trans en alquens.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['identify_from_given'],
        source_ref: 'SRC-QUI-01 §3.1.2, p. 10 i p. 12'
      },
      {
        rule_id: 'QUI-B4-ISOM-OPT',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Quiralitat i isomeria òptica',
        description: 'Identificació de centres quirals / carbonis asimètrics i propietats d\'enantiòmers.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['identify_from_given'],
        source_ref: 'SRC-QUI-01 §3.1.2, p. 10 i p. 12'
      },
      {
        rule_id: 'QUI-B4-REACT-TIPO',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Reconeixement de reaccions orgàniques (substitució, addició, eliminació, condensació, hidròlisi, àcid-base)',
        description: 'Identificar el tipus de reacció a partir d\'una equació donada. Exclòs predir productes.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'depth_unspecified',
        difficulty_cap: 'basic',
        assessment_modes: ['recognize_reaction_type'],
        source_ref: 'SRC-QUI-01 §3.2.2, p. 10 i p. 13'
      },
      {
        rule_id: 'QUI-B4-REACT-PRODUCTOS-EXCL',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Predicció de productes en reaccions orgàniques',
        description: 'Predir els productes d\'una reacció orgànica o propietats químiques específiques (§3.2.1).',
        verification_status: 'EXCLUDED_2027',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'SRC-QUI-01 §3.2.1–3.2.2, p. 10 i p. 13'
      },
      {
        rule_id: 'QUI-B4-POLIM-TIPO',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Polimerització per addició i condensació; unitat repetitiva',
        description: 'Identificació de monòmers i unitats repetitives; termoplàstics, termoestables i elastòmers.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['identify_from_given', 'justify'],
        source_ref: 'SRC-QUI-01 §3.3.1, p. 10 i p. 13'
      },
      {
        rule_id: 'QUI-B4-POLIM-CLASIF',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Classificació de polímers',
        description: 'Naturals vs. sintètics, lineals vs. ramificats, reticulats vs. no reticulats, homopolímers vs. copolímers.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['identify_from_given'],
        source_ref: 'SRC-QUI-01 §3.3.2, p. 10 i pp. 13–14'
      },
      {
        rule_id: 'QUI-B4-POLIM-NL6-PHA',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Niló-6 i PHA com a exemples específics',
        description: 'Pendent de confirmar si s\'exigeixen explícitament com a exemples.',
        verification_status: 'PENDING_VERIFICATION',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'Calibratge 2026 (pendent a SRC-QUI-01)'
      },
      {
        rule_id: 'QUI-B4-IR',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Espectroscòpia IR',
        description: 'Interpretació d\'espectres infrarojos amb taula de nombres d\'ona.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['interpret_spectrum_simple'],
        source_ref: 'SRC-QUI-01 §1.1.3, p. 3 i p. 11'
      },
      {
        rule_id: 'QUI-B4-EM',
        node_id: 'QUI-ORGANICA',
        block_id: 'QUI-B4',
        title: 'Espectrometria de masses',
        description: 'Interpretació d\'espectres de masses senzills (pic base i ió molecular).',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['interpret_spectrum_simple'],
        source_ref: 'SRC-QUI-01 §1.1.3, p. 3 i p. 11'
      }
    ]
  },
  {
    block_id: 'QUI-FORM',
    subject: 'QUIMICA',
    order: 5,
    code: 'Formulació',
    title: 'Formulació i nomenclatura (SRC-QUI-03)',
    description: 'Regles oficials d\'IUPAC per a compostos inorgànics i orgànics amb un sol grup funcional.',
    rules: [
      {
        rule_id: 'QUI-FORM-INORG',
        node_id: 'QUI-FORM',
        block_id: 'QUI-FORM',
        title: 'Formulació inorgànica',
        description: 'Òxids, hidrurs, sals binàries, oxoàcids i oxosals segons les recomanacions oficials.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['formulate_name'],
        source_ref: 'SRC-QUI-03'
      },
      {
        rule_id: 'QUI-FORM-ORG',
        node_id: 'QUI-FORM',
        block_id: 'QUI-FORM',
        title: 'Formulació orgànica (un sol grup funcional)',
        description: 'Hidrocarburs alifàtics, benzè, i derivats amb un únic grup funcional principal de la taula oficial.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['formulate_name'],
        source_ref: 'SRC-QUI-03',
        nuance_note: 'La regla d\'un sol grup només restringeix formular i anomenar; no impedeix identificar grups en molècules multifuncionals donades.'
      }
    ]
  },
  {
    block_id: 'QUI-PRAC-SEG',
    subject: 'QUIMICA',
    order: 6,
    code: 'Pràctiques i Suport',
    title: 'Prerequisits de 1r de Batxillerat, Treballs pràctics i Seguretat CLP',
    description: 'Sabers instrumentals de 1r de Batxillerat (suport), treballs pràctics avaluables (2.1–2.4, 2.6) i els 9 pictogrames CLP.',
    rules: [
      {
        rule_id: 'QUI-SUPPORT-1BAT',
        node_id: 'QUI-SUPPORT',
        block_id: 'QUI-PRAC-SEG',
        title: 'Sabers instrumentals de 1r de Batxillerat (mol, gasos ideals, dissolucions)',
        description: 'Estequiometria, ajust de reaccions, P·V = n·R·T i concentració de dissolucions com a suport necessari.',
        verification_status: 'SUPPORT_ONLY',
        scope_condition: 'none',
        assessment_modes: ['compute'],
        source_ref: 'SRC-QUI-01 p. 14',
        nuance_note: 'Material de suport; no és temari independent de 2n. Excloses fórmula empírica, llei de Graham i gasos reals.'
      },
      {
        rule_id: 'QUI-PRAC-INTERP',
        node_id: 'QUI-PRAC',
        block_id: 'QUI-PRAC-SEG',
        title: 'Interpretació i anàlisi de treballs pràctics (2.1, 2.2, 2.3, 2.4, 2.6)',
        description: 'Calor de reacció, cinètica, desplaçament d\'equilibri, volumetries àcid-base, FEM de pila i electròlisi.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['interpret_data', 'justify'],
        source_ref: 'SRC-QUI-01 §4, pp. 14–15'
      },
      {
        rule_id: 'QUI-PRAC-PROC',
        node_id: 'QUI-PRAC',
        block_id: 'QUI-PRAC-SEG',
        title: 'Descripció de procediments experimentals (pràctiques 2.4 i 2.6)',
        description: 'Material, estris i procediment de volumetries àcid-base, preparació de dissolucions, FEM d\'una pila i electròlisi.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify'],
        source_ref: 'SRC-QUI-01 §4, p. 15'
      },
      {
        rule_id: 'QUI-PRAC-25-27-EXCL',
        node_id: 'QUI-PRAC',
        block_id: 'QUI-PRAC-SEG',
        title: 'Pregunta directa com a treball pràctic 2.5 (volumetries redox) i 2.7 (models 3D)',
        description: 'Els treballs experimentals 2.5 i 2.7 no es pregunten de manera directa com a pràctica de laboratori de 2n. Això NO exclou les volumetries redox ni els càlculs estequiomètrics com a saber avaluable de §2.5.2.',
        verification_status: 'EXCLUDED_2027',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'SRC-QUI-01 §4, p. 15'
      },
      {
        rule_id: 'QUI-CLP-SEGURETAT',
        node_id: 'QUI-CLP',
        block_id: 'QUI-PRAC-SEG',
        title: 'Pictogrames CLP (9 símbols) i seguretat química',
        description: 'Significat dels 9 pictogrames de perillositat en forma de rombe i mesures preventives.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['identify_from_given', 'justify'],
        source_ref: 'SRC-QUI-01 §4, pp. 15–16'
      }
    ]
  },

  // --- BIOLOGIA ---
  {
    block_id: 'BIO-B1',
    subject: 'BIOLOGIA',
    order: 1,
    code: 'Bloc 1',
    title: 'Les biomolècules i el metabolisme',
    description: 'Aigua i sals, glúcids, lípids, proteïnes, àcids nucleics; anabolisme, catabolisme, glicòlisi, fermentacions i respiració cel·lular.',
    rules: [
      {
        rule_id: 'BIO-B1',
        node_id: 'BIO-BIOQUIM',
        block_id: 'BIO-B1',
        title: 'Biomolècules i funcions biològiques',
        description: 'Estructura i funció de glúcids, lípids, proteïnes (estructura primària a quaternària, enzims) i àcids nucleics.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify', 'interpret_data'],
        source_ref: 'SRC-BIO-07'
      },
      {
        rule_id: 'BIO-B1-DETALLE',
        node_id: 'BIO-METAB',
        block_id: 'BIO-B1',
        title: 'Vies metabòliques i bioenergètica',
        description: 'Glicòlisi, cicle de Krebs, cadena de transport d\'electrons, fosforilació oxidativa i fotosíntesi (cicle de Calvin).',
        verification_status: 'REFERENCE_2025',
        scope_condition: 'none',
        assessment_modes: ['justify', 'interpret_graph_table_scheme'],
        source_ref: 'SRC-BIO-01',
        nuance_note: 'Detall temàtic de referència no exhaustiu basat en les orientacions de 2025.'
      }
    ]
  },
  {
    block_id: 'BIO-B2',
    subject: 'BIOLOGIA',
    order: 2,
    code: 'Bloc 2',
    title: 'Genètica i cicle cel·lular',
    description: 'Mitosis, meiosi, regulació del cicle, mutacions, genètica mendeliana i expressió gènica (transcripció i traducció).',
    rules: [
      {
        rule_id: 'BIO-B2',
        node_id: 'BIO-GENET',
        block_id: 'BIO-B2',
        title: 'Cicle cel·lular i mecanismes hereditaris',
        description: 'Fases del cicle cel·lular, regulació, divisió mitòtica i meiòtica, i variabilitat genètica.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify', 'compute_small_numeric'],
        source_ref: 'SRC-BIO-07'
      },
      {
        rule_id: 'BIO-B2-DETALLE',
        node_id: 'BIO-EXPRESSIO',
        block_id: 'BIO-B2',
        title: 'Expressió gènica i mutacions',
        description: 'Replicació del DNA, transcripció, codi genètic i síntesi de proteïnes; tipus de mutacions i efectes fenotípics.',
        verification_status: 'REFERENCE_2025',
        scope_condition: 'none',
        assessment_modes: ['justify', 'detect_errors'],
        source_ref: 'SRC-BIO-01'
      }
    ]
  },
  {
    block_id: 'BIO-B3',
    subject: 'BIOLOGIA',
    order: 3,
    code: 'Bloc 3',
    title: 'Els microorganismes i les formes acel·lulars',
    description: 'Procariotes, virus, bacteris Gram positius i negatius, i transferència genètica.',
    rules: [
      {
        rule_id: 'BIO-B3',
        node_id: 'BIO-MICRO',
        block_id: 'BIO-B3',
        title: 'Microbiologia i entitats acel·lulars',
        description: 'Estructura bacteriana, càpsides víriques, cicle lític i lisogènic, i tinció de Gram.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify', 'identify_from_given'],
        source_ref: 'SRC-BIO-07'
      },
      {
        rule_id: 'BIO-B3-VIROIDES-RNA',
        node_id: 'BIO-MICRO',
        block_id: 'BIO-B3',
        title: 'Entitats de RNA circular i obeliscos',
        description: 'Contingut vist només en calibratge 2026 (pendent de localització específica per a 2027).',
        verification_status: 'PENDING_VERIFICATION',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'SRC-BIO-06 (calibratge)'
      }
    ]
  },
  {
    block_id: 'BIO-B4',
    subject: 'BIOLOGIA',
    order: 4,
    code: 'Bloc 4',
    title: 'Immunologia',
    description: 'Immunitat innata i adaptativa, antígens, anticossos, limfòcits T i B, vacunes i memòria immunitària.',
    rules: [
      {
        rule_id: 'BIO-B4',
        node_id: 'BIO-IMMUNO',
        block_id: 'BIO-B4',
        title: 'Sistema immunitari i resposta defensiva',
        description: 'Resposta inflamatòria, selecció clonal de limfòcits, producció d\'anticossos i diferències entre immunitat activa i passiva.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify', 'comment_scientific_text'],
        source_ref: 'SRC-BIO-07'
      },
      {
        rule_id: 'BIO-B4-MASTOCITOS-HISTAMINA',
        node_id: 'BIO-IMMUNO',
        block_id: 'BIO-B4',
        title: 'Mastòcits i histamina (detall)',
        description: 'Detall vist en calibratge 2026; pendent de confirmació específica.',
        verification_status: 'PENDING_VERIFICATION',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'SRC-BIO-06 (calibratge)'
      },
      {
        rule_id: 'BIO-B4-VACUNAS-MRNA',
        node_id: 'BIO-IMMUNO',
        block_id: 'BIO-B4',
        title: 'Vacunes d\'mRNA',
        description: 'Contingut vist en calibratge 2026; pendent de confirmació específica.',
        verification_status: 'PENDING_VERIFICATION',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'SRC-BIO-05 (calibratge)'
      }
    ]
  },
  {
    block_id: 'BIO-B5',
    subject: 'BIOLOGIA',
    order: 5,
    code: 'Bloc 5',
    title: 'Biotecnologia',
    description: 'Enginyeria genètica, clonació molecular, enzims de restricció, PCR i aplicacions sanitàries.',
    rules: [
      {
        rule_id: 'BIO-B5',
        node_id: 'BIO-BIOTECH',
        block_id: 'BIO-B5',
        title: 'Tècniques de biotecnologia molecular',
        description: 'Mecanismes de recombinació artificial, vectors de clonació i anàlisi de fragments de DNA.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['interpret_experimental_results', 'design_experiment'],
        source_ref: 'SRC-BIO-07'
      },
      {
        rule_id: 'BIO-B5-RTQPCR',
        node_id: 'BIO-BIOTECH',
        block_id: 'BIO-B5',
        title: 'RT-qPCR (retrotranscripció)',
        description: 'Contingut vist en calibratge 2026; pendent de confirmació específica.',
        verification_status: 'PENDING_VERIFICATION',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'SRC-BIO-06 (calibratge)'
      },
      {
        rule_id: 'BIO-B5-PHA',
        node_id: 'BIO-BIOTECH',
        block_id: 'BIO-B5',
        title: 'Bioplàstics microbians (PHA)',
        description: 'Contingut vist en calibratge 2026; pendent de confirmació específica.',
        verification_status: 'PENDING_VERIFICATION',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'SRC-BIO-05 (calibratge)'
      }
    ]
  },
  {
    block_id: 'BIO-B6',
    subject: 'BIOLOGIA',
    order: 6,
    code: 'Bloc 6',
    title: 'Evolució',
    description: 'Teories evolutives, selecció natural, neodarwinisme, especiació i genètica de poblacions.',
    rules: [
      {
        rule_id: 'BIO-B6',
        node_id: 'BIO-EVOL',
        block_id: 'BIO-B6',
        title: 'Mecanismes evolutius i filogènia',
        description: 'Pressió selectiva, adaptació biològica, deriva genètica i anàlisi d\'arbres filogenètics.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'none',
        assessment_modes: ['justify', 'comment_scientific_text'],
        source_ref: 'SRC-BIO-07'
      }
    ]
  },
  {
    block_id: 'BIO-B7',
    subject: 'BIOLOGIA',
    order: 7,
    code: 'Bloc 7',
    title: 'Disseny experimental i procediments transversals',
    description: 'Procediments científics transversals confirmats oficialment a la fitxa SRC-BIO-07.',
    rules: [
      {
        rule_id: 'BIO-X-PEDIGRI',
        node_id: 'BIO-PROC',
        block_id: 'BIO-B7',
        title: 'Interpretació i elaboració de pedigrís',
        description: 'Arbres genealògics, determinació del patró d\'herència (autosòmica, lligada al sexe, recessiva/dominant) i probabilitats.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'depth_unspecified',
        difficulty_cap: 'basic',
        assessment_modes: ['interpret_pedigree', 'build_pedigree'],
        source_ref: 'SRC-BIO-07',
        nuance_note: 'Dificultat delimitada com a política conservadora interna (tope bàsic).'
      },
      {
        rule_id: 'BIO-X-CLAVES',
        node_id: 'BIO-PROC',
        block_id: 'BIO-B7',
        title: 'Ús de claus dicotòmiques',
        description: 'Identificació d\'espècies o estructures biològiques seguint passos dicotòmics basats en caràcters observables.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'depth_unspecified',
        difficulty_cap: 'basic',
        assessment_modes: ['use_dichotomous_key'],
        source_ref: 'SRC-BIO-07'
      },
      {
        rule_id: 'BIO-X-GRAFICOS',
        node_id: 'BIO-PROC',
        block_id: 'BIO-B7',
        title: 'Interpretació de gràfics, taules i esquemes',
        description: 'Extracció de variables dependents i independents i anàlisi de tendències en representacions científiques.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'depth_unspecified',
        difficulty_cap: 'basic',
        assessment_modes: ['interpret_graph_table_scheme', 'build_graph_table_scheme'],
        source_ref: 'SRC-BIO-07'
      },
      {
        rule_id: 'BIO-X-RESULTADOS',
        node_id: 'BIO-PROC',
        block_id: 'BIO-B7',
        title: 'Interpretació de resultats i disseny experimental',
        description: 'Identificació de grup control, control de variables, hipòtesi de partida i conclusions científiques vàlides.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'depth_unspecified',
        difficulty_cap: 'basic',
        assessment_modes: ['interpret_experimental_results', 'design_experiment'],
        source_ref: 'SRC-BIO-07'
      },
      {
        rule_id: 'BIO-X-DISENO',
        node_id: 'BIO-PROC',
        block_id: 'BIO-B7',
        title: 'Disseny experimental',
        description: 'Elaboració de dissenys experimentals bàsics, formulació d\'hipòtesis, variables i controls.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'depth_unspecified',
        difficulty_cap: 'basic',
        assessment_modes: ['design_experiment'],
        source_ref: 'SRC-BIO-07'
      },
      {
        rule_id: 'BIO-X-TEXTOS',
        node_id: 'BIO-PROC',
        block_id: 'BIO-B7',
        title: 'Competència comunicativa i detecció d\'errades',
        description: 'Comentar, interpretar i redactar textos científics, i detectar errades en textos i esquemes.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'depth_unspecified',
        difficulty_cap: 'basic',
        assessment_modes: ['comment_scientific_text', 'detect_errors'],
        source_ref: 'SRC-BIO-07'
      },
      {
        rule_id: 'BIO-X-CALCULOS',
        node_id: 'BIO-PROC',
        block_id: 'BIO-B7',
        title: 'Petits càlculs numèrics',
        description: 'Càlculs numèrics senzills per a la resolució de problemes i micrografies.',
        verification_status: 'CONFIRMED_2027',
        scope_condition: 'depth_unspecified',
        difficulty_cap: 'basic',
        assessment_modes: ['compute_small_numeric'],
        source_ref: 'SRC-BIO-07'
      }
    ]
  },

  // --- MATEMÀTIQUES (SUPORT) ---
  {
    block_id: 'MAT-SUPORT',
    subject: 'MATEMATIQUES',
    order: 1,
    code: 'Suport',
    title: 'Matemàtiques aplicades a les ciències (Materia de suport)',
    description: 'Eines de càlcul, àlgebra bàsica i interpretació gràfica per a Química i Biologia. Fonts oficials pendents de registre formal (SUB-03).',
    rules: [
      {
        rule_id: 'MAT-PENDENT-FONTS',
        node_id: 'MAT-NODES',
        block_id: 'MAT-SUPORT',
        title: 'Materia de suport — Pendent de fonts oficials',
        description: 'Matemàtiques és una matèria aprovada com a prioritat secundària de suport, però el paquet actual no té fonts oficials registrades (SUB-03). No es defineix temari oficial en aquesta versió.',
        verification_status: 'PENDING_VERIFICATION',
        scope_condition: 'none',
        assessment_modes: [],
        source_ref: 'SUB-03 (Pendent de registre documental)',
        nuance_note: 'No s\'inventen continguts matemàtics fins a disposar de les fonts oficials de les PAU.'
      }
    ]
  }
];
