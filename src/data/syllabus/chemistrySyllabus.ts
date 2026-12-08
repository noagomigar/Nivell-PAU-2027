import { SyllabusBlock } from '../../types';

const QUI_01_URL =
  'https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/quimica/02_PAU27_Quimica_Orientacions.pdf';
const QUI_03_URL =
  'https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/quimica/02_PAU27_Quimica_Indicacions_formulacio_inorganicaiorganica.pdf';

export const CHEMISTRY_SYLLABUS_BLOCKS: SyllabusBlock[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // APARTAT 1. ENLLAÇ QUÍMIC I ESTRUCTURA DE LA MATÈRIA (1.1 – 1.4)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    block_id: 'QUI-B1',
    subject: 'QUIMICA',
    order: 1,
    code: 'Apartat 1',
    title: 'Enllaç químic i estructura de la matèria',
    description:
      'Apartat oficial 1 (subapartats 1.1 a 1.4): espectres atòmics i tècniques espectroscòpiques, principis quàntics, taula periòdica i propietats dels àtoms, enllaç químic i forces intermoleculars.',
    verification_status: 'CONFIRMED_2027',
    section_kind: 'official_part',
    topics: [
      {
        topic_id: 'QUI-T1.1',
        block_id: 'QUI-B1',
        subject: 'QUIMICA',
        code: '1.1',
        title: 'Espectres atòmics i tècniques espectroscòpiques',
        description:
          'Evidència experimental dels espectres discontinus, energia del fotó i espectroscòpia IR i d’espectrometria de masses.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-1.1.1',
            topic_id: 'QUI-T1.1',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.1.1',
            title: 'Caracterització dels espectres atòmics i revisió del model atòmic',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-FOTON'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.1.1, p. 3',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Comprendre per què els espectres atòmics són discontinus (de línies) i no continus.',
              'Relacionar aquesta evidència experimental amb la necessitat d’abandonar el model clàssic de Rutherford.',
            ],
            key_concepts: [
              'Espectre continu vs. espectre discontinu de línies',
              'Quantització de l’energia electrònica',
              'Transicions entre nivells energètics',
            ],
            theory_summary:
              'Quan un gas atòmic s’excita, només emet o absorbeix determinades freqüències de llum molt concretes (espectre de línies). Aquesta discontinuïtat demostra que els electrons dins l’àtom no poden tenir qualsevol energia, sinó només valors discrets o quantitzats.',
            theory_sections: [
              {
                title: '1. Espectre continu vs. espectre atòmic discontinu',
                body: 'Quan la llum blanca (d’un sòlid incandescent o del Sol) travessa un prisma, es descompon en un espectre continu on apareixen totes les longituds d’ona del visible sense interrupcions. En canvi, si excitem un gas format per àtoms aïllats (com hidrogen, heli o vapor de sodi) mitjançant calor o una descàrrega elèctrica, la llum emesa només conté certes línies de colors separades per zones fosques: és un espectre atòmic discontinu o de línies.\n\nCada element químic posseeix un espectre de línies únic i característic, com una empremta digital atòmica, perquè depèn de la separació concreta entre els seus nivells d’energia.',
              },
              {
                title: '2. Per què falla el model clàssic de Rutherford?',
                body: 'Al model planetari de Rutherford, els electrons giraven al voltant del nucli en òrbites circulars seguint les lleis de l’electromagnetisme clàssic. Segons aquesta física clàssica:\n• Una càrrega elèctrica accelerada (com un electró en moviment circular) hauria d’emetre energia electromagnètica de forma contínua.\n• Aquesta pèrdua constant d’energia faria que l’electró descrigués una espiral i caigués sobre el nucli en una fracció de segon (col·lapse atòmic).\n• A més, en perdre energia contínuament, hauria d’emetre un espectre continu, mai línies discretes.\n\nL’estabilitat real dels àtoms i la naturalesa discontínua dels espectres obliguen a abandonar la física clàssica i introduir la quantització de l’energia.',
              },
              {
                title: '3. Quantització de l’energia i salts electrònics',
                body: 'La discontinuïtat espectral demostra que dins l’àtom els electrons només poden ocupar nivells d’energia permesos i ben definits (estats estacionaris), sense poder existir en energies intermèdies. Un àtom només intercanvia energia amb la radiació quan un electró realitza una transició (salt) entre dos nivells d’energia E₁ i E₂, absorbint o emetent un fotó d’energia exacta ΔE = |E₂ − E₁|.',
              },
              {
                title: '4. Nota oficial sobre contingut no avaluable (SRC-QUI-01)',
                body: 'D’acord amb SRC-QUI-01 (p. 3), no és avaluable a la PAU 2027 l’argumentació de la rellevància de l’espectroscòpia en el context purament històric del desenvolupament del model atòmic; el focus avaluable és la interpretació física de la discontinuïtat i la quantització.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.1.1-COMP',
                title: 'Comparació: Model clàssic de Rutherford vs. evidència dels espectres',
                kind: 'table',
                description: 'Contrast entre les prediccions clàssiques i els fets experimentals.',
                didactic_purpose: 'Justificar per què els espectres discontinus invaliden el model planetari clàssic.',
                alt_text: 'Taula comparativa entre les prediccions del model de Rutherford i l’observació experimental dels espectres discontinus.',
                table_headers: ['Aspecte', 'Predicció clàssica (Rutherford)', 'Evidència experimental'],
                table_rows: [
                  ['Estabilitat de l’àtom', 'Inestable: l’electró perdria energia i cauria al nucli', 'Àtoms estables indefinidament'],
                  ['Tipus d’espectre', 'Espectre continu (totes les freqüències)', 'Espectre discontinu de línies discretes'],
                  ['Energia de l’electró', 'Qualsevol valor continu possible', 'Només valors discrets (quantitzats)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.1.1, p. 3',
              },
              {
                resource_id: 'VIS-QUI-1.1.1-DIAG',
                title: 'Esquema conceptual de la quantització',
                kind: 'schema',
                description: 'Connexió lògica entre observació espectral i quantització energètica.',
                didactic_purpose: 'Connexió lògica entre observació espectral i quantització energètica.',
                alt_text: 'Esquema visual: Esquema conceptual de la quantització.',
                summary_points: [
                  'Espectre de línies discret → Només s’emeten/absorbeixen certes freqüències ν concretes.',
                  'Com que E = h·ν → Només s’intercanvien paquets discrets d’energia.',
                  'Conclusió → Els nivells d’energia electrònica dins l’àtom estan quantitzats.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.1.1, p. 3',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.1.1-01',
                title: 'Espectres discontinus i fracàs clàssic (1.1.1 · #1)',
                statement:
                  'Explica per què el fet que el gas hidrogen excitat emeti un espectre format únicament per unes poques línies de colors definides contradiu el model atòmic clàssic de Rutherford.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Comprendre per què els espectres atòmics són discontinus i no continus.',
                rule_id: 'QUI-B1-FOTON',
                correct_answer:
                  'Segons la física clàssica, un electró orbitant hauria d’emetre radiació contínuament, produint un espectre continu i caient sobre el nucli; l’espectre de línies demostra que l’energia està quantitzada en nivells discrets.',
                step_by_step_solution: [
                  '1. Al model clàssic, qualsevol càrrega accelerada emet energia de manera contínua.',
                  '2. Això generaria un espectre continu (tots els colors) i col·lapsaria l’àtom.',
                  '3. L’observació de línies discretes demostra que els electrons només poden tenir energies quantitzades i només emeten quan salten entre nivells.',
                ],
                rubric: ['Esmenta l’emissió contínua i col·lapse en Rutherford (0,5 p).', 'Relaciona les línies discretes amb nivells quantitzats (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.1.1-02',
                title: 'Identificació d’elements per espectres (1.1.1 · #2)',
                statement:
                  'Per què dues mostres gasoses d’elements diferents (per exemple, heli i neó) presenten espectres de línies amb colors i posicions diferents?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar la discontinuïtat espectral amb l’estructura energètica pròpia de cada àtom.',
                rule_id: 'QUI-B1-FOTON',
                correct_answer:
                  'Perquè cada element té una càrrega nuclear i un nombre d’electrons diferents, cosa que origina nivells energètics propis i diferències d’energia (ΔE) exclusives per a cada element.',
                step_by_step_solution: [
                  '1. Les línies corresponen a transicions entre nivells d’energia concrets (ΔE = h·ν).',
                  '2. Cada element té un conjunt únic de nivells energètics per la seva configuració i càrrega nuclear.',
                  '3. Per això l’espectre actua com una empremta digital característica de cada element.',
                ],
                rubric: ['Relaciona cada línia amb ΔE entre nivells (0,5 p).', 'Explica que els nivells són únics per a cada element (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.1.1-03',
                title: 'Espectre continu vs. espectre de línies (1.1.1 · #3)',
                statement:
                  'Indica quina diferència experimental hi ha entre l’espectre obtingut amb un filament incandescent de tungstè i l’obtingut amb una làmpada de vapor de sodi, i explica’n la causa.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Comprendre per què els espectres atòmics són discontinus i no continus.',
                rule_id: 'QUI-B1-FOTON',
                correct_answer:
                  'El filament sòlid emet un espectre continu (totes les longituds d’ona del visible per interaccions entre infinitat d’àtoms propers), mentre que el vapor de sodi (àtoms aïllats) emet un espectre discontinu de línies discretes.',
                step_by_step_solution: [
                  '1. En un sòlid incandescent els àtoms interaccionen fortament formant bandes contínues d’energia.',
                  '2. En un gas atòmic a baixa pressió els àtoms estan aïllats i les transicions ocorren només entre nivells discrets.',
                ],
                rubric: ['Identifica espectre continu en el filament i discontinu en el vapor (0,5 p).', 'Justifica per àtoms aïllats i nivells discrets (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.1.1-04',
                title: 'Transició impossible en un àtom quantitzat (1.1.1 · #4)',
                statement:
                  'En un àtom hipotètic, els tres primers nivells energètics tenen energies E₁ = −10,0 eV, E₂ = −4,0 eV i E₃ = −1,5 eV. Pot aquest àtom, estant al nivell fonamental E₁, absorbir un fotó de 5,0 eV? Raona la resposta.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Aplicar la quantització de l’energia a les transicions electròniques.',
                rule_id: 'QUI-B1-FOTON',
                correct_answer:
                  'No, perquè el salt mínim des de E₁ és fins a E₂ i requereix ΔE = E₂ − E₁ = 6,0 eV (i fins a E₃, 8,5 eV). Un fotó de 5,0 eV deixaria l’electró en una energia prohibida.',
                step_by_step_solution: [
                  '1. Calculem les diferències d’energia des de E₁: ΔE₁→₂ = −4,0 − (−10,0) = 6,0 eV; ΔE₁→₃ = −1,5 − (−10,0) = 8,5 eV.',
                  '2. Com que 5,0 eV no coincideix amb cap ΔE permesa, el fotó no pot ser absorbit.',
                ],
                rubric: ['Calcula ΔE₁→₂ = 6,0 eV (0,5 p).', 'Conclou que no s’absorbeix per quantització (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-111-01',
              'CARD-QUI-111-02',
              'CARD-QUI-111-03',
              'CARD-QUI-111-04',
              'CARD-QUI-111-05',
            ],
            prerequisites: ['QUI-PRAC-1.1'],
            related_subtopics: ['QUI-1.1.2', 'QUI-1.2.1'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.1.2',
            topic_id: 'QUI-T1.1',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.1.2',
            title: 'Espectres d’emissió i absorció, radiació electromagnètica i energia del fotó',
            verification_status: 'CONFIRMED_2027',
            scope_condition: 'partial',
            rule_ids: ['QUI-B1-FOTON'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.1.2, p. 3 i Precisions p. 11',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Relacionar l’energia d’un fotó amb la freqüència, la longitud d’ona i el nombre d’ona.',
              'Interpretar espectres d’emissió i absorció i la seva utilitat per identificar elements (p. ex. a l’Univers).',
              'Distingir entre nivells d’energia moleculars electrònics i vibracionals.',
            ],
            key_concepts: [
              'Radiació electromagnètica (c = λ·ν)',
              'Energia del fotó (E = h·ν = h·c/λ = h·c·ν̄)',
              'Espectre d’emissió vs. d’absorció',
              'Nivells electrònics i nivells vibracionals',
            ],
            theory_summary:
              'La radiació electromagnètica es propaga a la velocitat de la llum (c = λ·ν) i transporta energia en paquets anomenats fotons: E = h·ν = h·c/λ. Quan un electró passa d’un nivell superior a un d’inferior emet un fotó (línia d’emissió); quan absorbeix un fotó exactament igual a la diferència d’energia, salta a un nivell superior (línia d’absorció).',
            theory_sections: [
              {
                title: '1. Paràmetres ondulatoris i energia del fotó',
                body: 'La radiació electromagnètica es descriu mitjançant la longitud d’ona λ (distància entre dues crestes, en m o nm, on 1 nm = 10⁻⁹ m), la freqüència ν (oscil·lacions per segon, en Hz = s⁻¹) i el nombre d’ona ν̄ = 1/λ (habitual en cm⁻¹ en espectroscòpia IR, on 1 cm⁻¹ = 100 m⁻¹).\n\nTotes les ones electromagnètiques viatgen al buit a la velocitat de la llum (c ≈ 3,00×10⁸ m·s⁻¹):\n• c = λ · ν  →  λ i ν són inversament proporcionals.\n• Energia d’un fotó (equació de Planck): E = h · ν = h · c / λ = h · c · ν̄\n  on h = 6,626×10⁻³⁴ J·s és la constant de Planck.\n• Per expressar l’energia en kJ·mol⁻¹ (per a 1 mol de fotons), multipliquem E per la constant d’Avogadro (N_A = 6,022×10²³ mol⁻¹) i dividim per 1.000.',
              },
              {
                title: '2. Espectre d’emissió vs. espectre d’absorció',
                body: '• Espectre d’emissió: un gas excitat té electrons en nivells alts que baixen a nivells inferiors emetent fotons. S’observen línies brillants sobre un fons negre.\n• Espectre d’absorció: un gas fred travessat per llum blanca absorbeix únicament els fotons amb energia exactament igual a ΔE de les seves transicions possibles. S’observen línies negres sobre un fons continu de colors.\n\nPer a un mateix element, les línies fosques de l’espectre d’absorció coincideixen exactament en longitud d’ona amb línies brillants del seu espectre d’emissió. Això permet identificar la composició química d’estrelles i atmosferes planetàries.',
              },
              {
                title: '3. Nivells electrònics i nivells vibracionals',
                body: 'Dins d’una molècula coexisteixen diferents escales energètiques quantitzades:\n• Nivells electrònics: associats als orbitals dels electrons; els salts requereixen energies elevades (radiació ultraviolada o visible).\n• Nivells vibracionals: associats a l’estirament i flexió dels enllaços covalents; tenen separacions d’energia menors i s’exciten amb radiació infraroja (base de l’espectroscòpia IR).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.1.2-FORM',
                title: 'Formulari i conversions de radiació electromagnètica',
                kind: 'table',
                description: 'Equacions fonamentals i unitats SI per als càlculs d’energia del fotó.',
                didactic_purpose: 'Evitar errors d’unitats entre nm, cm⁻¹, J i kJ·mol⁻¹.',
                alt_text: 'Taula amb les fórmules c = λ·ν, E = h·ν, E = h·c/λ, E = h·c·ν̄ i factors de conversió.',
                table_headers: ['Magnitud / Fórmula', 'Equació', 'Unitats SI i conversions'],
                table_rows: [
                  ['Relació ona', 'c = λ · ν', 'c = 3,00×10⁸ m·s⁻¹; 1 nm = 10⁻⁹ m; 1 Hz = 1 s⁻¹'],
                  ['Energia (1 fotó)', 'E = h · ν = h · c / λ', 'h = 6,626×10⁻³⁴ J·s; E en joules (J)'],
                  ['Amb nombre d’ona', 'ν̄ = 1 / λ  →  E = h · c · ν̄', '1 cm⁻¹ = 100 m⁻¹ (multiplicar cm⁻¹ per 100)'],
                  ['Energia molar', 'E_mol = E · N_A', 'N_A = 6,022×10²³ mol⁻¹; 1 kJ = 10³ J'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.1.2, p. 3 i p. 11',
              },
              {
                resource_id: 'VIS-QUI-1.1.2-TRANS',
                title: 'Emissió vs. Absorció de fotons',
                kind: 'schema',
                description: 'Comparació del sentit de la transició electrònica i l’aspecte de l’espectre.',
                didactic_purpose: 'Comparació del sentit de la transició electrònica i l’aspecte de l’espectre.',
                alt_text: 'Esquema visual: Emissió vs. Absorció de fotons.',
                summary_points: [
                  'Emissió: nivell superior (E₂) → nivell inferior (E₁) + fotó emès → línies brillants sobre fons fosc.',
                  'Absorció: nivell inferior (E₁) + fotó absorbit → nivell superior (E₂) → línies fosques sobre fons continu.',
                  'En tots dos casos: ΔE = |E₂ − E₁| = h·ν = h·c/λ.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.1.2, p. 3',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.1.2-01',
                title: 'Càlcul d’energia d’una transició atòmica',
                rule_id: 'QUI-B1-FOTON',
                statement:
                  'Una línia d’emissió característica del sodi té una longitud d’ona de 589 nm. Calcula la freqüència d’aquesta radiació i l’energia (en J i en kJ·mol⁻¹) d’un fotó emès. (Dades: h = 6,626×10⁻³⁴ J·s; c = 3,00×10⁸ m·s⁻¹; N_A = 6,022×10²³ mol⁻¹).',
                is_original_pau_style: true,
                difficulty: 'basic',
                assessment_mode: 'compute',
                step_by_step_solution: [
                  '1. Convertim la longitud d’ona al Sistema Internacional: λ = 589 nm = 589 × 10⁻⁹ m = 5,89 × 10⁻⁷ m.',
                  '2. Calculem la freqüència amb c = λ·ν: ν = c / λ = (3,00 × 10⁸ m·s⁻¹) / (5,89 × 10⁻⁷ m) = 5,09 × 10¹⁴ s⁻¹ (Hz).',
                  '3. Calculem l’energia d’un fotó: E = h·ν = 6,626 × 10⁻³⁴ J·s × 5,09 × 10¹⁴ s⁻¹ = 3,37 × 10⁻¹⁹ J.',
                  '4. Per a un mol de fotons: E_mol = 3,37 × 10⁻¹⁹ J × 6,022 × 10²³ mol⁻¹ = 2,03 × 10⁵ J·mol⁻¹ = 203 kJ·mol⁻¹.',
                ],
                rubric: [
                  'Conversió correcta de nm a m.',
                  'Aplicació correcta de c = λ·ν i E = h·ν amb unitats.',
                ],
              },
              {
                exercise_id: 'EX-QUI-1.1.2-02',
                title: 'Energia a partir del nombre d’ona en IR (1.1.2 · #2)',
                statement:
                  'Un enllaç C=O absorbeix radiació infraroja a un nombre d’ona de ν̄ = 1715 cm⁻¹. Calcula la longitud d’ona en µm, la freqüència en Hz i l’energia d’un fotó en joules.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar l’energia d’un fotó amb la freqüència, la longitud d’ona i el nombre d’ona.',
                rule_id: 'QUI-B1-FOTON',
                correct_answer:
                  'λ = 5,83 µm; ν = 5,145×10¹³ Hz; E = 3,41×10⁻²⁰ J.',
                step_by_step_solution: [
                  '1. Passem ν̄ a m⁻¹: 1715 cm⁻¹ × 100 cm/m = 1,715 × 10⁵ m⁻¹.',
                  '2. λ = 1 / ν̄ = 1 / (1,715 × 10⁵ m⁻¹) = 5,83 × 10⁻⁶ m = 5,83 µm.',
                  '3. ν = c · ν̄ = (3,00 × 10⁸ m·s⁻¹) × (1,715 × 10⁵ m⁻¹) = 5,145 × 10¹³ Hz.',
                  '4. E = h · ν = 6,626 × 10⁻³⁴ J·s × 5,145 × 10¹³ s⁻¹ = 3,41 × 10⁻²⁰ J.',
                ],
                rubric: ['Conversió de cm⁻¹ a m⁻¹ (0,3 p).', 'Càlcul de λ i ν (0,35 p).', 'Càlcul d’E (0,35 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.1.2-03',
                title: 'Identificació d’elements en una estrella (1.1.2 · #3)',
                statement:
                  'En l’espectre de la llum procedent d’una estrella s’observen línies fosques a 656 nm i 486 nm que coincideixen amb dues línies brillants de l’espectre d’emissió de l’hidrogen al laboratori.\na) Quin tipus d’espectre és el de l’estrella (emissió o absorció) i per què apareixen aquestes línies fosques?\nb) Quina de les dues línies correspon a una transició de major energia?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Interpretar espectres d’emissió i absorció i la seva utilitat per identificar elements.',
                rule_id: 'QUI-B1-FOTON',
                correct_answer:
                  'a) Espectre d’absorció: els àtoms d’hidrogen freds de l’atmosfera de l’estrella absorbeixen els fotons de 656 nm i 486 nm procedents de l’interior. b) La de 486 nm, perquè a menor longitud d’ona correspon major energia (E = h·c/λ).',
                step_by_step_solution: [
                  '1. Línies fosques sobre fons continu indiquen un espectre d’absorció produït pel gas exterior de l’estrella.',
                  '2. Com que E = h·c/λ, la radiació de menor λ (486 nm < 656 nm) transporta més energia.',
                ],
                rubric: ['Identifica espectre d’absorció i mecanisme (0,6 p).', 'Justifica 486 nm per E ∝ 1/λ (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.1.2-04',
                title: 'Nivells electrònics vs. vibracionals (1.1.2 · #4)',
                statement:
                  'Compara l’ordre de magnitud energètic d’una transició entre nivells electrònics i una transició entre nivells vibracionals en una molècula, i indica quina regió de l’espectre electromagnètic s’associa a cadascuna.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Distingir entre nivells d’energia moleculars electrònics i vibracionals.',
                rule_id: 'QUI-B1-FOTON',
                correct_answer:
                  'Les transicions electròniques impliquen salts d’energia més grans (radiació UV-visible), mentre que les vibracionals impliquen salts energètics menors associats a vibracions d’enllaç (radiació infraroja, IR).',
                step_by_step_solution: [
                  '1. Els nivells electrònics estan separats per energies de l’ordre de centenars de kJ/mol → regió UV-visible.',
                  '2. Els nivells vibracionals estan separats per energies molt menors (desenes de kJ/mol) → regió infraroja (IR).',
                ],
                rubric: ['Ordena correctament les energies (0,5 p).', 'Associa UV-visible a electròniques i IR a vibracionals (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.1.2-05',
                title: 'Càlcul de longitud d’ona a partir de l’energia molar (1.1.2 · #5)',
                statement:
                  'Una transició atòmica requereix 302 kJ·mol⁻¹. Determina la longitud d’ona (en nm) dels fotons absorbits en aquesta transició.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar l’energia d’un fotó amb la freqüència i la longitud d’ona.',
                rule_id: 'QUI-B1-FOTON',
                correct_answer: 'λ = 396 nm.',
                step_by_step_solution: [
                  '1. Energia d’un sol fotó: E = (302 × 10³ J·mol⁻¹) / (6,022 × 10²³ mol⁻¹) = 5,015 × 10⁻¹⁹ J.',
                  '2. Despejem λ de E = h·c/λ: λ = h·c / E = (6,626×10⁻³⁴ × 3,00×10⁸) / (5,015×10⁻¹⁹) = 3,96 × 10⁻⁷ m = 396 nm.',
                ],
                rubric: ['Divisió correcta per N_A i pas a J (0,4 p).', 'Càlcul de λ en m i conversió a nm (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-112-01',
              'CARD-QUI-112-02',
              'CARD-QUI-112-03',
              'CARD-QUI-112-04',
              'CARD-QUI-112-05',
            ],
            prerequisites: ['QUI-1.1.1'],
            related_subtopics: ['QUI-1.1.3', 'QUI-1.2.1'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.1.3',
            topic_id: 'QUI-T1.1',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.1.3',
            title: 'Tècniques espectroscòpiques: Infraroig (IR) i Espectrometria de masses (EM)',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B4-ESPECTROSCOPIA', 'QUI-B4-IR', 'QUI-B4-EM'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.1.3, p. 3 i Precisions p. 11',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Explicar el fonament de l’espectroscòpia IR (absorció per vibració d’enllaços) i de l’espectrometria de masses (ionització i relació m/z).',
              'Interpretar espectres IR senzills amb taula d’intervals de nombre d’ona (cm⁻¹) per identificar o descartar grups funcionals.',
              'Identificar l’ió molecular (M⁺) i el pic base en espectres de masses senzills.',
            ],
            key_concepts: [
              'Espectroscòpia IR (nombre d’ona en cm⁻¹, transmitància)',
              'Bandes característiques (O–H, N–H, C=O, C–H)',
              'Espectrometria de masses (m/z, pic base, ió molecular)',
              'Exclusió expressa: UV-visible i RMN NO entren',
            ],
            theory_summary:
              'L’espectroscòpia infraroja (IR) mesura l’absorció de radiació IR associada a les vibracions d’enllaços covalents; cada grup funcional absorbeix en un interval característic de cm⁻¹. L’espectrometria de masses (EM) ionitza la molècula i separa els fragments segons la seva relació massa/càrrega (m/z), permetent determinar la massa molar a partir del pic de l’ió molecular.',
            theory_sections: [
              {
                title: '1. Fonament i lectura d’un espectre infraroig (IR)',
                body: 'La radiació infraroja té l’energia adequada per fer vibrar (estirar o doblegar) els enllaços covalents d’una molècula, sempre que la vibració provoqui un canvi en el moment dipolar. Com més fort és l’enllaç (triple > doble > simple) i més lleugers els àtoms (com O–H o C–H), major és la freqüència de vibració (nombre d’ona ν̄ en cm⁻¹).\n\nEn un espectre IR:\n• L’eix X mostra el nombre d’ona ν̄ (cm⁻¹, habitualment de 4000 a 400 cm⁻¹).\n• L’eix Y mostra la transmitància (%): les bandes d’absorció apareixen com a pics apuntant cap avall.\n• A les PAU sempre es facilita la taula d’intervals: fixa’t especialment en l’O–H d’alcohol (banda ampla ~3200–3600 cm⁻¹), l’O–H d’àcid carboxílic (banda molt ampla ~2500–3300 cm⁻¹), l’N–H (~3300–3500 cm⁻¹) i el pic intens i estret de C=O (~1680–1750 cm⁻¹).',
              },
              {
                title: '2. Espectrometria de masses (EM): ió molecular i pic base',
                body: 'L’espectrometria de masses no és una tècnica d’absorció de llum: la mostra es vaporitza, es bombardeja amb electrons d’alta energia (ionització) i es fragmenta en cations. Un camp elèctric/magnètic accelera i separa els ions segons la seva relació massa/càrrega (m/z).\n\nConceptes clau d’un espectre de masses:\n• Ió molecular (M⁺): la molècula sencera que ha perdut un electró (M → M⁺ + e⁻). El seu valor m/z coincideix amb la massa molar de la substància (sense tenir en compte petits pics isotòpics M+1 deguts al ¹³C).\n• Pic base: el pic més intens (100 % d’abundància relativa), que correspon al fragment més estable.\n• Pics de fragmentació: ajuden a confirmar l’estructura (p. ex. pèrdua de −CH₃ equival a M − 15; pèrdua d’−OH a M − 17).',
              },
              {
                title: '3. Exclusió oficial PAU 2027 (SRC-QUI-01, p. 3 i p. 11)',
                body: 'No són avaluables a les PAU 2027 l’espectroscòpia UV-visible ni la ressonància magnètica nuclear (RMN). Només s’avaluen IR i Espectrometria de Masses.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-IR-BANDS',
                title: 'Guia ràpida de bandes IR habituals',
                kind: 'table',
                description: 'Valors orientatius de referència per interpretar espectres IR (sempre s’entrega taula a l’examen).',
                didactic_purpose: 'Identificar o descartar grups funcionals (alcohols, cetones, àcids, amines) en espectres IR.',
                alt_text: 'Taula amb les bandes d’absorció IR característiques d’O-H, N-H, C-H, C=O i C=C en cm⁻¹.',
                table_headers: ['Enllaç / Grup', 'Interval orientatiu (cm⁻¹)', 'Aspecte característic'],
                table_rows: [
                  ['O–H (alcohol / fenol)', '3200 – 3600', 'Banda ampla i intensa (per ponts d’H)'],
                  ['O–H (àcid carboxílic)', '2500 – 3300', 'Banda molt ampla que solapa amb C–H'],
                  ['N–H (amina / amida)', '3300 – 3500', '1 o 2 pics mitjans'],
                  ['C–H (alcà sp³)', '2850 – 2960', 'Pics mitjans-forts presents en gairebé tot compost orgànic'],
                  ['C=O (carbonil)', '1680 – 1750', 'Pic molt intens i estret (agut)'],
                ],
                source_ref: 'SRC-QUI-01 p. 11 / SRC-QUI-05 Ej. 9',
              },
              {
                resource_id: 'VIS-QUI-1.1.3-EM',
                title: 'Lectura d’un espectre de masses (EM)',
                kind: 'schema',
                description: 'Guia pas a pas per extreure la massa molar i els fragments principals.',
                alt_text: 'Esquema visual: Lectura d’un espectre de masses (EM).',
                didactic_purpose: 'Diferenciar l’ió molecular del pic base i del pic isotòpic M+1.',
                summary_points: [
                  'Eix X: relació massa/càrrega (m/z). Eix Y: abundància relativa (%) respecte al pic més alt.',
                  'Pic base: pic amb alçada 100 % (fragment més abundant/estable).',
                  'Ió molecular (M⁺): pic principal situat a m/z més gran → dona la massa molar (en g·mol⁻¹).',
                  'Diferències habituals: M − 15 (pèrdua de ·CH₃), M − 17 (pèrdua de ·OH), M − 29 (pèrdua de ·CH₂CH₃ o ·CHO).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.1.3, p. 3 i p. 11',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.1.3-01',
                title: 'Distinció entre propanona i propan-1-ol per IR (1.1.3 · #1)',
                statement:
                  'Disposem de dos flascons sense etiqueta: un conté propanona (CH₃COCH₃) i l’altre propan-1-ol (CH₃CH₂CH₂OH). L’espectre IR de la mostra A presenta un pic molt intens i estret a 1715 cm⁻¹ i cap banda ampla per sobre de 3100 cm⁻¹. Identifica la mostra A i descriu com seria l’espectre IR de la mostra B.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Interpretar espectres IR senzills amb taula d’intervals per identificar grups funcionals.',
                rule_id: 'QUI-B4-IR',
                correct_answer:
                  'La mostra A és la propanona (presenta grup C=O a 1715 cm⁻¹ i no té grup O–H). La mostra B (propan-1-ol) no tindrà el pic a ~1715 cm⁻¹ però sí una banda ampla i intensa entre 3200 i 3600 cm⁻¹ deguda al grup O–H.',
                step_by_step_solution: [
                  '1. El pic estret i intens a 1715 cm⁻¹ és característic de l’estirament del doble enllaç C=O (cetona).',
                  '2. L’absència de banda ampla a 3200–3600 cm⁻¹ descarta l’alcohol (O–H). Per tant, A és propanona.',
                  '3. El propan-1-ol mostrarà la banda ampla d’O–H (3200–3600 cm⁻¹) i cap pic de C=O.',
                ],
                rubric: ['Identifica propanona per C=O i absència d’O–H (0,5 p).', 'Descriu banda ampla d’O–H per al propan-1-ol (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.1.3-02',
                title: 'Anàlisi d’un espectre de masses (1.1.3 · #2)',
                statement:
                  'En l’espectre de masses d’un compost orgànic pur s’observen pics principals a m/z = 15, m/z = 29, m/z = 43 (100 % d’abundància) i m/z = 58 (ió molecular, amb un petit pic M+1 a m/z = 59).\na) Quin és el pic base i quina és la massa molar del compost?\nb) Si sabem que és un alcà lineal (CₙH₂ₙ₊₂), quina fórmula molecular té?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar l’ió molecular (M⁺) i el pic base en espectres de masses senzills.',
                rule_id: 'QUI-B4-EM',
                correct_answer:
                  'a) Pic base: m/z = 43 (100 % d’abundància); massa molar = 58 g·mol⁻¹ (pic de l’ió molecular a m/z = 58). b) Butà, C₄H₁₀ (4×12 + 10×1 = 58).',
                step_by_step_solution: [
                  '1. El pic base és sempre el de màxima intensitat relativa (100 %) → m/z = 43.',
                  '2. L’ió molecular M⁺ correspon a m/z = 58 (el pic a 59 és l’isòtop ¹³C) → massa molar = 58 g·mol⁻¹.',
                  '3. Per a CₙH₂ₙ₊₂: 12n + (2n + 2) = 58 → 14n = 56 → n = 4 → C₄H₁₀ (butà).',
                ],
                rubric: ['Identifica pic base 43 i massa molar 58 g/mol (0,5 p).', 'Dedueix C₄H₁₀ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.1.3-03',
                title: 'Combinació d’IR i Espectrometria de masses (1.1.3 · #3)',
                statement:
                  'Un compost oxigenat té un pic d’ió molecular a m/z = 60 a l’espectre de masses. Al seu espectre IR s’observa una banda molt ampla entre 2500 i 3300 cm⁻¹ i un pic intens a 1710 cm⁻¹.\na) Quin grup funcional dedueixes de l’espectre IR?\nb) Proposa el nom i la fórmula semidesenvolupada del compost (M(C)=12, M(O)=16, M(H)=1 g·mol⁻¹).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Combinar IR i EM per identificar un compost orgànic senzill.',
                rule_id: 'QUI-B4-ESPECTROSCOPIA',
                correct_answer:
                  'a) Grup àcid carboxílic (−COOH), ja que combina C=O (~1710 cm⁻¹) i O–H molt ampla (2500–3300 cm⁻¹). b) Àcid etanoic o àcid acètic (CH₃–COOH; massa molar = 2×12 + 4×1 + 2×16 = 60 g·mol⁻¹).',
                step_by_step_solution: [
                  '1. La combinació de banda molt ampla 2500–3300 cm⁻¹ + pic fort a 1710 cm⁻¹ és exclusiva d’un àcid carboxílic (−COOH).',
                  '2. Massa del grup −COOH = 12 + 32 + 1 = 45 g·mol⁻¹. Resta per a la cadena R: 60 − 45 = 15 g·mol⁻¹, que correspon a −CH₃.',
                  '3. Per tant, és CH₃COOH (àcid etanoic).',
                ],
                rubric: ['Identifica grup àcid carboxílic per IR (0,5 p).', 'Dedueix CH₃COOH amb M = 60 g/mol (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.1.3-04',
                title: 'Fonament físic de l’IR vs. EM (1.1.3 · #4)',
                statement:
                  'Explica breument en què es diferencien el principi físic de l’espectroscòpia IR i el de l’espectrometria de masses, i quina informació estructural diferent aporta cadascuna.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Explicar el fonament de l’espectroscòpia IR i de l’espectrometria de masses.',
                rule_id: 'QUI-B4-ESPECTROSCOPIA',
                correct_answer:
                  'L’IR es basa en l’absorció de radiació infraroja que excita vibracions d’enllaç i informa sobre els grups funcionals presents; l’EM ionitza i fragmenta la molècula separant ions segons m/z i aporta la massa molar i fragments.',
                step_by_step_solution: [
                  '1. IR: tècnica espectroscòpica no destructiva basada en transicions vibracionals → identifica grups funcionals (O–H, C=O, N–H...).',
                  '2. EM: tècnica destructiva sense radiació electromagnètica basada en ionització i desviació magnètica/elèctrica segons m/z → dona la massa molar (M⁺) i patrons de fragmentació.',
                ],
                rubric: ['Fonament e informació d’IR (0,5 p).', 'Fonament e informació d’EM (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-113-01',
              'CARD-QUI-113-02',
              'CARD-QUI-113-03',
              'CARD-QUI-113-04',
              'CARD-QUI-113-05',
            ],
            prerequisites: ['QUI-1.1.2'],
            related_subtopics: ['QUI-3.1.1'],
            content_status: 'complete',
          },
        ],
      },
      {
        topic_id: 'QUI-T1.2',
        block_id: 'QUI-B1',
        subject: 'QUIMICA',
        code: '1.2',
        title: 'Principis quàntics de l’estructura atòmica',
        description:
          'Del model de Bohr als models mecano-quàntics: incertesa, dualitat ona-corpuscle, orbitals, nombres quàntics, principi d’exclusió de Pauli i configuracions electròniques.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-1.2.1',
            topic_id: 'QUI-T1.2',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.2.1',
            title: 'Quantització de l’energia i pas del model de Bohr al model mecano-quàntic',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-CONF-ELEC'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.2.1, p. 3',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Explicar la relació entre els espectres atòmics i la quantització de l’energia.',
              'Justificar la transició des de les òrbites definides de Bohr cap al model mecano-quàntic d’orbitals.',
            ],
            key_concepts: [
              'Model de Bohr (òrbites estacionàries)',
              'Limitacions de Bohr (àtoms polielectrònics)',
              'Model mecano-quàntic',
            ],
            theory_summary:
              'Bohr va explicar l’espectre de l’hidrogen postulant òrbites circulars amb energia quantitzada, però el seu model fallava en àtoms amb més d’un electró. La mecànica quàntica substitueix la trajectòria exacta per una descripció probabilística mitjançant orbitals.',
            theory_sections: [
              {
                title: '1. El model atòmic de Bohr (1913) i els seus encerts',
                body: 'Per resoldre la inestabilitat del model de Rutherford i explicar l’espectre de l’àtom d’hidrogen, Niels Bohr va postular que:\n• L’electró gira al voltant del nucli només en determinades òrbites circulars permeses (estats estacionaris) sense emetre energia.\n• Cada òrbita correspon a un nivell d’energia quantitzat caracteritzat pel nombre quàntic principal n (n = 1, 2, 3...).\n• L’àtom només absorbeix o emet energia quan l’electró salta d’una òrbita a una altra, mitjançant un fotó d’energia ΔE = |E_final − E_inicial| = h·ν.',
              },
              {
                title: '2. Limitacions de Bohr i transició al model mecano-quàntic',
                body: 'Tot i explicar amb precisió l’espectre de l’hidrogen (i d’ions monoelectrònics com He⁺), el model de Bohr va mostrar greus limitacions:\n• No podia explicar els espectres d’àtoms polielectrònics (amb 2 o més electrons), on apareixen desdoblaments de línies.\n• Barrejava conceptes clàssics (òrbita circular exacta) amb postulats quàntics arbitraris.\n• No explicava l’enllaç químic ni la geometria de les molècules.\n\nEl model mecano-quàntic (Schrödinger, Heisenberg, De Broglie) substitueix la noció d’òrbita plana exacta per la d’orbital atòmic tridimensional, definit a partir d’una funció d’ona ψ que descriu la probabilitat de trobar l’electró.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.2.1-COMP',
                title: 'Evolució del model de Bohr al model mecano-quàntic',
                kind: 'table',
                description: 'Diferències essencials entre tots dos models quàntics.',
                didactic_purpose: 'Evitar confondre «òrbita» (Bohr) amb «orbital» (mecano-quàntic).',
                alt_text: 'Taula comparativa entre el model de Bohr i el model mecano-quàntic.',
                table_headers: ['Característica', 'Model de Bohr', 'Model mecano-quàntic'],
                table_rows: [
                  ['Trajectòria de l’electró', 'Òrbita circular plana exacta', 'Sense trajectòria definida (descripció probabilística)'],
                  ['Concepte espacial', 'Òrbita (radi fix r_n)', 'Orbital (regió 3D de màxima probabilitat ψ²)'],
                  ['Àmbit de validesa', 'Només àtom d’H i ions amb 1 e⁻', 'Tots els àtoms i molècules'],
                  ['Nombres quàntics', 'Només n (nivell)', 'n, l, m_l (i espín m_s)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.2.1, p. 3',
              },
              {
                resource_id: 'VIS-QUI-1.2.1-SCH',
                title: 'Sèries de transicions en el model de Bohr',
                kind: 'schema',
                description: 'Relació entre salt electrònic i energia emesa o absorbida.',
                didactic_purpose: 'Relació entre salt electrònic i energia emesa o absorbida.',
                alt_text: 'Esquema visual: Sèries de transicions en el model de Bohr.',
                summary_points: [
                  'Salt cap a nivells superiors (n₁ → n₂, n₂ > n₁): absorció d’energia (ΔE > 0).',
                  'Salt cap a nivells inferiors (n₂ → n₁): emissió d’un fotó (ΔE = h·ν).',
                  'A mesura que n augmenta, els nivells energètics s’acosten cada cop més entre si.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.2.1, p. 3',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.2.1-01',
                title: 'Encerts i limitacions de Bohr (1.2.1 · #1)',
                statement:
                  'Indica un encert fonamental del model atòmic de Bohr i dues limitacions experimentals o teòriques que van portar al model mecano-quàntic actual.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Justificar la transició des de Bohr cap al model mecano-quàntic.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Encert: introdueix la quantització de l’energia en nivells estacionaris i explica l’espectre de l’hidrogen. Limitacions: falla en àtoms polielectrònics i assumeix òrbites definides incompatibles amb la mecànica quàntica.',
                step_by_step_solution: [
                  '1. Encert: quantització dels nivells (estats estacionaris sense radiació) i explicació quantitativa de les línies de l’H.',
                  '2. Limitacions: no explica espectres d’àtoms amb més d’un electró ni el desdoblament en subnivells, i manté trajectòries clàssiques exactes.',
                ],
                rubric: ['Esmenta l’encert de quantització/espectre H (0,4 p).', 'Dues limitacions correctes (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.2.1-02',
                title: 'Òrbita vs. orbital (1.2.1 · #2)',
                statement:
                  'Explica la diferència conceptual entre una òrbita del model de Bohr i un orbital del model mecano-quàntic.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Justificar la transició des de les òrbites de Bohr cap als orbitals.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Una òrbita és una trajectòria circular plana i determinista amb posició i velocitat exactes; un orbital és una regió tridimensional de l’espai on hi ha una probabilitat elevada (≥ 90 %) de trobar l’electró.',
                step_by_step_solution: [
                  '1. Òrbita (Bohr): camí definit de radi fix, concepte determinista.',
                  '2. Orbital (mecànica quàntica): distribució probabilística 3D derivada de la funció d’ona ψ².',
                ],
                rubric: ['Defineix òrbita com a trajectòria exacta (0,5 p).', 'Defineix orbital com a regió de probabilitat (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.2.1-03',
                title: 'Salt electrònic i convergència de nivells (1.2.1 · #3)',
                statement:
                  'En l’àtom d’hidrogen, quina transició emet un fotó de major freqüència: de n = 3 a n = 2, o de n = 2 a n = 1? Justifica-ho tenint en compte com varia l’espaiat entre nivells.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Explicar la relació entre espectres atòmics i quantització de l’energia.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'La transició de n = 2 a n = 1 emet un fotó de major freqüència perquè la diferència d’energia entre n = 1 i n = 2 és molt més gran que entre n = 2 i n = 3 (els nivells s’acosten en augmentar n).',
                step_by_step_solution: [
                  '1. L’energia dels nivells és inversament proporcional a n² (E_n ∝ −1/n²).',
                  '2. Per tant, ΔE(2→1) és molt superior a ΔE(3→2), i com que ΔE = h·ν, la freqüència ν serà més alta en 2→1.',
                ],
                rubric: ['Identifica 2 → 1 (0,4 p).', 'Justifica que ΔE disminueix en pujar n i ΔE = h·ν (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.2.1-04',
                title: 'Estat fonamental vs. estat excitat (1.2.1 · #4)',
                statement:
                  'Distingeix entre estat fonamental i estat excitat d’un àtom. Què li passa a un àtom quan un electró en estat excitat torna a l’estat fonamental?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Explicar les transicions entre nivells quantitzats.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'L’estat fonamental és la configuració de mínima energia (més estable); l’estat excitat té algun electró en un nivell superior. En tornar a l’estat fonamental, l’àtom emet un o més fotons amb energia igual a ΔE.',
                step_by_step_solution: [
                  '1. Estat fonamental: electrons ocupant els nivells d’energia més baixos possibles.',
                  '2. Estat excitat: estat inestable obtingut en absorbir energia.',
                  '3. Retorn: emissió de radiació electromagnètica (línia d’emissió).',
                ],
                rubric: ['Defineix estat fonamental i excitat (0,5 p).', 'Explica l’emissió de fotons en el retorn (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-121-01',
              'CARD-QUI-121-02',
              'CARD-QUI-121-03',
              'CARD-QUI-121-04',
              'CARD-QUI-121-05',
            ],
            prerequisites: ['QUI-1.1.1'],
            related_subtopics: ['QUI-1.2.2'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.2.2',
            topic_id: 'QUI-T1.2',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.2.2',
            title: 'Principi d’incertesa de Heisenberg, dualitat ona-corpuscle i orbital',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-CONF-ELEC'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.2.2, p. 3',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Aplicar el principi d’incertesa de Heisenberg per descartar la idea d’òrbita clàssica.',
              'Explicar la doble naturalesa ona-corpuscle de l’electró i definir el concepte probabilístic d’orbital.',
            ],
            key_concepts: [
              'Dualitat ona-corpuscle (De Broglie)',
              'Principi d’incertesa (Δx·Δp ≥ h/4π)',
              'Orbital atòmic (regió de màxima probabilitat)',
            ],
            theory_summary:
              'L’electró presenta comportament tant de partícula com d’ona. Segons el principi d’incertesa de Heisenberg, és impossible conèixer simultàniament amb precisió absoluta la posició i la quantitat de moviment d’un electró. Per això definim un orbital com la regió de l’espai on hi ha una probabilitat elevada (≥ 90 %) de trobar l’electró.',
            theory_sections: [
              {
                title: '1. Dualitat ona-corpuscle (Louis de Broglie, 1924)',
                body: 'De Broglie va proposar que no només la llum té caràcter dual (ona electromagnètica i fotó/partícula), sinó que qualsevol partícula material en moviment porta associada una ona de longitud d’ona λ = h / (m · v).\n\nEn objectes macroscòpics (una pilota), la massa m és tan gran que λ és indetectable; però en un electró (m ≈ 9,11×10⁻³¹ kg), λ és comparable a la mida de l’àtom, de manera que les seves propietats ondulatòries (com la difracció d’electrons) són essencials.',
              },
              {
                title: '2. Principi d’incertesa de Heisenberg (1927)',
                body: 'Werner Heisenberg va demostrar que, a escala quàntica, és impossible determinar simultàniament i amb precisió il·limitada la posició (x) i el moment lineal o quantitat de moviment (p = m·v) d’una partícula:\n  Δx · Δp ≥ h / (4π)\n\nConseqüència directa per a l’àtom: com més precís volem ser en la posició de l’electró (Δx petit), més gran es torna la incertesa en la seva velocitat/energia (Δp gran). Això invalida definitivament les òrbites circulars exactes de Bohr, perquè una òrbita exigeix conèixer alhora la posició i la velocitat.',
              },
              {
                title: '3. El concepte probabilístic d’orbital atòmic',
                body: 'Erwin Schrödinger va formular l’equació d’ona que descriu l’electró dins l’àtom mitjançant la funció d’ona ψ. El quadrat de la funció d’ona (ψ²) representa la densitat de probabilitat de trobar l’electró en cada punt de l’espai.\n\nUn orbital atòmic es defineix com la regió tridimensional de l’espai al voltant del nucli on hi ha una probabilitat molt elevada (habitualment ≥ 90 %) de trobar l’electró. Cada tipus d’orbital té una forma i orientació característiques (s és esfèric; p té dos lòbuls orientats segons els eixos X, Y, Z).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.2.2-PILARS',
                title: 'Els tres pilars del model mecano-quàntic',
                kind: 'table',
                description: 'Síntesi de De Broglie, Heisenberg i Schrödinger.',
                didactic_purpose: 'Connectar cada principi quàntic amb la seva conseqüència sobre l’estructura atòmica.',
                alt_text: 'Taula amb els tres pilars: dualitat ona-corpuscle, principi d’incertesa i equació de Schrödinger.',
                table_headers: ['Principi / Autor', 'Idea o equació clau', 'Conseqüència en l’àtom'],
                table_rows: [
                  ['Dualitat ona-corpuscle (De Broglie)', 'λ = h / (m·v)', 'L’electró es comporta com una ona estacionària dins l’àtom'],
                  ['Principi d’incertesa (Heisenberg)', 'Δx · Δp ≥ h / (4π)', 'No existeixen trajectòries ni òrbites exactes'],
                  ['Funció d’ona i orbital (Schrödinger)', 'ψ² = densitat de probabilitat', 'Substitució d’òrbita per orbital (≥ 90 % probabilitat)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.2.2, p. 3',
              },
              {
                resource_id: 'VIS-QUI-1.2.2-ORB',
                title: 'Formes bàsiques dels orbitals s i p',
                kind: 'schema',
                description: 'Geometria espacial dels orbitals més habituals.',
                didactic_purpose: 'Geometria espacial dels orbitals més habituals.',
                alt_text: 'Esquema visual: Formes bàsiques dels orbitals s i p.',
                summary_points: [
                  'Orbital s (l = 0): simetria esfèrica centrada al nucli; n’hi ha 1 per cada nivell n.',
                  'Orbitals p (l = 1): forma bilobulada amb un pla nodal al nucli; n’hi ha 3 d’equivalents (p_x, p_y, p_z) a partir de n = 2.',
                  'Orbitals d (l = 2): 5 orbitals per nivell a partir de n = 3; orbitals f (l = 3): 7 orbitals a partir de n = 4.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.2.2, p. 3',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.2.2-01',
                title: 'Heisenberg i la invalidesa de l’òrbita (1.2.2 · #1)',
                statement:
                  'Explica com el principi d’incertesa de Heisenberg descarta la imatge clàssica de l’electró descrivint una òrbita circular ben definida al voltant del nucli.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar el principi d’incertesa de Heisenberg per descartar la idea d’òrbita clàssica.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Una òrbita definida implica conèixer simultàniament la posició i la velocitat (quantitat de moviment) de l’electró. Segons Δx·Δp ≥ h/4π, això és impossible a escala atòmica, per la qual cosa només podem parlar de probabilitat (orbital).',
                step_by_step_solution: [
                  '1. Enunciar Δx · Δp ≥ h / (4π).',
                  '2. Explicar que una òrbita exigeix Δx = 0 i Δp = 0 alhora, cosa prohibida pel principi.',
                  '3. Concloure que la trajectòria se substitueix per una regió de probabilitat (orbital).',
                ],
                rubric: ['Enuncia el principi d’incertesa (0,5 p).', 'Explica la incompatibilitat amb el concepte d’òrbita (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.2.2-02',
                title: 'Dualitat ona-corpuscle a escala macroscòpica vs. atòmica (1.2.2 · #2)',
                statement:
                  'Segons la relació de De Broglie (λ = h / m·v), per què observem propietats ondulatòries (difracció) en un feix d’electrons però no en una pilota de tennis en moviment?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Explicar la doble naturalesa ona-corpuscle.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Perquè la constant de Planck h és minúscula (6,626×10⁻³⁴ J·s): la pilota té una massa enorme comparada amb l’electró, cosa que fa que la seva longitud d’ona λ sigui insignificant i indetectable.',
                step_by_step_solution: [
                  '1. λ és inversament proporcional a la massa m.',
                  '2. Per a una pilota (m ~ 0,06 kg), λ ≈ 10⁻³⁴ m, molt menor que qualsevol nucli atòmic.',
                  '3. Per a un electró (m ≈ 9,11×10⁻³¹ kg), λ és de l’ordre de 10⁻¹⁰ m (mida atòmica).',
                ],
                rubric: ['Relaciona λ inversament amb m (0,5 p).', 'Compara l’ordre de magnitud de la pilota vs. electró (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.2.2-03',
                title: 'Significat de ψ² i límit de l’orbital (1.2.2 · #3)',
                statement:
                  'Un estudiant afirma: «Un orbital 1s és una esfera buida amb paret sòlida d’on l’electró no pot sortir mai». Corregeix aquesta afirmació des del punt de vista mecano-quàntic.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Definir el concepte probabilístic d’orbital.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'És fals: l’orbital no és cap paret física, sinó una representació matemàtica de la zona on la probabilitat de trobar l’electró és elevada (habitualment ≥ 90 %). Hi ha una probabilitat petita (≤ 10 %) de trobar-lo fora d’aquesta superfície.',
                step_by_step_solution: [
                  '1. La funció ψ² dona la densitat de probabilitat a tot l’espai.',
                  '2. La superfície límit de l’orbital és només una frontera convencional (≥ 90 % de probabilitat).',
                ],
                rubric: ['Descarta la idea de paret sòlida (0,4 p).', 'Explica el caràcter probabilístic (≥ 90 %) i la possibilitat no nul·la fora (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.2.2-04',
                title: 'Càlcul de la longitud d’ona de De Broglie (1.2.2 · #4)',
                statement:
                  'Calcula la longitud d’ona associada a un electró (m_e = 9,11×10⁻³¹ kg) que es mou a una velocitat de 2,0×10⁶ m·s⁻¹. (Dada: h = 6,626×10⁻³⁴ J·s).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Aplicar la relació ona-corpuscle de De Broglie.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer: 'λ = 3,64×10⁻¹⁰ m (0,364 nm).',
                step_by_step_solution: [
                  '1. Apliquem λ = h / (m·v).',
                  '2. λ = 6,626×10⁻³⁴ / (9,11×10⁻³¹ × 2,0×10⁶) = 6,626×10⁻³⁴ / 1,822×10⁻²⁴ = 3,64×10⁻¹⁰ m = 0,364 nm.',
                ],
                rubric: ['Substitució correcta en λ = h/(m·v) (0,5 p).', 'Resultat numèric i unitats correctes (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-122-01',
              'CARD-QUI-122-02',
              'CARD-QUI-122-03',
              'CARD-QUI-122-04',
              'CARD-QUI-122-05',
            ],
            prerequisites: ['QUI-1.2.1'],
            related_subtopics: ['QUI-1.2.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.2.3',
            topic_id: 'QUI-T1.2',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.2.3',
            title: 'Nombres quàntics, principi d’exclusió de Pauli i diagrama de Moeller',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-CONF-ELEC'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.2.3, p. 3',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Identificar els quatre nombres quàntics (n, l, m_l, m_s) i les combinacions permeses.',
              'Aplicar el principi d’exclusió de Pauli, la regla de màxima multiplicitat de Hund i el diagrama de Moeller.',
              'Escriure configuracions electròniques d’àtoms neutres i ions.',
            ],
            key_concepts: [
              'Nombres quàntics (n, l, m_l, m_s)',
              'Principi d’exclusió de Pauli',
              'Diagrama de Moeller i regla de Hund',
              'Configuració electrònica d’ions (cations i anions)',
            ],
            theory_summary:
              'Cada electró en un àtom queda caracteritzat per quatre nombres quàntics: n (nivell, 1, 2, 3...), l (subnivell s=0, p=1, d=2, f=3), m_l (orientació, de −l a +l) i m_s (espín, ±1/2). Pel principi d’exclusió de Pauli, dos electrons d’un mateix àtom no poden tenir els quatre nombres quàntics iguals (màxim 2 electrons per orbital amb espins oposats).',
            theory_sections: [
              {
                title: '1. Els quatre nombres quàntics i les seves restriccions',
                body: 'La solució de l’equació de Schrödinger i l’espín electrònic defineixen quatre nombres quàntics per a cada electró:\n• Principal (n): indica el nivell energètic i la mida de l’orbital. Valors: enters positius (1, 2, 3, 4...).\n• Secundari o azimutal (l): indica el subnivell i la forma de l’orbital. Valors: des de 0 fins a n − 1 (l = 0 → s; l = 1 → p; l = 2 → d; l = 3 → f).\n• Magnètic (m_l): indica l’orientació espacial de l’orbital. Valors: enters des de −l passant per 0 fins a +l (en total 2l + 1 orbitals per subnivell).\n• D’espín (m_s): indica el sentit de gir intrínsec de l’electró. Només pot valer +1/2 o −1/2.',
              },
              {
                title: '2. Principi d’exclusió de Pauli, Aufbau (Moeller) i regla de Hund',
                body: '• Principi d’exclusió de Pauli: dos electrons d’un mateix àtom no poden tenir els quatre nombres quàntics iguals. Conseqüència: en cada orbital (n, l, m_l fixats) només hi caben com a màxim 2 electrons, i han de tenir espins oposats (+1/2 i −1/2).\n• Principi de mínima energia (Aufbau) i diagrama de Moeller: els electrons omplen els orbitals en ordre creixent de (n + l), i en cas d’empat, primer el de menor n:\n  1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p < 7s...\n• Regla de màxima multiplicitat de Hund: en orbitals degenerats (mateix subnivell, com els tres orbitals 2p), els electrons es distribueixen ocupant el màxim nombre d’orbitals possibles amb espins paral·lels (desaparellats) abans d’aparellar-se.',
              },
              {
                title: '3. Configuracions d’ions (anions i cations de metalls de transició)',
                body: '• Anions (càrrega negativa): s’afegeixen electrons als orbitals disponibles seguint Moeller i Hund (p. ex. O (Z=8): 1s² 2s² 2p⁴ → O²⁻: 1s² 2s² 2p⁶).\n• Cations (càrrega positiva): s’extreuen electrons començant sempre pel nivell n més extern (capa de valència).\n\n⚠️ Regla pràctica per a cations de metalls de transició: encara que el 4s s’ompli abans que el 3d, en ionitzar un àtom del bloc d, primer s’extreuen els electrons del nivell n més extern (4s) abans que els del subnivell (n−1)d (3d). Exemple: Fe (Z=26): [Ar] 3d⁶ 4s² → Fe²⁺: [Ar] 3d⁶ → Fe³⁺: [Ar] 3d⁵.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.2.3-QN',
                title: 'Resum dels nombres quàntics i capacitat electrònica',
                kind: 'table',
                description: 'Valors permesos i nombre d’orbitals i electrons per subnivell.',
                didactic_purpose: 'Comprovar ràpidament la validesa de qualsevol combinació (n, l, m_l, m_s).',
                alt_text: 'Taula dels quatre nombres quàntics, valors permesos, tipus d’orbital i capacitat màxima d’electrons.',
                table_headers: ['Subnivell', 'Valor de l', 'Valors de m_l', 'Nombre d’orbitals', 'Màxim d’electrons'],
                table_rows: [
                  ['s', '0', '0', '1', '2'],
                  ['p', '1', '−1, 0, +1', '3', '6'],
                  ['d', '2', '−2, −1, 0, +1, +2', '5', '10'],
                  ['f', '3', '−3, −2, −1, 0, +1, +2, +3', '7', '14'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.2.3, p. 3',
              },
              {
                resource_id: 'VIS-QUI-1.2.3-MOELLER',
                title: 'Ordre d’ompliment (diagrama de Moeller)',
                kind: 'schema',
                description: 'Seqüència estàndard fins a Z = 86 per a configuracions en estat fonamental.',
                didactic_purpose: 'Seqüència estàndard fins a Z = 86 per a configuracions en estat fonamental.',
                alt_text: 'Esquema visual: Ordre d’ompliment (diagrama de Moeller).',
                summary_points: [
                  '1s² → 2s² → 2p⁶ → 3s² → 3p⁶ → 4s² → 3d¹⁰ → 4p⁶ → 5s² → 4d¹⁰ → 5p⁶ → 6s² → 4f¹⁴ → 5d¹⁰ → 6p⁶.',
                  'Excepcions notables (estabilitat de capa semiple/plena): Cr (Z=24): [Ar] 3d⁵ 4s¹; Cu (Z=29): [Ar] 3d¹⁰ 4s¹.',
                  'En formar cations del bloc d, surten primer els electrons ns i després els (n−1)d.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.2.3, p. 3',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.2.3-01',
                title: 'Validesa de combinacions de nombres quàntics (1.2.3 · #1)',
                statement:
                  'Indica quines de les combinacions de nombres quàntics (n, l, m_l, m_s) següents són possibles en un àtom i justifica per què no ho són les altres:\na) (3, 2, −1, +1/2)\nb) (2, 2, 0, −1/2)\nc) (4, 1, −2, +1/2)\nd) (1, 0, 0, 0)',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar els quatre nombres quàntics i les combinacions permeses.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Només és possible a) (3, 2, −1, +1/2). b) és impossible perquè l ha de ser ≤ n−1 (si n=2, l màxim és 1). c) és impossible perquè m_l va de −l a +l (si l=1, no pot valer −2). d) és impossible perquè m_s només pot ser +1/2 o −1/2.',
                step_by_step_solution: [
                  '1. a) n=3, l=2 (d), m_l=−1 ∈ [−2,+2], m_s=+1/2 → vàlida (orbital 3d).',
                  '2. b) n=2 → l ∈ {0, 1}, mai 2.',
                  '3. c) l=1 → m_l ∈ {−1, 0, +1}, mai −2.',
                  '4. d) m_s ∈ {+1/2, −1/2}, mai 0.',
                ],
                rubric: ['0,25 punts per cada apartat justificat correctament.'],
              },
              {
                exercise_id: 'EX-QUI-1.2.3-02',
                title: 'Configuració de cations de metalls de transició (1.2.3 · #2)',
                statement:
                  'Escriu la configuració electrònica en estat fonamental de l’àtom de cobalt (Z = 27) i dels ions Co²⁺ i Co³⁺. Quants electrons desaparellats té Co³⁺?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Escriure configuracions electròniques d’àtoms neutres i ions i aplicar la regla de Hund.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Co: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁷ 4s²; Co²⁺: [Ar] 3d⁷; Co³⁺: [Ar] 3d⁶. Per la regla de Hund, els 6 electrons en 5 orbitals 3d deixen 4 electrons desaparellats.',
                step_by_step_solution: [
                  '1. Co (Z=27): [Ar] 4s² 3d⁷ (ordenat per capes: [Ar] 3d⁷ 4s²).',
                  '2. Per formar Co²⁺ surten primer els 2 electrons 4s → [Ar] 3d⁷.',
                  '3. Per formar Co³⁺ surt 1 electró 3d → [Ar] 3d⁶.',
                  '4. En 5 orbitals 3d, 6 electrons es col·loquen com ↑↓, ↑, ↑, ↑, ↑ → 4 electrons desaparellats.',
                ],
                rubric: ['Configuració de Co (0,3 p).', 'Co²⁺ i Co³⁺ traient primer 4s (0,4 p).', '4 electrons desaparellats (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.2.3-03',
                title: 'Principi de Pauli i regla de Hund (1.2.3 · #3)',
                statement:
                  'Un estudiant escriu la configuració de l’àtom de nitrogen (Z = 7) indicant els orbitals 2p com: 2p_x² 2p_y¹ 2p_z⁰.\na) Quina regla viola aquesta distribució i per què?\nb) Escriu la distribució correcta i un conjunt possible de nombres quàntics per als tres electrons 2p.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar el principi d’exclusió de Pauli i la regla de Hund.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'a) Viola la regla de màxima multiplicitat de Hund, perquè aparella electrons en 2p_x deixant buit 2p_z. b) Correcta: 2p_x¹ 2p_y¹ 2p_z¹ amb espins paral·lels: (2,1,−1,+1/2), (2,1,0,+1/2), (2,1,+1,+1/2).',
                step_by_step_solution: [
                  '1. Els orbitals 2p_x, 2p_y i 2p_z són degenerats (mateixa energia).',
                  '2. Segons Hund, s’han d’ocupar els tres orbitals amb un electró cadascun i el mateix espín abans d’aparellar.',
                ],
                rubric: ['Identifica violació de Hund (0,5 p).', 'Distribució correcta i nombres quàntics (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.2.3-04',
                title: 'Configuració d’un anió i nombres quàntics de l’electró diferenciador (1.2.3 · #4)',
                statement:
                  'Donat l’element sofre (Z = 16):\na) Escriu la configuració electrònica de l’àtom neutre S i de l’ió sulfur S²⁻.\nb) Indica un conjunt possible dels quatre nombres quàntics per a l’últim electró afegit a S²⁻.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar nombres quàntics i configuracions d’ions.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'a) S: 1s² 2s² 2p⁶ 3s² 3p⁴; S²⁻: 1s² 2s² 2p⁶ 3s² 3p⁶. b) Subnivell 3p: n = 3, l = 1, m_l = +1 (o 0/−1), m_s = −1/2 (o +1/2).',
                step_by_step_solution: [
                  '1. S (16 e⁻): 1s² 2s² 2p⁶ 3s² 3p⁴.',
                  '2. S²⁻ guanya 2 electrons → completa el subnivell 3p⁶ (configuració de l’argó).',
                  '3. Qualsevol electró 3p té n = 3 i l = 1.',
                ],
                rubric: ['Configuracions de S i S²⁻ (0,5 p).', 'Nombres quàntics vàlids per a 3p (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-123-01',
              'CARD-QUI-123-02',
              'CARD-QUI-123-03',
              'CARD-QUI-123-04',
              'CARD-QUI-123-05',
            ],
            prerequisites: ['QUI-1.2.2'],
            related_subtopics: ['QUI-1.3.3', 'QUI-1.2.P'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.2.P',
            topic_id: 'QUI-T1.2',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.2.P',
            title: 'Hibridació d’orbitals atòmics (sp, sp², sp³)',
            verification_status: 'PENDING_VERIFICATION',
            rule_ids: ['QUI-B1-DETALLE-CUANTICO'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'No especificat a §1.2, p. 3 (recontrast pendent)',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: ['Pendent de confirmació oficial per a PAU 2027.'],
            key_concepts: ['Hibridació sp, sp², sp³'],
            theory_summary:
              'Contingut marcat com a pendent de verificació: a les orientacions PAU 2027 (SRC-QUI-01 §1.2) s’han confirmat els nombres quàntics i Pauli, però no figura explícitament l’exigència d’hibridació d’orbitals.',
            theory_sections: [],
            visual_resources: [],
            practice_exercises: [],
            flashcard_ids: [],
            prerequisites: ['QUI-1.2.3'],
            related_subtopics: ['QUI-1.4.3'],
            content_status: 'structured',
          },
        ],
      },
      {
        topic_id: 'QUI-T1.3',
        block_id: 'QUI-B1',
        subject: 'QUIMICA',
        code: '1.3',
        title: 'Taula periòdica i propietats dels àtoms',
        description:
          'Origen experimental, llei periòdica, relació entre configuració electrònica i posició, i justificació teòrica de les tendències periòdiques.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-1.3.1',
            topic_id: 'QUI-T1.3',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.3.1',
            title: 'Origen experimental de la taula periòdica i llei periòdica',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-CONF-ELEC'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.3.1, p. 4',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Argumentar l’origen experimental de la taula periòdica i l’agrupament dels elements per propietats químiques semblants.',
            ],
            key_concepts: ['Llei periòdica', 'Grups i períodes'],
            theory_summary:
              'La taula periòdica neix de l’observació experimental que les propietats físiques i químiques dels elements es repeteixen periòdicament quan s’ordenen per nombre atòmic creixent (Z).',
            theory_sections: [
              {
                title: '1. De l’ordenació per massa atòmica a la llei periòdica moderna',
                body: 'Al segle XIX, Mendeléiev i Meyer van ordenar els elements coneguts segons la massa atòmica creixent i van observar que les propietats químiques (fórmules d’òxids i hidrurs, valències, reactivitat) es repetien cíclicament. Mendeléiev fins i tot va deixar buits per a elements encara no descoberts (com el gal·li i el germani) i en va predir les propietats.\n\nPosteriorment, Moseley va demostrar mitjançant espectres de raigs X que la magnitud fonamental que ordena la taula és el nombre atòmic Z (nombre de protons). La llei periòdica actual estableix que les propietats dels elements són una funció periòdica del seu nombre atòmic Z.',
              },
              {
                title: '2. Estructura general: grups (columnes) i períodes (files)',
                body: 'La taula periòdica actual s’organitza en:\n• 18 grups (columnes verticals): reuneixen elements amb propietats químiques anàlogues (p. ex. grup 1: alcalins; grup 2: alcalinoterris; grup 17: halògens; grup 18: gasos nobles).\n• 7 períodes (files horitzontals): cada període correspon a l’ompliment d’un nou nivell energètic principal n.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.3.1-GRUPS',
                title: 'Principals grups representatius i propietats experimentals',
                kind: 'table',
                description: 'Famílies químiques principals de la taula periòdica.',
                didactic_purpose: 'Relacionar cada grup amb el seu comportament químic característic.',
                alt_text: 'Taula dels grups 1, 2, 16, 17 i 18 amb nom de la família, estats d’oxidació típics i reactivitat.',
                table_headers: ['Grup', 'Nom de la família', 'Exemples', 'Tret experimental característic'],
                table_rows: [
                  ['1', 'Metalls alcalins (excepte H)', 'Li, Na, K', 'Molt reactius amb aigua; formen cations +1'],
                  ['2', 'Metalls alcalinoterris', 'Be, Mg, Ca', 'Formen cations +2; òxids bàsics'],
                  ['16', 'Calcògens / amfígens', 'O, S, Se', 'Tendeixen a guanyar 2 e⁻ (anions −2) en enllaç iònic'],
                  ['17', 'Halògens', 'F, Cl, Br, I', 'No-metalls molt reactius; formen anions −1 i molècules X₂'],
                  ['18', 'Gasos nobles', 'He, Ne, Ar', 'Inèrcia química elevada; gasos monoatòmics'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.3.1, p. 4',
              },
              {
                resource_id: 'VIS-QUI-1.3.1-LLEI',
                title: 'Síntesi de la llei periòdica',
                kind: 'schema',
                description: 'Relació entre nombre atòmic Z i repetició de propietats.',
                didactic_purpose: 'Relació entre nombre atòmic Z i repetició de propietats.',
                alt_text: 'Esquema visual: Síntesi de la llei periòdica.',
                summary_points: [
                  'Criteri històric (Mendeléiev): massa atòmica + propietats químiques semblants.',
                  'Criteri modern (Moseley): nombre atòmic creixent Z (protons al nucli).',
                  'Periodicitat: en incrementar Z, apareix un nou període quan comença un nou nivell n.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.3.1, p. 4',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.3.1-01',
                title: 'Criteri d’ordenació de la taula periòdica (1.3.1 · #1)',
                statement:
                  'Explica per què la taula periòdica actual ordena els elements segons el nombre atòmic Z i no segons la massa atòmica (com feia Mendeléiev), posant un exemple d’inversió massa/Z (p. ex. Ar i K).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Argumentar l’origen experimental i la llei periòdica.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Perquè les propietats químiques depenen del nombre d’electrons (igual a Z en àtoms neutres), no de la massa nuclear. Així, l’argó (Z=18, massa ~40) va abans que el potassi (Z=19, massa ~39) tot i tenir més massa.',
                step_by_step_solution: [
                  '1. El nombre de protons Z determina el nombre d’electrons en l’àtom neutre i la configuració electrònica.',
                  '2. Ar (Z=18) és un gas noble i K (Z=19) és un metall alcalí; ordenar per Z els situa als grups correctes tot i la major massa de l’Ar.',
                ],
                rubric: ['Relaciona Z amb electrons i propietats químiques (0,6 p).', 'Exemple Ar/K o equivalent (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.1-02',
                title: 'Predicció de propietats dins d’un grup (1.3.1 · #2)',
                statement:
                  'El sodi reacciona vigorosament amb l’aigua formant NaOH i alliberant hidrogen (H₂). Quina fórmula tindrà l’hidròxid format quan el potassi o el rubidi reaccionen amb l’aigua, i per què?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Argumentar l’agrupament dels elements per propietats químiques semblants.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Formaran KOH i RbOH, perquè pertanyen al mateix grup (grup 1, alcalins) i comparteixen propietats químiques i estequiometria de reacció.',
                step_by_step_solution: [
                  '1. Na, K i Rb són al grup 1.',
                  '2. Tots presenten estequiometria M + H₂O → MOH + ½ H₂.',
                ],
                rubric: ['Fórmules KOH i RbOH correctes (0,5 p).', 'Justificació per pertinença al mateix grup (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.1-03',
                title: 'Significat dels buits a la taula de Mendeléiev (1.3.1 · #3)',
                statement:
                  'Per què el fet de deixar caselles buides a la taula periòdica primitiva va ser un èxit científic i no un defecte del model?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Argumentar l’origen experimental de la taula periòdica.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Perquè va permetre respectar la periodicitat de les propietats químiques i formular prediccions contrastables sobre elements encara no descoberts (com el germani o el gal·li), que després es van confirmar experimentalment.',
                step_by_step_solution: [
                  '1. Mendeléiev va prioritzar agrupar per propietats químiques similars abans que forçar elements en grups incompatibles.',
                  '2. Les seves prediccions quantitatives (densitat, òxids) es van verificar quan es van descobrir Ga, Sc i Ge.',
                ],
                rubric: ['Explica el respecte a la periodicitat (0,5 p).', 'Destaca la capacitat predictiva verificada (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.1-04',
                title: 'Grups vs. períodes en el sistema periòdic (1.3.1 · #4)',
                statement:
                  'Dos elements X i Y es troben en el mateix període, mentre que X i Z es troben en el mateix grup. Quina parella tindrà propietats químiques més semblants i per què?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Diferenciar grups i períodes.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'X i Z (mateix grup), perquè els elements d’un mateix grup comparteixen comportament químic i estequiometries semblants en compostos equivalents.',
                step_by_step_solution: [
                  '1. Un grup reuneix elements amb propietats químiques anàlogues.',
                  '2. Al llarg d’un període les propietats varien progressivament de metàl·liques a no-metàl·liques.',
                ],
                rubric: ['Identifica X i Z (0,4 p).', 'Justifica per similitud química de grup enfront de variació en període (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-131-01',
              'CARD-QUI-131-02',
              'CARD-QUI-131-03',
              'CARD-QUI-131-04',
              'CARD-QUI-131-05',
            ],
            prerequisites: [],
            related_subtopics: ['QUI-1.3.2'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.3.2',
            topic_id: 'QUI-T1.3',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.3.2',
            title: 'Relació entre teoria atòmica actual i lleis experimentals',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-CONF-ELEC'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.3.2, p. 4',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Explicar que la periodicitat química respon a la repetició de les configuracions electròniques de la capa de valència.',
            ],
            key_concepts: ['Electrons de valència', 'Comportament químic de grup'],
            theory_summary:
              'Els elements d’un mateix grup comparteixen propietats químiques perquè tenen la mateixa configuració electrònica a la seva capa de valència.',
            theory_sections: [
              {
                title: '1. La capa de valència com a fonament quàntic de la periodicitat',
                body: 'La teoria mecano-quàntica explica el per què de la llei periòdica experimental: en les reaccions químiques només intervenen els electrons més externs, anomenats electrons de valència (els del nivell n més alt, i en metalls de transició també els (n−1)d).\n\nQuan ordenem els elements per Z creixent, cada vegada que s’omple un nivell i comença el següent es repeteix exactament la mateixa configuració electrònica externa:\n• Grup 1 (alcalins): ns¹ (Li: 2s¹, Na: 3s¹, K: 4s¹)\n• Grup 17 (halògens): ns² np⁵ (F: 2s²2p⁵, Cl: 3s²3p⁵)\n• Grup 18 (gasos nobles): ns² np⁶ (excepte He: 1s²)',
              },
              {
                title: '2. Estabilitat de capa tancada i formació d’ions',
                body: 'Els gasos nobles tenen la capa de valència completa (ns² np⁶, octet complet), cosa que els confereix una estabilitat electrònica extraordinària i baixa reactivitat. Els altres elements representatius tendeixen a perdre, guanyar o compartir electrons per assolir aquesta configuració estable:\n• Metalls (1–3 electrons de valència): perden electrons formant cations (Na⁺, Mg²⁺, Al³⁺).\n• No-metalls (5–7 electrons de valència): guanyen o comparteixen electrons formant anions (O²⁻, Cl⁻) o enllaços covalents.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.3.2-VAL',
                title: 'Configuració de valència i ions típics per grup',
                kind: 'table',
                description: 'Connexió entre configuració externa (teoria quàntica) i valència iònica (observació experimental).',
                didactic_purpose: 'Mostrar com la capa de valència explica la càrrega dels ions i l’estequiometria.',
                alt_text: 'Taula amb els grups representatius 1, 2, 13, 15, 16, 17, 18, la seva configuració externa i el seu ió típic.',
                table_headers: ['Grup', 'Configuració de valència', 'Electrons de valència', 'Ió típic format'],
                table_rows: [
                  ['1', 'ns¹', '1', 'M⁺'],
                  ['2', 'ns²', '2', 'M²⁺'],
                  ['13', 'ns² np¹', '3', 'M³⁺ (en metalls com Al)'],
                  ['15', 'ns² np³', '5', 'X³⁻ (en nitrurs/fosfurs)'],
                  ['16', 'ns² np⁴', '6', 'X²⁻'],
                  ['17', 'ns² np⁵', '7', 'X⁻'],
                  ['18', 'ns² np⁶ (He: 1s²)', '8 (He: 2)', 'No forma ions (estable)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.3.2, p. 4',
              },
              {
                resource_id: 'VIS-QUI-1.3.2-PONT',
                title: 'Pont entre teoria quàntica i taula periòdica',
                kind: 'schema',
                description: 'Com l’estructura electrònica justifica les lleis experimentals.',
                didactic_purpose: 'Com l’estructura electrònica justifica les lleis experimentals.',
                alt_text: 'Esquema visual: Pont entre teoria quàntica i taula periòdica.',
                summary_points: [
                  'Nombre atòmic Z → Configuració electrònica (Moeller + Pauli + Hund).',
                  'Repeteix la mateixa capa de valència periòdicament → Mateix grup.',
                  'Mateixos electrons de valència → Mateixa tendència a cedir/captar/compartir e⁻ → Propietats químiques anàlogues.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.3.2, p. 4',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.3.2-01',
                title: 'Justificació quàntica de la similitud química (1.3.2 · #1)',
                statement:
                  'El fluor (Z = 9) i el clor (Z = 17) tenen masses i radis diferents, però tots dos formen compostos iònics de fórmula NaF i NaCl i hidràcids HF i HCl. Explica aquest fet des de la teoria atòmica actual.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Explicar que la periodicitat respon a la configuració de la capa de valència.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Perquè tenen la mateixa configuració electrònica a la capa de valència (ns² np⁵, amb 7 electrons de valència: F és 2s²2p⁵ i Cl és 3s²3p⁵), de manera que tots dos necessiten 1 electró per completar l’octet.',
                step_by_step_solution: [
                  '1. F (Z=9): 1s² 2s² 2p⁵; Cl (Z=17): [Ne] 3s² 3p⁵.',
                  '2. Tots dos tenen 7 electrons de valència i tendeixen a guanyar 1 e⁻ (anió −1) o formar 1 enllaç covalent.',
                ],
                rubric: ['Escriu les configuracions externes ns²np⁵ (0,5 p).', 'Explica la tendència idèntica a guanyar/compartir 1 e⁻ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.2-02',
                title: 'Inèrcia química dels gasos nobles (1.3.2 · #2)',
                statement:
                  'Per què el neó (Z = 10) i l’argó (Z = 18) gairebé no formen compostos químics en condicions ordinàries, mentre que el sodi (Z = 11) i el potassi (Z = 19) són extraordinàriament reactius?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar configuració de valència i reactivitat química.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Ne i Ar tenen la capa de valència completa (ns² np⁶, octet estable) i no tendeixen a perdre ni guanyar electrons. Na i K tenen només 1 electró a la nova capa (ns¹), que perden fàcilment per assolir la configuració de gas noble.',
                step_by_step_solution: [
                  '1. Ne (2s²2p⁶) i Ar (3s²3p⁶): configuració de capa tancada molt estable.',
                  '2. Na (3s¹) i K (4s¹): cedeixen l’electró ns¹ amb molta facilitat formant cations monopositius.',
                ],
                rubric: ['Configuració tancada ns²np⁶ dels gasos nobles (0,5 p).', 'Configuració ns¹ i pèrdua fàcil dels alcalins (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.2-03',
                title: 'Fórmula d’un òxid a partir de la capa de valència (1.3.2 · #3)',
                statement:
                  'Un element X té la configuració electrònica [Ar] 4s². Quin ió estable formarà més probablement i quina fórmula empírica tindrà el compost que formi amb el brom (Z = 35)?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar la configuració de valència amb la formació de compostos.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'X perdrà els 2 electrons 4s formant el catió X²⁺. El brom ([Ar] 3d¹⁰ 4s² 4p⁵) guanyarà 1 electró formant Br⁻. Per neutralitat elèctrica, el compost serà XBr₂.',
                step_by_step_solution: [
                  '1. X ([Ar] 4s²) pertany al grup 2 → forma X²⁺.',
                  '2. Br (Z=35) té 7 e⁻ de valència → forma Br⁻.',
                  '3. Combinació neutra: 1 X²⁺ + 2 Br⁻ → XBr₂.',
                ],
                rubric: ['Deducció de X²⁺ i Br⁻ (0,6 p).', 'Fórmula empírica XBr₂ (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.2-04',
                title: 'Localització d’electrons de valència en àtoms representatius vs. transició (1.3.2 · #4)',
                statement:
                  'Indica quants electrons de valència tenen l’alumini (Z = 13) i el seleni (Z = 34), i escriu-ne la configuració de la capa de valència.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar els electrons i la configuració de valència.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'Al (Z=13): [Ne] 3s² 3p¹ → 3 electrons de valència (capa 3s²3p¹). Se (Z=34): [Ar] 3d¹⁰ 4s² 4p⁴ → 6 electrons de valència (capa 4s²4p⁴, ja que 3d¹⁰ és una subcapa interna plena).',
                step_by_step_solution: [
                  '1. Al: 1s² 2s² 2p⁶ 3s² 3p¹ → nivell extern n=3 amb 2 + 1 = 3 e⁻.',
                  '2. Se: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁴ → nivell extern n=4 amb 2 + 4 = 6 e⁻ (3d¹⁰ està ple i completament intern).',
                ],
                rubric: ['Configuració i 3 e⁻ per a l’Al (0,5 p).', 'Configuració i 6 e⁻ per al Se (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-132-01',
              'CARD-QUI-132-02',
              'CARD-QUI-132-03',
              'CARD-QUI-132-04',
              'CARD-QUI-132-05',
            ],
            prerequisites: ['QUI-1.2.3', 'QUI-1.3.1'],
            related_subtopics: ['QUI-1.3.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.3.3',
            topic_id: 'QUI-T1.3',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.3.3',
            title: 'Ubicació a la taula periòdica (grup, període, bloc) i sèries isoelectròniques',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-CONF-ELEC'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.3.3, p. 4',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Determinar grup, període i bloc (s, p, d, f) a partir de la configuració electrònica i viceversa.',
              'Identificar sèries d’espècies isoelectròniques.',
            ],
            key_concepts: ['Grup (1–18)', 'Període (n màxim)', 'Blocs s, p, d, f', 'Sèrie isoelectrònica'],
            theory_summary:
              'El període coincideix amb el nivell energètic n més alt ocupat. El bloc indica el tipus d’orbital que s’acaba d’omplir. Dues espècies (àtoms o ions) són isoelectròniques quan tenen exactament el mateix nombre d’electrons i la mateixa configuració electrònica.',
            theory_sections: [
              {
                title: '1. Com determinar període, bloc i grup a partir de la configuració',
                body: 'Donada la configuració electrònica d’un àtom neutre en estat fonamental:\n• Període: és el valor màxim del nombre quàntic principal n que conté electrons.\n• Bloc (s, p, d, f): ve donat pel darrer subnivell que s’omple segons Moeller (l’electró diferenciador).\n• Grup (numeració IUPAC 1–18):\n  – Bloc s (acaba en ns^a): grup = a (1 o 2). Excepció: He (1s²) és al grup 18.\n  – Bloc p (acaba en ns² np^b): grup = 12 + b (o 10 + electrons de valència = 10 + 2 + b). Exemple: 3s² 3p⁴ → grup 10 + 6 = 16.\n  – Bloc d (acaba en ns² (n−1)d^c): grup = 2 + c (del 3 al 12). Exemple: 4s² 3d⁵ → grup 2 + 5 = 7.',
              },
              {
                title: '2. Sèries isoelectròniques',
                body: 'Dues o més espècies químiques (àtoms neutres, cations o anions) són isoelectròniques quan tenen exactament el mateix nombre total d’electrons i, per tant, la mateixa configuració electrònica.\n\nExemple clàssic PAU (10 electrons, configuració 1s² 2s² 2p⁶ del Ne):\n  N³⁻ (Z=7), O²⁻ (Z=8), F⁻ (Z=9), Ne (Z=10), Na⁺ (Z=11), Mg²⁺ (Z=12), Al³⁺ (Z=13).\nTot i tenir els mateixos 10 electrons, tenen diferent nombre de protons Z al nucli, fet que serà clau per ordenar-ne els radis iònics al subtema següent!',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.3.3-BLOCS',
                title: 'Regla de determinació de període, bloc i grup (1–18)',
                kind: 'table',
                description: 'Càlcul directe de la posició a la taula periòdica des de la configuració.',
                didactic_purpose: 'Evitar errors entre la numeració antiga (IA–VIIIA) i la IUPAC (1–18).',
                alt_text: 'Taula amb les fórmules per obtenir el bloc i el grup (1 a 18) segons l’acabament ns, np o (n-1)d.',
                table_headers: ['Terminació (Moeller)', 'Bloc', 'Grup (1–18)', 'Exemple'],
                table_rows: [
                  ['nsᵃ (a = 1, 2)', 's', 'Grup = a', '[Ne] 3s² → Període 3, Bloc s, Grup 2'],
                  ['ns² npᵇ (b = 1..6)', 'p', 'Grup = 12 + b', '[Ne] 3s² 3p⁵ → Període 3, Bloc p, Grup 17'],
                  ['ns² (n−1)dᶜ (c = 1..10)', 'd', 'Grup = 2 + c', '[Ar] 4s² 3d⁶ → Període 4, Bloc d, Grup 8'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.3.3, p. 4',
              },
              {
                resource_id: 'VIS-QUI-1.3.3-ISO',
                title: 'Exemple de sèrie isoelectrònica (18 electrons, [Ar])',
                kind: 'schema',
                description: 'Espècies amb 18 electrons i càrrega nuclear Z creixent.',
                didactic_purpose: 'Espècies amb 18 electrons i càrrega nuclear Z creixent.',
                alt_text: 'Esquema visual: Exemple de sèrie isoelectrònica (18 electrons, [Ar]).',
                summary_points: [
                  'P³⁻ (Z=15, 18 e⁻), S²⁻ (Z=16, 18 e⁻), Cl⁻ (Z=17, 18 e⁻), Ar (Z=18, 18 e⁻), K⁺ (Z=19, 18 e⁻), Ca²⁺ (Z=20, 18 e⁻).',
                  'Totes tenen la configuració 1s² 2s² 2p⁶ 3s² 3p⁶.',
                  'Atenció: no confondre àtoms neutres i ions; la càrrega modifica el nombre d’electrons però NO canvia el nombre atòmic Z.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.3.3, p. 4',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.3.3-01',
                title: 'Ubicació a partir de la configuració electrònica (1.3.3 · #1)',
                statement:
                  'Donats els elements amb configuracions electròniques en estat fonamental:\n• A: 1s² 2s² 2p⁶ 3s² 3p³\n• B: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸ 4s²\nIndica per a cadascun el nombre atòmic Z, el període, el bloc i el grup (1–18).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Determinar grup, període i bloc a partir de la configuració electrònica.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'A: Z = 15, període 3, bloc p, grup 15 (fòsfor). B: Z = 28, període 4, bloc d, grup 10 (níquel).',
                step_by_step_solution: [
                  '1. A: suma d’electrons = 15; n màxim = 3 (període 3); acaba en 3p³ (bloc p) → grup = 12 + 3 = 15.',
                  '2. B: suma d’electrons = 28; n màxim = 4 (període 4); el darrer subnivell omplert per Moeller és 3d⁸ (bloc d) → grup = 2 + 8 = 10.',
                ],
                rubric: ['Dades correctes per a A (0,5 p).', 'Dades correctes per a B (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.3-02',
                title: 'Configuració a partir de grup i període (1.3.3 · #2)',
                statement:
                  'Un element X es troba al període 4 i al grup 16 de la taula periòdica. Escriu-ne la configuració electrònica completa, indica’n el bloc i dedueix el seu nombre atòmic Z.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Determinar la configuració electrònica a partir de grup i període.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁴; bloc p; Z = 34 (seleni).',
                step_by_step_solution: [
                  '1. Grup 16 pertany al bloc p (12 + 4 = 16) → acaba en np⁴.',
                  '2. Període 4 → n = 4 → acaba en 4s² 4p⁴ (amb 3d¹⁰ ple al mig).',
                  '3. Z = 18 (Ar) + 10 + 2 + 4 = 34.',
                ],
                rubric: ['Configuració completa incloent 3d¹⁰ (0,5 p).', 'Bloc p i Z = 34 (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.3-03',
                title: 'Identificació d’espècies isoelectròniques (1.3.3 · #3)',
                statement:
                  'D’entre les espècies següents: O²⁻ (Z=8), F (Z=9), Na⁺ (Z=11), Mg⁺ (Z=12), Al³⁺ (Z=13), Cl⁻ (Z=17), quines formen una sèrie isoelectrònica? Escriu la configuració comuna.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar sèries d’espècies isoelectròniques.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'O²⁻, Na⁺ i Al³⁺ són isoelectrònics (tots tres tenen 10 electrons, configuració 1s² 2s² 2p⁶). F té 9 e⁻, Mg⁺ té 11 e⁻ i Cl⁻ té 18 e⁻.',
                step_by_step_solution: [
                  '1. O²⁻: 8 + 2 = 10 e⁻; F: 9 e⁻; Na⁺: 11 − 1 = 10 e⁻; Mg⁺: 12 − 1 = 11 e⁻; Al³⁺: 13 − 3 = 10 e⁻; Cl⁻: 17 + 1 = 18 e⁻.',
                  '2. Les espècies amb 10 e⁻ comparteixen la configuració 1s² 2s² 2p⁶.',
                ],
                rubric: ['Recompte d’electrons correcte (0,5 p).', 'Selecció d’O²⁻, Na⁺, Al³⁺ i configuració 1s²2s²2p⁶ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.3-04',
                title: 'Ubicació d’un àtom a partir del seu anió (1.3.3 · #4)',
                statement:
                  'L’ió X²⁻ té la configuració electrònica 1s² 2s² 2p⁶ 3s² 3p⁶. Determina el nombre atòmic Z de l’element X neutre, el seu període, el seu grup i el seu bloc.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar la configuració d’un ió amb la posició de l’element neutre.',
                rule_id: 'QUI-B1-CONF-ELEC',
                correct_answer:
                  'X²⁻ té 18 electrons, per tant l’àtom neutre X té 16 electrons (Z = 16, configuració [Ne] 3s² 3p⁴). Està al període 3, grup 16 i bloc p (sofre).',
                step_by_step_solution: [
                  '1. L’anió X²⁻ ha guanyat 2 electrons respecte a X neutre → X té 18 − 2 = 16 e⁻ (Z = 16).',
                  '2. Configuració de X: 1s² 2s² 2p⁶ 3s² 3p⁴ → període 3, bloc p, grup 12 + 4 = 16.',
                ],
                rubric: ['Deducció correcta de Z = 16 (0,5 p).', 'Període 3, grup 16 i bloc p (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-133-01',
              'CARD-QUI-133-02',
              'CARD-QUI-133-03',
              'CARD-QUI-133-04',
              'CARD-QUI-133-05',
            ],
            prerequisites: ['QUI-1.2.3'],
            related_subtopics: ['QUI-1.3.4'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.3.4',
            topic_id: 'QUI-T1.3',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.3.4',
            title: 'Propietats periòdiques i justificació teòrica',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-PROP-PER'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.3.4, p. 4 i Precisions p. 11',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Definir radi atòmic/iònic, energia d’ionització, afinitat electrònica i electronegativitat.',
              'Justificar les tendències periòdiques mitjançant el model de càrrega de l’àtom / càrrega nuclear efectiva i apantallament.',
              'Evitar l’error de justificar només per la posició a la taula (la posició serveix per predir, no per justificar).',
            ],
            key_concepts: [
              'Radi atòmic i radi iònic',
              'Energia d’ionització (definició i signe positiu)',
              'Afinitat electrònica i electronegativitat',
              'Càrrega nuclear efectiva (Z_ef) i apantallament',
            ],
            theory_summary:
              'En baixar en un grup augmenta el nombre de capes (nivell n), cosa que fa créixer el radi i disminuir l’energia d’ionització. En avançar en un període els electrons entren al mateix nivell però augmenta Z (càrrega nuclear efectiva més gran i apantallament similar), de manera que el núvol es contreu i costa més arrencar un electró.',
            theory_sections: [
              {
                title: '1. Criteri estricte PAU 2027 (SRC-QUI-01, p. 11)',
                body: '⚠️ Regla d’or PAU 2027: Les propietats periòdiques s’han de justificar SEMPRE a partir de models teòrics (model de càrrega de l’àtom / càrrega nuclear efectiva Z_ef, apantallament i nivell energètic n / distància al nucli). Dir simplement «el radi augmenta cap avall i cap a l’esquerra perquè és la tendència de la taula» NO serveix com a justificació: la posició només serveix per predir, mai per justificar.',
              },
              {
                title: '2. El model de càrrega nuclear efectiva (Z_ef) i nivell energètic (n)',
                body: 'L’atracció que sent un electró de valència cap al nucli depèn de dos factors:\n• Nombre de capes ocupades (nivell n): en baixar en un grup s’afegeixen capes electròniques noves, els electrons externs queden molt més lluny del nucli i més apantallats pels electrons interns → l’atracció neta sobre els electrons de valència disminueix.\n• Càrrega nuclear efectiva (Z_ef = Z − σ, on σ és l’apantallament dels electrons interns): en avançar d’esquerra a dreta en un mateix període, els electrons entren al mateix nivell n (apantallament σ gairebé constant) mentre el nombre de protons Z augmenta. Per tant, Z_ef creix i el nucli atrau amb més força el núvol electrònic.',
              },
              {
                title: '3. Definicions i justificació de les quatre propietats principals',
                body: '• Radi atòmic: meitat de la distància entre dos nuclis idèntics units. Augmenta en baixar en un grup (més capes n) i disminueix en avançar en un període (mateix n, major Z_ef que contreu el núvol).\n• Radi iònic:\n  – Un catió (M⁺) és sempre més petit que el seu àtom neutre (M), perquè perd la capa externa o disminueixen les repulsions electró-electró amb la mateixa càrrega nuclear Z.\n  – Un anió (X⁻) és sempre més gran que el seu àtom neutre (X), perquè en guanyar electrons augmenta la repulsió interelectrònica.\n  – En una sèrie isoelectrònica (mateix nombre d’electrons), el radi disminueix en augmentar Z (més protons atrauen el mateix núvol).\n• Primera energia d’ionització (EI₁): energia mínima necessària per arrencar l’electró més extern d’un àtom neutre en estat gasós i fonamental: X(g) → X⁺(g) + e⁻ (sempre positiva, endotèrmica). Disminueix en baixar en un grup (electró més llunyà i apantallat) i augmenta en avançar en un període (major Z_ef).\n• Afinitat electrònica (AE): variació d’energia quan un àtom neutre gasós capta un electró: X(g) + e⁻ → X⁻(g). En general és més favorable (més negativa/exotèrmica) com més petit és l’àtom i major és Z_ef (halògens).\n• Electronegativitat (EN): tendència d’un àtom dins d’un enllaç químic a atraure cap a si els electrons compartits. Augmenta cap amunt en un grup i cap a la dreta en un període (el fluor, F, és el més electronegatiu; els gasos nobles no tenen EN en escala de Pauling).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.3.4-TEND',
                title: 'Tendències periòdiques i la seva justificació física',
                kind: 'table',
                description: 'Resum de variació en grup i període amb el mecanisme teòric obligatori.',
                didactic_purpose: 'Assegurar justificacions basades en n, apantallament i Z_ef.',
                alt_text: 'Taula de radi atòmic, energia d’ionització, afinitat electrònica i electronegativitat amb justificació en grup i període.',
                table_headers: ['Propietat', 'En baixar en un grup', 'En avançar en un període', 'Justificació física clau'],
                table_rows: [
                  ['Radi atòmic', 'Augmenta', 'Disminueix', 'Grup: augmenta n (més capes). Període: mateix n, augmenta Z_ef (contracció)'],
                  ['Energia d’ionització (EI)', 'Disminueix', 'Augmenta', 'Grup: e⁻ més llunyà i apantallat. Període: major Z_ef, costa més arrencar e⁻'],
                  ['Afinitat electrònica (mòdul)', 'Disminueix (en general)', 'Augmenta (en general)', 'Major Z_ef i menor radi faciliten atraure un electró addicional'],
                  ['Electronegativitat (EN)', 'Disminueix', 'Augmenta', 'Àtoms petits amb alta Z_ef atrauen amb força el parell enllaçant'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.3.4, p. 4 i p. 11',
              },
              {
                resource_id: 'VIS-QUI-1.3.4-IONS',
                title: 'Comparació de radis: àtom neutre vs. ions i sèries isoelectròniques',
                kind: 'schema',
                description: 'Regles ràpides per ordenar radis iònics sense errors.',
                didactic_purpose: 'Regles ràpides per ordenar radis iònics sense errors.',
                alt_text: 'Esquema visual: Comparació de radis: àtom neutre vs. ions i sèries isoelectròniques.',
                summary_points: [
                  'Mateix element: r(catió) < r(àtom neutre) < r(anió)  [Ex: r(Fe³⁺) < r(Fe²⁺) < r(Fe)].',
                  'Sèrie isoelectrònica (mateix nombre d’e⁻): com més gran és Z (protons), més petit és el radi.',
                  'Exemple (10 e⁻): r(Al³⁺) < r(Mg²⁺) < r(Na⁺) < r(Ne) < r(F⁻) < r(O²⁻) < r(N³⁻).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.3.4, p. 4',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.3.4-01',
                title: 'Ordenació i justificació teòrica d’energia d’ionització (1.3.4 · #1)',
                statement:
                  'Ordena de menor a major la primera energia d’ionització dels elements següents: Li (Z=3), C (Z=6), F (Z=9) i K (Z=19). Justifica l’ordre basant-te en el model atòmic (no únicament en la posició a la taula).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Justificar tendències periòdiques mitjançant Z_ef, apantallament i nivell energètic.',
                rule_id: 'QUI-B1-PROP-PER',
                correct_answer: 'K < Li < C < F.',
                step_by_step_solution: [
                  '1. K (4s¹) té l’electró de valència al nivell n=4, més allunyat del nucli i més apantallat que el Li (2s¹, n=2), per això té menor EI que el Li.',
                  '2. Li (2s¹), C (2s²2p²) i F (2s²2p⁵) tenen els electrons de valència al mateix nivell n=2 (apantallament similar), però augmenta Z (3 → 6 → 9) i, per tant, augmenta la càrrega nuclear efectiva Z_ef.',
                  '3. A major Z_ef, l’electró extern està més fortament atret i cal més energia per arrencar-lo: Li < C < F.',
                ],
                rubric: ['Ordre correcte K < Li < C < F (0,3 p).', 'Justificació de K vs. Li per nivell n/apantallament (0,35 p).', 'Justificació de Li < C < F per Z_ef (0,35 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.4-02',
                title: 'Radis en una sèrie isoelectrònica (1.3.4 · #2)',
                statement:
                  'Ordena de menor a major radi les espècies següents i justifica-ho: S²⁻ (Z=16), Cl⁻ (Z=17), K⁺ (Z=19) i Ca²⁺ (Z=20).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Justificar el radi iònic en sèries isoelectròniques.',
                rule_id: 'QUI-B1-PROP-PER',
                correct_answer: 'Ca²⁺ < K⁺ < Cl⁻ < S²⁻.',
                step_by_step_solution: [
                  '1. Comprovem que totes quatre espècies són isoelectròniques amb 18 electrons (configuració 1s² 2s² 2p⁶ 3s² 3p⁶).',
                  '2. Com que tenen el mateix nombre d’electrons i les mateixes capes, l’apantallament és equivalent, però la càrrega nuclear Z creix de 16 (S²⁻) a 20 (Ca²⁺).',
                  '3. A major nombre de protons, major atracció sobre els 18 electrons i menor radi.',
                ],
                rubric: ['Identifica que són isoelectròniques amb 18 e⁻ (0,4 p).', 'Ordre Ca²⁺ < K⁺ < Cl⁻ < S²⁻ justificat per Z (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.4-03',
                title: 'Equació i signe de l’energia d’ionització (1.3.4 · #3)',
                statement:
                  'Escriu l’equació química que representa la segona energia d’ionització del magnesi (Mg) i indica si té signe positiu o negatiu, justificant per què és molt superior a la primera energia d’ionització.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Definir l’energia d’ionització i justificar-ne el signe i les successives ionitzacions.',
                rule_id: 'QUI-B1-PROP-PER',
                correct_answer:
                  'Mg⁺(g) → Mg²⁺(g) + e⁻; signe positiu (endotèrmic), ja que sempre cal aportar energia per vèncer l’atracció electrostàtica nucli-electró. EI₂ > EI₁ perquè arrenquem un electró d’una espècie ja carregada positivament (Mg⁺), on la repulsió entre electrons ha disminuït.',
                step_by_step_solution: [
                  '1. Equació: Mg⁺(g) → Mg²⁺(g) + e⁻ (estat gasós obligatori!).',
                  '2. Signe: positiu (procés endotèrmic).',
                  '3. Comparació: a Mg⁺ hi ha 12 protons atraient només 11 electrons, per la qual cosa els electrons estan més fortament retinguts que a Mg neutre.',
                ],
                rubric: ['Equació correcta en fase gasosa (0,4 p).', 'Signe positiu justificat (0,3 p).', 'Raonament EI₂ > EI₁ (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.3.4-04',
                title: 'Excepció en la segona energia d’ionització del sodi (1.3.4 · #4)',
                statement:
                  'Per què el sodi (Z = 11) té una primera energia d’ionització baixa (496 kJ·mol⁻¹), però la seva segona energia d’ionització fa un salt gegantí fins a 4562 kJ·mol⁻¹?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar la configuració electrònica amb les energies d’ionització successives.',
                rule_id: 'QUI-B1-PROP-PER',
                correct_answer:
                  'El primer electró arrencat és l’únic del nivell n=3 (3s¹), molt apantallat i llunyà. En canvi, el segon electró s’ha d’arrencar de la capa interna tancada n=2 (2p⁶ del Na⁺), molt més propera al nucli i amb menor apantallament.',
                step_by_step_solution: [
                  '1. Na: 1s² 2s² 2p⁶ 3s¹ → Na⁺: 1s² 2s² 2p⁶.',
                  '2. Passar de n=3 a una capa interna n=2 suposa una reducció dràstica de distància i d’apantallament, disparant l’energia necessària.',
                ],
                rubric: ['Identifica el canvi de capa n=3 a n=2 (0,5 p).', 'Justifica per menor distància i menor apantallament (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-134-01',
              'CARD-QUI-134-02',
              'CARD-QUI-134-03',
              'CARD-QUI-134-04',
              'CARD-QUI-134-05',
            ],
            prerequisites: ['QUI-1.3.3'],
            related_subtopics: ['QUI-1.4.1'],
            content_status: 'complete',
          },
        ],
      },
      {
        topic_id: 'QUI-T1.4',
        block_id: 'QUI-B1',
        subject: 'QUIMICA',
        code: '1.4',
        title: 'Enllaç químic i forces intermoleculars',
        description:
          'Tipus d’enllaç, estructures de Lewis, geometria RPECV, polaritat, cicle de Born-Haber, enllaç metàl·lic i forces intermoleculars.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-1.4.1',
            topic_id: 'QUI-T1.4',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.4.1',
            title: 'Predicció i justificació del tipus d’enllaç',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-BORN-HABER', 'QUI-B1-LEWIS'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.4.1, p. 4',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Predir si l’enllaç serà iònic, covalent o metàl·lic a partir de la naturalesa metàl·lica/no-metàl·lica i electronegativitat dels elements.',
            ],
            key_concepts: ['Enllaç iònic', 'Enllaç covalent', 'Enllaç metàl·lic', 'Electronegativitat'],
            theory_summary:
              'L’enllaç iònic s’estableix habitualment entre un metall (baixa energia d’ionització) i un no-metall (alta afinitat electrònica); el covalent entre no-metalls que comparteixen electrons; i el metàl·lic entre àtoms metàl·lics amb electrons de valència deslocalitzats.',
            theory_sections: [
              {
                title: '1. Per què s’enllacen els àtoms? Estabilitat energètica',
                body: 'Dos àtoms formen un enllaç químic quan l’estat enllaçat té una energia potencial menor (és més estable) que els àtoms separats. Aquesta estabilització s’aconsegueix redistribuint els electrons de valència per tendir a configuracions electròniques estables (regla de l’octet o duplet en H).',
              },
              {
                title: '2. Els tres grans tipus d’enllaç intramolecular',
                body: 'Segons l’electronegativitat (EN) i l’energia d’ionització (EI) dels àtoms implicats, distingim:\n• Enllaç iònic (metall + no-metall; diferència d’EN gran, ΔEN elevada): el metall (baixa EI, baixa EN) cedeix electrons al no-metall (alta EN, AE favorable), formant cations i anions que s’atrauen electrostàticament en una xarxa cristal·lina tridimensional (p. ex. NaCl, MgO, CaF₂).\n• Enllaç covalent (no-metall + no-metall; tots dos amb EN elevada i ΔEN petita o moderada): cap dels dos pot arrencar electrons a l’altre, de manera que comparteixen un o més parells d’electrons.\n  – Covalent apolar (pur): entre àtoms iguals o amb ΔEN ≈ 0 (H₂, Cl₂, CH₄).\n  – Covalent polar: entre no-metalls diferents (ΔEN ≠ 0), on l’àtom més electronegatiu atrau més el parell compartit generant càrregues parcials δ⁺ i δ⁻ (HCl, H₂O, NH₃).\n• Enllaç metàl·lic (metall + metall; tots dos amb baixa EI i baixa EN): els àtoms cedeixen electrons de valència que queden deslocalitzats en un núvol electrònic comú al voltant dels cations metàl·lics (Fe, Cu, Al, aliatges).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.4.1-PRED',
                title: 'Guia de predicció del tipus d’enllaç',
                kind: 'table',
                description: 'Criteris pràctics basats en el caràcter metàl·lic i l’electronegativitat.',
                didactic_purpose: 'Classificar qualsevol substància binària o elemental a les PAU.',
                alt_text: 'Taula per predir l’enllaç iònic, covalent o metàl·lic a partir de la naturalesa dels elements i diferència d’electronegativitat.',
                table_headers: ['Elements combinats', 'Electronegativitat / EI', 'Mecanisme electrònic', 'Tipus d’enllaç i exemple'],
                table_rows: [
                  ['Metall + No-metall', 'ΔEN gran (metall baixa EI, no-metall alta EN)', 'Transferència d’e⁻ (cations + anions)', 'Iònic (NaCl, CaO, KBr)'],
                  ['No-metall + No-metall', 'Tots dos alta EN (ΔEN petita/moderada)', 'Compartició de parells d’e⁻', 'Covalent (CO₂, H₂O, diamant)'],
                  ['Metall + Metall', 'Tots dos baixa EN i baixa EI', 'Electrons deslocalitzats en xarxa de cations', 'Metàl·lic (Cu, Fe, Na)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.1, p. 4',
              },
              {
                resource_id: 'VIS-QUI-1.4.1-CONT',
                title: 'Continuïtat del caràcter de l’enllaç segons ΔEN',
                kind: 'schema',
                description: 'De l’enllaç covalent pur a l’enllaç iònic.',
                didactic_purpose: 'De l’enllaç covalent pur a l’enllaç iònic.',
                alt_text: 'Esquema visual: Continuïtat del caràcter de l’enllaç segons ΔEN.',
                summary_points: [
                  'ΔEN = 0 → Covalent apolar (distribució simètrica del parell compartit, p. ex. Cl₂).',
                  'ΔEN moderada → Covalent polar (dipol δ⁺—δ⁻, p. ex. HCl).',
                  'ΔEN molt gran → Iònic (transferència pràcticament completa, p. ex. CsF, NaCl).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.1, p. 4',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.4.1-01',
                title: 'Predicció d’enllaç a partir de configuracions (1.4.1 · #1)',
                statement:
                  'Dos elements A i B tenen configuracions electròniques A: [Ne] 3s¹ i B: [Ne] 3s² 3p⁵.\na) Quin tipus d’enllaç formaran A amb B, B amb si mateix (B₂) i A amb si mateix?\nb) Escriu la fórmula del compost format entre A i B.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Predir el tipus d’enllaç a partir de la naturalesa dels elements.',
                rule_id: 'QUI-B1-LEWIS',
                correct_answer:
                  'a) A–B: enllaç iònic (A és un metall alcalí amb baixa EI i B un halogen molt electronegatiu). B₂: covalent apolar (dos no-metalls idèntics). A–A: metàl·lic. b) AB (NaCl).',
                step_by_step_solution: [
                  '1. A (Z=11, Na) és un metall del grup 1; B (Z=17, Cl) és un no-metall del grup 17.',
                  '2. Metall + no-metall → iònic (Na⁺Cl⁻); no-metall + no-metall → covalent (Cl₂); metall + metall → metàl·lic (Na).',
                ],
                rubric: ['Identifica correctament els tres enllaços (0,75 p).', 'Fórmula AB / NaCl (0,25 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.1-02',
                title: 'Covalent apolar vs. polar (1.4.1 · #2)',
                statement:
                  'Tant l’oxigen molecular (O₂) com el clorur d’hidrogen (HCl) presenten enllaç covalent. En què es diferencien els seus enllaços respecte a la distribució de la càrrega elèctrica?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Diferenciar enllaç covalent polar i apolar segons l’electronegativitat.',
                rule_id: 'QUI-B1-LEWIS',
                correct_answer:
                  'En O₂ els dos àtoms tenen idèntica electronegativitat (ΔEN = 0) i el parell compartit se situa simètricament (covalent apolar). En HCl el clor és molt més electronegatiu que l’H i atrau més el parell compartit, creant un dipol δ⁺(H)–Cl(δ⁻) (covalent polar).',
                step_by_step_solution: [
                  '1. O₂: àtoms idèntics → ΔEN = 0 → apolar.',
                  '2. HCl: EN(Cl) > EN(H) → asimetria electrònica → enllaç covalent polar.',
                ],
                rubric: ['Explica ΔEN = 0 en O₂ (0,5 p).', 'Explica asimetria i càrregues parcials δ⁺/δ⁻ en HCl (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.1-03',
                title: 'Excepció aparent en compostos amb metalls de transició o hidrogen (1.4.1 · #3)',
                statement:
                  'Classifica segons el tipus d’enllaç principal les substàncies següents: CaF₂, NH₃, Cu i SiO₂.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Predir el tipus d’enllaç de substàncies habituals.',
                rule_id: 'QUI-B1-BORN-HABER',
                correct_answer:
                  'CaF₂: iònic (metall Ca + no-metall F). NH₃: covalent (no-metalls N + H). Cu: metàl·lic (metall). SiO₂: covalent (xarxa covalent entre no-metall/semimetall Si i no-metall O).',
                step_by_step_solution: [
                  '1. CaF₂: metall alcalinotèrri + halogen → iònic.',
                  '2. NH₃: dos no-metalls → molecular covalent.',
                  '3. Cu: metall pur → metàl·lic.',
                  '4. SiO₂: silici i oxigen comparteixen electrons formant xarxa covalent.',
                ],
                rubric: ['0,25 punts per cada substància classificada correctament.'],
              },
              {
                exercise_id: 'EX-QUI-1.4.1-04',
                title: 'Enllaços dins d’un compost ternari com NaOH (1.4.1 · #4)',
                statement:
                  'L’hidròxid de sodi (NaOH) és un sòlid cristal·lí format per cations Na⁺ i anions OH⁻. Quins dos tipus d’enllaç coexisteixen en aquest compost?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Identificar la coexistència d’enllaços iònics i covalents en compostos amb ions poliatòmics.',
                rule_id: 'QUI-B1-LEWIS',
                correct_answer:
                  'Coexisteixen l’enllaç iònic (atracció electrostàtica entre els cations Na⁺ i els anions OH⁻) i l’enllaç covalent polar (entre l’O i l’H dins de l’ió poliatòmic hidròxid OH⁻).',
                step_by_step_solution: [
                  '1. Entre Na⁺ i OH⁻ hi ha transferència electrònica / atracció iònica.',
                  '2. Dins de l’anió OH⁻, l’oxigen i l’hidrogen (dos no-metalls) comparteixen un parell d’electrons mitjançant enllaç covalent polar.',
                ],
                rubric: ['Identifica enllaç iònic Na⁺/OH⁻ (0,5 p).', 'Identifica enllaç covalent O–H dins OH⁻ (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-141-01',
              'CARD-QUI-141-02',
              'CARD-QUI-141-03',
              'CARD-QUI-141-04',
              'CARD-QUI-141-05',
            ],
            prerequisites: ['QUI-1.3.4'],
            related_subtopics: ['QUI-1.4.2', 'QUI-1.4.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.4.2',
            topic_id: 'QUI-T1.4',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.4.2',
            title: 'Energia d’enllaç, xarxes cristal·lines 3D i propietats macroscòpiques',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-FUERZAS-INTERMOL'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.4.2, p. 4',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Diferenciar substàncies moleculars de sòlids covalents (xarxes 3D com diamant o SiO₂), cristalls iònics i metalls segons les seves propietats físiques.',
            ],
            key_concepts: ['Substàncies moleculars', 'Xarxes covalents 3D', 'Punts de fusió, duresa i conductivitat'],
            theory_summary:
              'Les propietats físiques d’una substància depenen del tipus de forces que cal vèncer per fondre-la o dissoldre-la: trencar enllaços covalents d’una xarxa 3D requereix moltíssima més energia que separar molècules discretes unides només per forces intermoleculars.',
            theory_sections: [
              {
                title: '1. Energia i longitud d’enllaç covalent',
                body: 'L’energia d’enllaç és l’energia necessària per trencar 1 mol d’un determinat enllaç en estat gasós (sempre positiva). Com més parells d’electrons es comparteixen entre dos àtoms (enllaç triple > doble > simple), l’enllaç és més curt i més fort (major energia d’enllaç).',
              },
              {
                title: '2. Els quatre tipus de sòlids i les seves propietats macroscòpiques',
                body: 'No hem de confondre el tipus d’enllaç amb l’estat d’agregació sense mirar si hi ha molècules discretes o xarxes infinites:\n1. Substàncies moleculars covalents (CO₂, H₂O, I₂, glucosa): formades per molècules discretes. En fondre o bullir NO es trenquen enllaços covalents, només les febles forces intermoleculars! Per això tenen punts de fusió i ebullició baixos i no condueixen l’electricitat.\n2. Xarxes covalents o sòlids atòmics 3D (diamant C, grafit C, sílice SiO₂): tots els àtoms estan units per enllaços covalents forts en una xarxa contínua. Tenen punts de fusió altíssims (>1500–3500 °C), són molt durs (excepte el grafit en làmines) i insolubles. El diamant és aïllant, però el grafit condueix l’electricitat pels seus electrons π deslocalitzats entre làmines.\n3. Cristalls iònics (NaCl, CaO): xarxa 3D de cations i anions. Punts de fusió alts, durs però fràgils (en desplaçar una capa s’enfronten càrregues del mateix signe i es repel·leixen), solubles sovint en aigua. No condueixen en estat sòlid (ions fixos), però SÍ fosos o en dissolució aquosa (ions mòbils).\n4. Cristalls metàl·lics (Fe, Cu, Al): cations en un mar d’electrons deslocalitzats. Conductors elèctrics i tèrmics tant en sòlid com fosos, mal·leables i dúctils.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.4.2-SOLIDS',
                title: 'Propietats macroscòpiques segons l’estructura microscòpica',
                kind: 'table',
                description: 'Taula comparativa clau per a preguntes PAU d’identificació de substàncies.',
                didactic_purpose: 'Associar dades experimentals (punt de fusió, conductivitat, solubilitat) amb el tipus de xarxa o molècula.',
                alt_text: 'Taula comparativa de sòlids moleculars, xarxes covalents, cristalls iònics i metalls.',
                table_headers: ['Tipus de sòlid', 'Partícules i forces a vèncer en fondre', 'Punt de fusió', 'Conductivitat elèctrica', 'Exemples'],
                table_rows: [
                  ['Molecular covalent', 'Molècules (forces intermoleculars)', 'Baix', 'No condueix (ni sòlid ni fos)', 'I₂, CO₂, H₂O'],
                  ['Xarxa covalent 3D', 'Àtoms (enllaços covalents forts)', 'Molt alt', 'No (excepte grafit)', 'Diamant, SiO₂'],
                  ['Cristall iònic', 'Cations i anions (atracció iònica)', 'Alt', 'Només fos o dissolt (no en sòlid)', 'NaCl, MgO'],
                  ['Metall', 'Cations + núvol d’electrons', 'Moderat a molt alt', 'Sempre (sòlid i fos)', 'Cu, Fe, Al'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.2, p. 4',
              },
              {
                resource_id: 'VIS-QUI-1.4.2-FRAGIL',
                title: 'Per què els cristalls iònics són fràgils i els metalls mal·leables?',
                kind: 'schema',
                description: 'Resposta mecànica de totes dues xarxes davant d’un cop.',
                didactic_purpose: 'Resposta mecànica de totes dues xarxes davant d’un cop.',
                alt_text: 'Esquema visual: Per què els cristalls iònics són fràgils i els metalls mal·leables?.',
                summary_points: [
                  'Cristall iònic: un desplaçament d’una capa fa coincidir cations amb cations (+/+) i anions amb anions (−/−) → repulsió electrostàtica brusca → el cristall es trenca (fràgil).',
                  'Metall: en desplaçar-se les capes de cations, el mar d’electrons mòbils s’adapta contínuament mantenint la cohesió → deformació sense fractura (mal·leable).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.2 i 1.4.5, p. 4–5',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.4.2-01',
                title: 'CO₂ vs. SiO₂: molecular vs. xarxa 3D (1.4.2 · #1)',
                statement:
                  'Tant el diòxid de carboni (CO₂) com el diòxid de silici (SiO₂) estan formats per àtoms units per enllaços covalents. Tanmateix, a 25 °C el CO₂ és un gas i el SiO₂ és un sòlid amb punt de fusió superior a 1600 °C. Explica aquesta diferència.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Diferenciar substàncies moleculars de sòlids covalents (xarxes 3D).',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'El CO₂ forma molècules discretes apolars unides entre si només per febles forces de dispersió (fàcils de trencar). El SiO₂ forma una xarxa covalent tridimensional contínua, de manera que per fondre’l cal trencar forts enllaços covalents Si–O.',
                step_by_step_solution: [
                  '1. CO₂: estructura molecular; en canviar d’estat només es trenquen forces intermoleculars de London.',
                  '2. SiO₂: estructura gegant 3D; fondre implica trencar enllaços covalents intramoleculars molt energètics.',
                ],
                rubric: ['Identifica CO₂ com a molecular amb forces de dispersió (0,5 p).', 'Identifica SiO₂ com a xarxa covalent 3D (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.2-02',
                title: 'Identificació de quatre sòlids per propietats (1.4.2 · #2)',
                statement:
                  'Disposem de quatre sòlids A, B, C i D:\n• A: T_f = 801 °C, soluble en aigua, no condueix en sòlid però sí fos.\n• B: T_f = 1085 °C, insoluble en aigua, condueix en sòlid i fos, mal·leable.\n• C: T_f = 114 °C, insoluble en aigua, no condueix mai.\n• D: T_f > 3500 °C, molt dur, insoluble, no condueix mai.\nClassifica A, B, C i D segons el tipus d’enllaç o estructura (iònic, metàl·lic, molecular, xarxa covalent).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Classificar sòlids segons les seves propietats físiques.',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'A: cristall iònic (p. ex. NaCl); B: metall (p. ex. Cu); C: sòlid molecular (p. ex. I₂); D: xarxa covalent 3D (p. ex. diamant).',
                step_by_step_solution: [
                  '1. A condueix només fos/dissolt → ions mòbils només en líquid → iònic.',
                  '2. B condueix sempre i és mal·leable → metàl·lic.',
                  '3. C té T_f baix i no condueix → molecular.',
                  '4. D té T_f extremadament alt, gran duresa i no condueix → xarxa covalent 3D.',
                ],
                rubric: ['0,25 punts per cada classificació justificada.'],
              },
              {
                exercise_id: 'EX-QUI-1.4.2-03',
                title: 'Conductivitat elèctrica del NaCl sòlid vs. fos (1.4.2 · #3)',
                statement:
                  'Explica per què el clorur de sodi (NaCl) és un aïllant elèctric a temperatura ambient però condueix el corrent elèctric quan es fon o es dissol en aigua.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Explicar la conductivitat dels cristalls iònics.',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'En estat sòlid, els ions Na⁺ i Cl⁻ estan immobilitzats en posicions fixes de la xarxa cristal·lina i no poden transportar càrrega. En fondre’s o dissoldre’s, la xarxa es trenca i els ions queden lliures per desplaçar-se cap als elèctrodes.',
                step_by_step_solution: [
                  '1. La conducció elèctrica exigeix càrregues mòbils.',
                  '2. Sòlid: ions fixos → aïllant. Fos o aquós: ions mòbils → conductor iònic.',
                ],
                rubric: ['Explica immobilitat dels ions en sòlid (0,5 p).', 'Explica mobilitat dels ions fos/dissolt (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.2-04',
                title: 'Longitud i energia d’enllaç en C–C, C=C i C≡C (1.4.2 · #4)',
                statement:
                  'Ordena de menor a major energia d’enllaç i longitud d’enllaç els enllaços carboni-carboni següents: C–C, C=C i C≡C. Justifica-ho.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar l’ordre d’enllaç amb la longitud i l’energia d’enllaç.',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'Energia d’enllaç: C–C < C=C < C≡C. Longitud d’enllaç: C≡C < C=C < C–C. En augmentar el nombre de parells compartits (ordre d’enllaç), augmenta la densitat electrònica entre els nuclis, els apropa més i fa l’enllaç més fort.',
                step_by_step_solution: [
                  '1. Ordre d’enllaç creixent: simple (1) < doble (2) < triple (3).',
                  '2. Més electrons compartits entre nuclis → major atracció → menor distància internuclear i major energia necessària per trencar l’enllaç.',
                ],
                rubric: ['Ordre d’energia i longitud correctes (0,5 p).', 'Justificació electrostàtica per parells compartits (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-142-01',
              'CARD-QUI-142-02',
              'CARD-QUI-142-03',
              'CARD-QUI-142-04',
              'CARD-QUI-142-05',
            ],
            prerequisites: ['QUI-1.4.1'],
            related_subtopics: ['QUI-1.4.6'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.4.3',
            topic_id: 'QUI-T1.4',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.4.3',
            title: 'Estructures de Lewis, geometria RPECV i polaritat molecular',
            verification_status: 'CONFIRMED_2027',
            scope_condition: 'task_dependent',
            rule_ids: ['QUI-B1-LEWIS', 'QUI-B1-RPECV-GEO', 'QUI-B1-POLARIDAD'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.4.3, p. 4 i Precisions p. 11',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Dibuixar estructures de Lewis de molècules i ions incloent tots els parells no enllaçants (àtom central i àtoms adjacents).',
              'Predir geometries RPECV (AB₂, AB₃, AB₄, AB₂E₁, AB₃E₁, AB₂E₂) en molècules amb un o diversos àtoms centrals.',
              'Justificar la polaritat d’enllaç i la polaritat global de la molècula per suma vectorial de moments dipolars.',
            ],
            key_concepts: [
              'Regla de l’octet i parells solitaris',
              'Geometries RPECV: lineal, plana trigonal, tetraèdrica, piramidal trigonal, angular',
              'Polaritat d’enllaç vs. polaritat molecular',
              'Exclusions: AB₅, AB₆ i formes ressonants',
            ],
            theory_summary:
              'En les estructures de Lewis és obligatori indicar tots els parells d’electrons no enllaçants, tant de l’àtom central com dels perifèrics. A partir dels dominis electrònics al voltant de cada àtom central, la teoria RPECV permet deduir la geometria i, combinant-la amb les diferències d’electronegativitat, determinar si els dipols s’anul·len (apolar) o no (polar).',
            theory_sections: [
              {
                title: '1. Mètode segur per dibuixar estructures de Lewis (regla PAU)',
                body: '1. Comptar els electrons de valència totals (V): suma dels electrons de valència de cada àtom; si és un anió, suma la càrrega; si és un catió, resta-la.\n2. Col·locar l’àtom menys electronegatiu al centre (l’H i el F van sempre als extrems) i unir-lo als perifèrics amb enllaços simples (2 e⁻ cadascun).\n3. Completar l’octet dels àtoms perifèrics (duplet per a l’H) i posar els electrons sobrants com a parells no enllaçants a l’àtom central.\n4. Si l’àtom central no arriba a 8 electrons, convertir parells solitaris d’àtoms perifèrics (O, N, C, S) en enllaços dobles o triples.\n\n⚠️ Requisit obligatori PAU 2027: Cal dibuixar TOTS els parells no enllaçants, tant els de l’àtom central com els dels àtoms adjacents (p. ex. els 3 parells solitaris de cada Cl a CCl₄).',
              },
              {
                title: '2. Geometria molecular segons el model RPECV (VSEPR)',
                body: 'La teoria de Repulsió de Parells d’Electrons de la Capa de València (RPECV) estableix que els dominis electrònics (enllaços simples/dobles/triples = 1 domini cadascun; parells no enllaçants E = 1 domini) es disposen al voltant de l’àtom central el més lluny possible per minimitzar les repulsions.\n\nGeometries avaluables a PAU 2027:\n• 2 dominis (AB₂): lineal, 180° (ex: CO₂, BeCl₂, HCN).\n• 3 dominis: plana trigonal, 120° si és AB₃ (BF₃, H₂CO); angular, <120° si és AB₂E₁ (SnCl₂, GeCl₂).\n• 4 dominis: tetraèdrica, 109,5° si és AB₄ (CH₄, CCl₄, NH₄⁺); piramidal trigonal, ~107° si és AB₃E₁ (NH₃, PCl₃); angular, ~104,5° si és AB₂E₂ (H₂O, H₂S, OF₂).\n\nNota: en molècules amb més d’un àtom central (p. ex. CH₃OH o CH₂=CH₂), s’aplica RPECV entorn de cada àtom central per separat.',
              },
              {
                title: '3. Polaritat d’enllaç vs. polaritat global de la molècula',
                body: 'Una molècula pot tenir enllaços covalents polars i ser globalment apolar si la seva geometria simètrica fa que la suma vectorial dels moments dipolars d’enllaç s’anul·li (μ_total = 0):\n• Molècules apolars amb enllaços polars: CO₂ (lineal simètrica, dos dipols oposats iguals s’anul·len), BF₃ (plana trigonal simètrica), CCl₄ (tetraèdrica simètrica).\n• Molècules polars: H₂O (angular, els dipols no s’anul·len), NH₃ (piramidal trigonal), CHCl₃ (tetraèdrica asimètrica, àtoms perifèrics diferents), HCl.',
              },
              {
                title: '4. Restriccions oficials PAU 2027 (SRC-QUI-01, p. 4 i p. 11)',
                body: 'No són avaluables a la PAU 2027:\n• Les geometries bipiramidal trigonal (AB₅, 5 dominis) ni octaèdrica (AB₆, 6 dominis).\n• Les estructures de Lewis amb formes ressonants (no es demanen ressonàncies com la del SO₂ o O₃).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.4.3-RPECV',
                title: 'Taula de geometries RPECV avaluables a PAU 2027',
                kind: 'table',
                description: 'Només entren fins a 4 dominis electrònics (AB₅ i AB₆ estan excloses).',
                didactic_purpose: 'Relacionar el nombre de dominis enllaçants (B) i solitaris (E) amb la geometria i l’angle.',
                alt_text: 'Taula RPECV per a AB2, AB3, AB2E1, AB4, AB3E1 i AB2E2 amb angles i exemples.',
                table_headers: ['Fórmula RPECV', 'Dominis totals', 'Parells solitaris (E)', 'Geometria molecular', 'Angle orientatiu', 'Exemples'],
                table_rows: [
                  ['AB₂', '2', '0', 'Lineal', '180°', 'CO₂, BeCl₂, HCN'],
                  ['AB₃', '3', '0', 'Plana trigonal', '120°', 'BF₃, BH₃, H₂CO'],
                  ['AB₂E₁', '3', '1', 'Angular', '< 120°', 'SnCl₂, GeF₂'],
                  ['AB₄', '4', '0', 'Tetraèdrica', '109,5°', 'CH₄, CCl₄, NH₄⁺'],
                  ['AB₃E₁', '4', '1', 'Piramidal trigonal', '~107°', 'NH₃, PCl₃, H₃O⁺'],
                  ['AB₂E₂', '4', '2', 'Angular', '~104,5°', 'H₂O, H₂S, OF₂'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.3, p. 4 i p. 11',
              },
              {
                resource_id: 'VIS-QUI-1.4.3-POL',
                title: 'Checklist de polaritat molecular',
                kind: 'schema',
                description: 'Com justificar sense errors si una molècula és polar o apolar.',
                didactic_purpose: 'Com justificar sense errors si una molècula és polar o apolar.',
                alt_text: 'Esquema visual: Checklist de polaritat molecular.',
                summary_points: [
                  'Pas 1: Analitzar la polaritat de cada enllaç (diferència d’electronegativitat ΔEN).',
                  'Pas 2: Determinar la geometria molecular (RPECV).',
                  'Pas 3: Sumar vectorialment els moments dipolars: si tots els àtoms perifèrics són iguals i no hi ha parells solitaris (AB₂, AB₃, AB₄), μ_total = 0 → APOLAR; si hi ha asimetria o parells solitaris (AB₂E₁, AB₃E₁, AB₂E₂, o substituents diferents), μ_total ≠ 0 → POLAR.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.3, p. 4',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.4.3-01',
                title: 'Lewis, RPECV i polaritat de NH₃ i BF₃ (1.4.3 · #1)',
                statement:
                  'Per a les molècules d’amoníac (NH₃) i trifluorur de bor (BF₃):\na) Dibuixa (o descriu amb tots els parells enllaçants i no enllaçants) l’estructura de Lewis de cadascuna (recorda que el bor és hipovalent amb 6 e⁻).\nb) Prediu-ne la geometria segons RPECV i els angles d’enllaç aproximats.\nc) Justifica quina és polar i quina és apolar.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Dibuixar Lewis amb tots els parells no enllaçants, predir RPECV i justificar polaritat.',
                rule_id: 'QUI-B1-RPECV-GEO',
                correct_answer:
                  'a) NH₃: N unit per 3 enllaços simples a 3 H i 1 parell solitari sobre el N. BF₃: B unit per 3 enllaços simples a 3 F, i cada F té 3 parells solitaris (9 parells solitaris en total). b) NH₃: AB₃E₁ → piramidal trigonal (~107°); BF₃: AB₃ → plana trigonal (120°). c) NH₃ és polar (els 3 dipols N–H i el parell solitari no s’anul·len); BF₃ és apolar (els 3 dipols B–F iguals a 120° s’anul·len per simetria).',
                step_by_step_solution: [
                  '1. Electrons de valència: NH₃ té 5 + 3(1) = 8 e⁻ → 3 enllaços + 1 parell solitari a N. BF₃ té 3 + 3(7) = 24 e⁻ → 3 enllaços + 3 parells solitaris a cada F.',
                  '2. Dominis: N té 4 dominis (3 enllaçants + 1 solitari) → piramidal trigonal; B té 3 dominis enllaçants → plana trigonal.',
                  '3. Polaritat: suma vectorial nul·la en BF₃ (apolar) i no nul·la en NH₃ (polar).',
                ],
                rubric: ['Lewis amb tots els parells no enllaçants als F i N (0,35 p).', 'Geometries RPECV correctes (0,35 p).', 'Justificació vectorial de polaritat (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.3-02',
                title: 'Comparació de CO₂ i H₂O (1.4.3 · #2)',
                statement:
                  'Tant CO₂ com H₂O tenen fórmula empírica de tipus AB₂. Explica mitjançant les seves estructures de Lewis i la teoria RPECV per què el CO₂ és una molècula lineal apolar i l’H₂O és una molècula angular polar.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Predir geometries AB₂ vs. AB₂E₂ i justificar la polaritat molecular.',
                rule_id: 'QUI-B1-POLARIDAD',
                correct_answer:
                  'CO₂: O=C=O (2 parells solitaris a cada O, cap al C) → 2 dominis enllaçants (AB₂) → lineal (180°), els dos dipols C→O s’anul·len → apolar. H₂O: H–O–H amb 2 parells solitaris sobre l’O → 4 dominis (AB₂E₂) → angular (~104,5°), els dipols no s’anul·len → polar.',
                step_by_step_solution: [
                  '1. Lewis de CO₂: 16 e⁻ → O=C=O (cada O amb 2 parells solitaris). C té 2 dominis → lineal 180°.',
                  '2. Lewis de H₂O: 8 e⁻ → H–O–H (O amb 2 parells solitaris). O té 4 dominis → distribució tetraèdrica de dominis, geometria molecular angular.',
                  '3. Suma vectorial dels dipols: μ(CO₂) = 0; μ(H₂O) ≠ 0.',
                ],
                rubric: ['Lewis complets (0,35 p).', 'RPECV AB₂ vs. AB₂E₂ (0,35 p).', 'Polaritat per suma vectorial (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.3-03',
                title: 'CCl₄ vs. CHCl₃: simetria tetraèdrica (1.4.3 · #3)',
                statement:
                  'El tetraclorometà (CCl₄) i el triclorometà o cloroform (CHCl₃) presenten tots dos geometria tetraèdrica. Tot i així, el CCl₄ és apolar i el CHCl₃ és polar. Justifica-ho.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Justificar la polaritat global per suma vectorial de moments dipolars.',
                rule_id: 'QUI-B1-POLARIDAD',
                correct_answer:
                  'En CCl₄ els quatre àtoms perifèrics són idèntics (Cl) i els quatre vectors dipolars C→Cl iguals disposats a 109,5° s’anul·len exactament (μ = 0). En CHCl₃ un dels enllaços és C–H (molt menys polar i en sentit diferent), de manera que es trenca la simetria i la suma vectorial no és nul·la (μ ≠ 0).',
                step_by_step_solution: [
                  '1. Ambdós tenen 4 dominis enllaçants (AB₄, tetraèdrica).',
                  '2. En CCl₄: 4 vectors idèntics en simetria tetraèdrica → resultant nul·la.',
                  '3. En CHCl₃: 3 vectors C→Cl + 1 vector C–H → resultant no nul·la dirigida cap als clors.',
                ],
                rubric: ['Geometria tetraèdrica en tots dos (0,3 p).', 'Anul·lació simètrica en CCl₄ (0,35 p).', 'Asimetria de dipols en CHCl₃ (0,35 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.3-04',
                title: 'Molècula amb més d’un àtom central: metanal i metanol (1.4.3 · #4)',
                statement:
                  'Escriu l’estructura de Lewis (indicant tots els parells no enllaçants) del metanol (CH₃OH) i determina la geometria RPECV al voltant de l’àtom de carboni i al voltant de l’àtom d’oxigen.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Predir geometries RPECV en molècules amb diversos àtoms centrals.',
                rule_id: 'QUI-B1-RPECV-GEO',
                correct_answer:
                  'Lewis: C unit a 3 H i a l’O, i l’O unit a l’H amb 2 parells solitaris sobre l’O. Geometria al voltant del C: tetraèdrica (AB₄, 4 dominis enllaçants, ~109,5°). Geometria al voltant de l’O: angular (AB₂E₂, 2 enllaços + 2 parells solitaris, ~104,5°).',
                step_by_step_solution: [
                  '1. Electrons de valència de CH₃OH: 4 + 4(1) + 6 = 14 e⁻.',
                  '2. C té 4 enllaços simples i 0 parells solitaris → tetraèdrica.',
                  '3. O té 2 enllaços simples (C–O i O–H) i 2 parells solitaris → angular.',
                ],
                rubric: ['Lewis amb 2 parells solitaris a l’O (0,4 p).', 'Geometria del C tetraèdrica (0,3 p).', 'Geometria de l’O angular (0,3 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-001',
              'CARD-QUI-002',
              'CARD-QUI-143-01',
              'CARD-QUI-143-02',
              'CARD-QUI-143-03',
              'CARD-QUI-143-04',
              'CARD-QUI-143-05',
            ],
            prerequisites: ['QUI-1.4.1'],
            related_subtopics: ['QUI-1.4.6', 'QUI-3.1.1'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.4.4',
            topic_id: 'QUI-T1.4',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.4.4',
            title: 'Enllaç iònic i cicle de Born-Haber',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-BORN-HABER'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.4.4, p. 4 i Precisions p. 11',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Interpretar diagrames del cicle de Born-Haber, extreure’n dades i calcular magnituds energètiques (energia reticular, afinitat electrònica, etc.).',
              'Identificar el signe de cada etapa (energia d’ionització endotèrmica, energia reticular exotèrmica segons conveni de formació).',
            ],
            key_concepts: [
              'Energia reticular (U)',
              'Entalpia de formació, sublimació, dissociació, ionització i afinitat electrònica',
              'No cal dibuixar el diagrama des de zero, però sí interpretar-lo i calcular-hi',
            ],
            theory_summary:
              'El cicle de Born-Haber aplica la llei de Hess a la formació d’un cristall iònic a partir dels seus elements en estat estàndard. A les PAU 2027 no s’exigeix construir el diagrama des de zero, però sí saber-lo interpretar, extreure dades i realitzar els càlculs energètics associats.',
            theory_sections: [
              {
                title: '1. Què és l’energia reticular (U)?',
                body: 'L’energia reticular (U) mesura l’estabilitat d’un cristall iònic. Segons el conveni habitual de formació de xarxa, és la variació d’entalpia quan es forma 1 mol de cristall iònic sòlid a partir dels seus ions constituents en estat gasós:\n  M⁺(g) + X⁻(g) → MX(s)    ΔH = U < 0 (procés fortament exotèrmic).\n\nCom més grans són les càrregues dels ions (|q₁ · q₂|) i més petits els radis iònics (menor distància d = r₊ + r₋), major és en valor absolut l’energia reticular (|U| ∝ |q₁·q₂| / d) i més alt és el punt de fusió del cristall.',
              },
              {
                title: '2. Etapes del cicle de Born-Haber (exemple NaCl)',
                body: 'El cicle de Born-Haber aplica la llei de Hess: l’entalpia estàndard de formació ΔH°_f del cristall a partir dels elements (Na(s) + ½ Cl₂(g) → NaCl(s)) ha de ser igual a la suma de les etapes fins a obtenir els ions gasosos més l’energia reticular U:\n1. Sublimació del metall: Na(s) → Na(g)   [ΔH_sub > 0, endotèrmica]\n2. Dissociació del no-metall (atenció al coeficient estequiomètric!): ½ Cl₂(g) → Cl(g)   [½ · ΔH_diss > 0, endotèrmica]\n3. Ionització del metall: Na(g) → Na⁺(g) + e⁻   [EI₁ > 0, endotèrmica]\n4. Afinitat electrònica del no-metall: Cl(g) + e⁻ → Cl⁻(g)   [AE₁ < 0 en halògens, exotèrmica]\n5. Formació de la xarxa cristal·lina: Na⁺(g) + Cl⁻(g) → NaCl(s)   [U < 0, exotèrmica]\n\nEquació global (Llei de Hess):\n  ΔH°_f = ΔH_sub + ½ ΔH_diss + EI + AE + U',
              },
              {
                title: '3. Precisió oficial PAU 2027 (SRC-QUI-01, p. 11)',
                body: 'A les PAU 2027 no s’exigeix dibuixar el diagrama de Born-Haber des de zero, però sí saber-lo interpretar quan es proporciona a l’enunciat, identificar cada etapa i calcular qualsevol terme desconegut (com U o AE).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.4.4-BH',
                title: 'Etapes i signes en un cicle de Born-Haber (conveni formació)',
                kind: 'table',
                description: 'Signe termodinàmic i estequiometria de cada pas per a MX(s) i MX₂(s).',
                didactic_purpose: 'Evitar errors de signe i oblits de multiplicar per ½ o per 2 en halògens/alcalinoterris.',
                alt_text: 'Taula amb les cinc etapes del cicle de Born-Haber, equació, signe habitual i precaucions estequiomètriques.',
                table_headers: ['Etapa', 'Equació (per a 1 mol de NaCl)', 'Signe habitual', 'Precaució en compostos MX₂ (p. ex. MgCl₂)'],
                table_rows: [
                  ['Sublimació', 'Na(s) → Na(g)', 'Positiu (+)', '1 mol de metall → ×1'],
                  ['Dissociació', '½ Cl₂(g) → Cl(g)', 'Positiu (+)', 'Cl₂ → 2 Cl(g) necessita ×1 ΔH_diss (sense ½)'],
                  ['Ionització', 'Na(g) → Na⁺(g) + e⁻', 'Positiu (+)', 'Per a Mg²⁺ cal sumar EI₁ + EI₂'],
                  ['Afinitat electrònica', 'Cl(g) + e⁻ → Cl⁻(g)', 'Negatiu (−) en halògens', 'Per a 2 Cl⁻ cal multiplicar 2 × AE'],
                  ['Energia reticular (U)', 'Na⁺(g) + Cl⁻(g) → NaCl(s)', 'Negatiu (−)', 'ΔH°_f = ΔH_sub + ΔH_diss + EI₁ + EI₂ + 2·AE + U'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.4, p. 4 i p. 11',
              },
              {
                resource_id: 'VIS-QUI-1.4.4-HESS',
                title: 'Esquema de balanç energètic de Born-Haber',
                kind: 'schema',
                description: 'Ruta directa vs. ruta per etapes (Llei de Hess).',
                didactic_purpose: 'Ruta directa vs. ruta per etapes (Llei de Hess).',
                alt_text: 'Esquema visual: Esquema de balanç energètic de Born-Haber.',
                summary_points: [
                  'Ruta directa: Elements en estat estàndard → Cristall iònic sòlid (ΔH°_f).',
                  'Ruta indirecta: Atomització (sublimació + dissociació) + Transferència d’e⁻ (EI + AE) + Energia reticular (U).',
                  'Tot el que puja energèticament (trencar xarxes/enllaços, arrencar e⁻) és positiu; la formació de la xarxa iònica (U) és molt negativa.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.4, p. 4',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.4.4-01',
                title: 'Càlcul de l’energia reticular del KBr (1.4.4 · #1)',
                statement:
                  'A partir de les dades següents (en kJ·mol⁻¹) per al bromur de potassi (KBr):\n• Entalpia estàndard de formació de KBr(s): ΔH°_f = −394\n• Entalpia de sublimació de K(s): +89\n• Entalpia de vaporització de Br₂(l) → Br₂(g): +31\n• Entalpia de dissociació de Br₂(g) → 2 Br(g): +193\n• Primera energia d’ionització de K(g): +419\n• Afinitat electrònica de Br(g): −325\nCalcula l’energia reticular U del KBr(s) i interpreta el seu signe.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Interpretar el cicle de Born-Haber i calcular l’energia reticular.',
                rule_id: 'QUI-B1-BORN-HABER',
                correct_answer: 'U = −689 kJ·mol⁻¹ (procés molt exotèrmic que estabilitza el cristall).',
                step_by_step_solution: [
                  '1. Reacció de formació: K(s) + ½ Br₂(l) → KBr(s). Cal ½ mol de Br₂(l), per tant: ½ ΔH_vap = +15,5 kJ i ½ ΔH_diss = +96,5 kJ.',
                  '2. Llei de Hess: ΔH°_f = ΔH_sub + ½ ΔH_vap + ½ ΔH_diss + EI + AE + U.',
                  '3. −394 = 89 + 15,5 + 96,5 + 419 + (−325) + U → −394 = 295 + U → U = −689 kJ·mol⁻¹.',
                ],
                rubric: ['Factor ½ aplicat a vaporització i dissociació de Br₂ (0,4 p).', 'Plantejament de Hess i càlcul U = −689 kJ·mol⁻¹ (0,4 p).', 'Interpretació del signe negatiu (0,2 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.4-02',
                title: 'Càlcul de l’afinitat electrònica del fluor en LiF (1.4.4 · #2)',
                statement:
                  'En un diagrama del cicle de Born-Haber per al LiF(s) es llegeixen aquestes dades (kJ·mol⁻¹): ΔH°_f(LiF) = −616; ΔH_sub(Li) = +159; ΔH_diss(F₂) = +158; EI₁(Li) = +520; U(LiF) = −1047. Calcula l’afinitat electrònica del fluor.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Extreure dades d’un cicle de Born-Haber i calcular una magnitud energètica.',
                rule_id: 'QUI-B1-BORN-HABER',
                correct_answer: 'AE(F) = −327 kJ·mol⁻¹.',
                step_by_step_solution: [
                  '1. Per a Li(s) + ½ F₂(g) → LiF(s), usem ½ ΔH_diss(F₂) = ½(158) = +79 kJ·mol⁻¹.',
                  '2. −616 = 159 + 79 + 520 + AE + (−1047) → −616 = −289 + AE.',
                  '3. AE = −616 + 289 = −327 kJ·mol⁻¹.',
                ],
                rubric: ['Factor ½ en F₂ (0,3 p).', 'Aïllament i signe correcte AE = −327 kJ·mol⁻¹ (0,7 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.4-03',
                title: 'Comparació d’energies reticulars (NaCl vs. MgO) (1.4.4 · #3)',
                statement:
                  'Justifica per què el punt de fusió de l’òxid de magnesi (MgO, ~2850 °C) és molt superior al del clorur de sodi (NaCl, ~801 °C) a partir dels factors dels quals depèn l’energia reticular.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar l’energia reticular amb la càrrega i la mida dels ions.',
                rule_id: 'QUI-B1-BORN-HABER',
                correct_answer:
                  'L’energia reticular augmenta en valor absolut amb el producte de les càrregues iòniques (|q₁·q₂|) i disminueix amb la distància interiónica (r₊ + r₋). Mg²⁺ i O²⁻ tenen càrregues doble (|2·(−2)| = 4 vs. |1·(−1)| = 1 en NaCl) i radis més petits, per això |U(MgO)| és molt més gran.',
                step_by_step_solution: [
                  '1. |U| ∝ |q₁ · q₂| / (r₊ + r₋).',
                  '2. Producte de càrregues: MgO (4) >> NaCl (1).',
                  '3. A més, Mg²⁺ és més petit que Na⁺ i O²⁻ més petit que Cl⁻ → menor distància → atracció molt més intensa.',
                ],
                rubric: ['Factor càrrega |q₁·q₂| (0,5 p).', 'Factor distància/radi iònic i relació amb punt de fusió (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.4-04',
                title: 'Signe de les etapes de Born-Haber (1.4.4 · #4)',
                statement:
                  'En un diagrama de Born-Haber, per què les fletxes corresponents a la sublimació, dissociació i energia d’ionització apunten cap amunt (signe positiu), mentre que la de l’energia reticular apunta cap avall (signe negatiu)?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar el signe de cada etapa del cicle de Born-Haber.',
                rule_id: 'QUI-B1-BORN-HABER',
                correct_answer:
                  'Sublimar un sòlid, trencar un enllaç covalent (dissociació) i arrencar un electró (ionització) requereixen aportar energia per vèncer atraccions (processos endotèrmics, ΔH > 0). En canvi, l’acostament electrostàtic dels ions gasosos per formar el cristall allibera molta energia (exotèrmic, U < 0).',
                step_by_step_solution: [
                  '1. Trencar interaccions o separar càrregues oposades sempre absorbeix energia (+).',
                  '2. Formar enllaços o atreure cations i anions en una xarxa allibera energia (−).',
                ],
                rubric: ['Justifica signe + de sublimació/dissociació/EI (0,5 p).', 'Justifica signe − de l’energia reticular (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-144-01',
              'CARD-QUI-144-02',
              'CARD-QUI-144-03',
              'CARD-QUI-144-04',
              'CARD-QUI-144-05',
            ],
            prerequisites: ['QUI-1.3.4', 'QUI-1.4.1'],
            related_subtopics: ['QUI-2.1.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.4.5',
            topic_id: 'QUI-T1.4',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.4.5',
            title: 'Enllaç metàl·lic i model del núvol electrònic',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-FUERZAS-INTERMOL'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.4.5, p. 5',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Explicar la conductivitat elèctrica i tèrmica, la mal·leabilitat i la ductilitat dels metalls mitjançant el model del núvol o mar d’electrons.',
            ],
            key_concepts: ['Cations metàl·lics', 'Núvol d’electrons deslocalitzats', 'Mal·leabilitat i conductivitat'],
            theory_summary:
              'Segons el model del núvol electrònic, els àtoms metàl·lics cedeixen els seus electrons de valència formant una xarxa de cations immersa en un mar d’electrons mòbils, fet que explica la conductivitat i la deformabilitat sense trencar el cristall.',
            theory_sections: [
              {
                title: '1. El model del núvol o mar d’electrons',
                body: 'Els àtoms metàl·lics tenen energies d’ionització baixes i pocs electrons de valència en orbitals amplis. Quan s’agrupen en un cristall metàl·lic, cedeixen els seus electrons de valència a un fons comú: s’obté una xarxa ordenada de cations metàl·lics positius immersa en un núvol (o mar) d’electrons deslocalitzats que es mouen lliurement per tot el cristall.\n\nL’enllaç metàl·lic consisteix en l’atracció electrostàtica no direccional entre els cations positius i aquest núvol d’electrons negatius.',
              },
              {
                title: '2. Explicació de les propietats dels metalls',
                body: '• Elevada conductivitat elèctrica (en sòlid i líquid): en aplicar una diferència de potencial, els electrons deslocalitzats del núvol es desplacen lliurement cap al pol positiu.\n• Elevada conductivitat tèrmica: els electrons mòbils transporten ràpidament l’energia cinètica (calor) per tot el metall.\n• Mal·leabilitat (formar làmines) i ductilitat (formar fils): com que l’enllaç no és direccional, si un cop desplaça un pla de cations respecte al veí, el núvol d’electrons es redistribueix a l’instant mantenint la cohesió sense repulsions destructives (al contrari que als cristalls iònics).\n• Lluïssor metàl·lica: els electrons lliures absorbeixen i reemeten llum de totes les freqüències visibles.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.4.5-MOD',
                title: 'Model del mar d’electrons i propietats derivades',
                kind: 'table',
                description: 'Connexió directa entre estructura metàl·lica i propietats observables.',
                didactic_purpose: 'Redactar justificacions completes PAU sobre metalls.',
                alt_text: 'Taula que connecta les propietats dels metalls (conductivitat elèctrica, tèrmica, mal·leabilitat, lluïssor) amb el model del mar d’electrons.',
                table_headers: ['Propietat del metall', 'Explicació segons el model del núvol electrònic'],
                table_rows: [
                  ['Conductivitat elèctrica', 'Electrons de valència deslocalitzats mòbils sota un camp elèctric (fins i tot en sòlid)'],
                  ['Conductivitat tèrmica', 'Els electrons lliures transmeten eficientment l’energia cinètica de vibració'],
                  ['Mal·leabilitat i ductilitat', 'Enllaç no direccional: en lliscar plans de cations, el mar d’e⁻ continua unint-los'],
                  ['Duresa i punt de fusió variable', 'Augmenta amb el nombre d’electrons cedits al núvol i amb la petitesa del catió'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.5, p. 5',
              },
              {
                resource_id: 'VIS-QUI-1.4.5-SCH',
                title: 'Representació esquemàtica del cristall metàl·lic',
                kind: 'schema',
                description: 'Xarxa de cations immersa en electrons deslocalitzats.',
                didactic_purpose: 'Xarxa de cations immersa en electrons deslocalitzats.',
                alt_text: 'Esquema visual: Representació esquemàtica del cristall metàl·lic.',
                summary_points: [
                  'M⁺  M⁺  M⁺  M⁺   ← Xarxa ordenada de cations metàl·lics',
                  ' e⁻  e⁻  e⁻  e⁻  ← Mar d’electrons mòbils compartits per tot el cristall',
                  'M⁺  M⁺  M⁺  M⁺   ← Atracció electrostàtica no direccional (resisteix deformacions)',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.5, p. 5',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.4.5-01',
                title: 'Conductivitat i mal·leabilitat del coure (1.4.5 · #1)',
                statement:
                  'El coure s’utilitza per fabricar cables elèctrics i làmines. Explica mitjançant el model del núvol electrònic per què condueix l’electricitat en estat sòlid i per què es pot estirar en fils (ductilitat) sense trencar-se.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Explicar conductivitat i ductilitat mitjançant el model del núvol electrònic.',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'Condueix l’electricitat perquè els electrons de valència estan deslocalitzats formant un núvol mòbil per tot el cristall. És dúctil perquè l’enllaç metàl·lic no és direccional: quan es desplacen plans de cations, el núvol d’electrons manté la cohesió sense fracturar la xarxa.',
                step_by_step_solution: [
                  '1. Descriure el model: xarxa de cations Cu⁺/Cu²⁺ en un mar d’electrons deslocalitzats.',
                  '2. Conductivitat: moviment lliure d’electrons davant un camp elèctric.',
                  '3. Ductilitat: lliscament de plans sense repulsions ni trencament d’enllaç.',
                ],
                rubric: ['Descripció del núvol electrònic (0,3 p).', 'Conductivitat (0,35 p).', 'Ductilitat/no direccionalitat (0,35 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.5-02',
                title: 'Comparació de conductivitat: metall vs. cristall iònic (1.4.5 · #2)',
                statement:
                  'En què es diferencien els portadors de càrrega responsables de la conductivitat elèctrica en un fil de plata (Ag) i en una dissolució aquosa de clorur de sodi (NaCl)? Què passa amb tots dos en estat sòlid?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Comparar la conductivitat metàl·lica i la iònica.',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'En la plata els portadors són electrons deslocalitzats (conducció electrònica) i condueix tant en sòlid com fos. En NaCl dissolt els portadors són ions mòbils Na⁺ i Cl⁻ (conducció iònica), però en estat sòlid no condueix perquè els ions estan fixos.',
                step_by_step_solution: [
                  '1. Metall: electrons mòbils → conductor en sòlid.',
                  '2. Iònic: ions mòbils només quan la xarxa s’ha trencat (dissolt o fos).',
                ],
                rubric: ['Identifica electrons vs. ions (0,5 p).', 'Explica comportament diferent en sòlid (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.5-03',
                title: 'Punts de fusió en metalls: sodi vs. alumini (1.4.5 · #3)',
                statement:
                  'El punt de fusió del sodi (Na, Z=11) és 98 °C, mentre que el de l’alumini (Al, Z=13) és 660 °C. Justifica aquesta diferència a partir del model del núvol electrònic.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar la força de l’enllaç metàl·lic amb la càrrega del catió i els electrons cedits.',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'L’alumini cedeix 3 electrons de valència al núvol electrònic formant cations Al³⁺ més petits i amb més càrrega que els cations Na⁺ del sodi (que només cedeix 1 electró). L’atracció electrostàtica entre cations i núvol és molt més intensa en l’Al.',
                step_by_step_solution: [
                  '1. Na (3s¹) aporta 1 e⁻ per àtom (Na⁺); Al (3s²3p¹) aporta 3 e⁻ per àtom (Al³⁺).',
                  '2. Major càrrega catiònica + major densitat d’electrons al mar + menor radi → enllaç metàl·lic més fort → T_f més alt.',
                ],
                rubric: ['Compara nombre d’electrons cedits (1 vs. 3) (0,5 p).', 'Relaciona amb major atracció i punt de fusió (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.5-04',
                title: 'Efecte de la temperatura sobre la conductivitat metàl·lica (1.4.5 · #4)',
                statement:
                  'Per què quan s’escalfa molt un metall augmenta lleugerament la seva resistència elèctrica (disminueix una mica la conductivitat)?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Comprendre la mobilitat dels electrons dins la xarxa de cations.',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'En augmentar la temperatura, els cations metàl·lics vibren amb més amplitud al voltant de les seves posicions d’equilibri i dificulten el pas ordenat dels electrons del núvol (més col·lisions).',
                step_by_step_solution: [
                  '1. L’energia tèrmica incrementa la vibració tèrmica dels cations de la xarxa.',
                  '2. Això augmenta la freqüència de xocs dels electrons lliures contra els cations, reduint-ne la mobilitat neta.',
                ],
                rubric: ['Major vibració dels cations (0,5 p).', 'Més col·lisions que dificulten el flux d’electrons (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-145-01',
              'CARD-QUI-145-02',
              'CARD-QUI-145-03',
              'CARD-QUI-145-04',
              'CARD-QUI-145-05',
            ],
            prerequisites: ['QUI-1.4.1'],
            related_subtopics: ['QUI-1.4.2'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-1.4.6',
            topic_id: 'QUI-T1.4',
            block_id: 'QUI-B1',
            subject: 'QUIMICA',
            code: '1.4.6',
            title: 'Forces intermoleculars i propietats macroscòpiques',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B1-FUERZAS-INTERMOL'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 1.4.6, p. 5',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Distingir les forces de dispersió (London), dipol-dipol i els enllaços d’hidrogen (O–H, N–H, F–H).',
              'Comparar punts d’ebullició, solubilitat i propietats mecàniques de substàncies moleculars i polímers.',
            ],
            key_concepts: [
              'Forces de Van der Waals (dispersió i dipol-dipol)',
              'Enllaç d’hidrogen (H unit a F, O o N)',
              'Punts d’ebullició i solubilitat',
            ],
            theory_summary:
              'Les forces intermoleculars mantenen unides les molècules en estat líquid o sòlid. De menor a major intensitat trobem les forces de dispersió de London (presents en totes les molècules, augmenten amb la massa molar i superfície), les interaccions dipol-dipol (en molècules polars) i els enllaços d’hidrogen (quan hi ha H unit a F, O o N).',
            theory_sections: [
              {
                title: '1. Tipus de forces intermoleculars (de menor a major intensitat típica)',
                body: 'Les forces intermoleculars són interaccions electrostàtiques entre molècules covalents discretes (molt més febles que un enllaç covalent intramolecular, però responsables dels punts d’ebullició i solubilitat):\n\n1. Forces de dispersió de London (dipol instantani – dipol induït): presents en TOTES les molècules (polars i apolars) i úniques existents entre molècules apolars (CH₄, Cl₂, I₂, CO₂). Augmenten amb el nombre d’electrons / massa molar (polaritzabilitat) i amb la superfície de contacte (cadenes lineals > cadenes ramificades).\n2. Interaccions dipol-dipol (forces de Keesom): atracció entre els extrems δ⁺ i δ⁻ de molècules polars permanents sense enllaç d’H (p. ex. HCl, CH₃COCH₃, CHCl₃).\n3. Enllaços (o ponts) d’hidrogen: tipus especial i molt intens d’interacció dipol-dipol que es produeix quan un àtom d’hidrogen unit covalentment a un àtom molt electronegatiu i petit (F, O o N) interacciona amb un parell d’electrons no enllaçant d’un altre àtom de F, O o N. Exemples: H₂O, NH₃, HF, alcohols (R–OH), àcids carboxílics, DNA i proteïnes.',
              },
              {
                title: '2. Aplicació a punts d’ebullició, solubilitat i polímers',
                body: '• Punts d’ebullició i fusió: com més intenses són les forces intermoleculars, més energia tèrmica cal per separar les molècules i més alt és el punt d’ebullició (això explica per què H₂O bull a 100 °C mentre que H₂S, més pesant però sense enllaços d’H significatius, bull a −60 °C!).\n• Solubilitat («allò semblant dissol allò semblant»): les substàncies polars o amb enllaços d’hidrogen (etanol, sucre) són solubles en dissolvents polars com l’aigua perquè formen noves interaccions favorables; les apolars (olis, I₂) es dissolen en dissolvents apolars (hexà, CCl₄).\n• Polímers: les cadenes polimèriques llargues presenten fortes forces de London acumulades i, si tenen grups polars o amida/hidroxil (p. ex. niló, cel·lulosa), formen enllaços d’hidrogen entre cadenes que en augmenten molt la resistència mecànica.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-1.4.6-INTER',
                title: 'Classificació de les forces intermoleculars',
                kind: 'table',
                description: 'Comparació de requisits, factors d’intensitat i exemples clau.',
                didactic_purpose: 'Identificar ràpidament quines forces actuen en qualsevol molècula donada.',
                alt_text: 'Taula comparativa de forces de dispersió de London, dipol-dipol i enllaç d’hidrogen.',
                table_headers: ['Força intermolecular', 'On apareix?', 'De què depèn la intensitat?', 'Exemples'],
                table_rows: [
                  ['Dispersió de London', 'En TOTES les molècules (única en apolars)', 'Massa molar (nombre d’e⁻) i superfície de contacte', 'CH₄, I₂, F₂, CO₂, hexà'],
                  ['Dipol-dipol', 'Molècules polars (μ ≠ 0)', 'Magnitud del moment dipolar', 'HCl, H₂S, CH₃Cl, propanona'],
                  ['Enllaç d’hidrogen', 'Molècules amb H unit a F, O o N', 'Nombre de ponts d’H possibles per molècula', 'H₂O, NH₃, HF, etanol, àcid acètic'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.6, p. 5',
              },
              {
                resource_id: 'VIS-QUI-1.4.6-COMP',
                title: 'Ordre per comparar punts d’ebullició de substàncies moleculars',
                kind: 'schema',
                description: 'Protocol en 3 passos per justificar punts d’ebullició a les PAU.',
                didactic_purpose: 'Protocol en 3 passos per justificar punts d’ebullició a les PAU.',
                alt_text: 'Esquema visual: Ordre per comparar punts d’ebullició de substàncies moleculars.',
                summary_points: [
                  '1. Comprovar si és xarxa covalent/iònic/metall o molècula discreta (els sòlids en xarxa tenen T_eb >> molècules).',
                  '2. En molècules de massa molar similar: enllaç d’H > dipol-dipol > només London.',
                  '3. Si tenen el mateix tipus de força (p. ex. halògens F₂ < Cl₂ < Br₂ < I₂ o alcans): guanya la de major massa molar / major superfície lineal (London més intenses).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 1.4.6, p. 5',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-1.4.6-01',
                title: 'Anomalia del punt d’ebullició de l’aigua (1.4.6 · #1)',
                statement:
                  'El sulfur d’hidrogen (H₂S, M = 34 g·mol⁻¹) és un gas a temperatura ambient (T_eb = −60 °C), mentre que l’aigua (H₂O, M = 18 g·mol⁻¹), tot i tenir una massa molar molt menor, és líquida i bull a +100 °C. Justifica-ho.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Distingir forces dipol-dipol d’enllaços d’hidrogen i relacionar-los amb el punt d’ebullició.',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'Les molècules d’H₂O formen forts enllaços d’hidrogen (H unit a O, molt electronegatiu i petit) que requereixen molta energia per trencar-se. En H₂S, el sofre és massa gran i poc electronegatiu per formar enllaços d’H i només hi ha forces dipol-dipol i de London, molt més febles.',
                step_by_step_solution: [
                  '1. Identificar forces en H₂O: enllaços d’hidrogen (2 per molècula en xarxa 3D) + dipol-dipol + London.',
                  '2. Identificar forces en H₂S: només dipol-dipol + London.',
                  '3. Concloure que els enllaços d’H expliquen la T_eb excepcionalment alta de l’aigua.',
                ],
                rubric: ['Identifica enllaços d’H en H₂O (0,5 p).', 'Identifica absència d’enllaç d’H / dipol-dipol en H₂S (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.6-02',
                title: 'Estat físic dels halògens a 25 °C (1.4.6 · #2)',
                statement:
                  'A temperatura ambient i 1 atm, el F₂ i el Cl₂ són gasos, el Br₂ és líquid i el I₂ és sòlid. Explica aquesta progressió dels punts d’ebullició i fusió.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Explicar la dependència de les forces de dispersió de London amb la massa molar/nombre d’electrons.',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'Totes són molècules diatòmiques apolars unides únicament per forces de dispersió de London. En baixar al grup 17 augmenta el nombre d’electrons i la mida molecular (polaritzabilitat), de manera que les forces de London es fan cada cop més intenses: F₂ < Cl₂ < Br₂ < I₂.',
                step_by_step_solution: [
                  '1. Totes són apolars (ΔEN = 0) → només forces de London.',
                  '2. Mida i nombre d’electrons creix de F₂ a I₂ → més polaritzabilitat → London més fortes → T_f i T_eb més alts.',
                ],
                rubric: ['Identifica molècules apolars amb forces de London (0,5 p).', 'Justifica l’augment per polaritzabilitat / nombre d’e⁻ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.6-03',
                title: 'Solubilitat en aigua de l’etanol vs. etè/età (1.4.6 · #3)',
                statement:
                  'L’etanol (CH₃CH₂OH) i l’età (CH₃CH₃) tenen masses molars semblants (46 vs. 30 g·mol⁻¹). Explica per què l’etanol és completament miscible en aigua mentre que l’età hi és pràcticament insoluble.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar les forces intermoleculars amb la solubilitat.',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'L’etanol posseeix un grup –OH polar capaç de formar enllaços d’hidrogen directament amb les molècules d’aigua, compensant energèticament la separació de les molècules d’aigua. L’età és totalment apolar (només forces de London) i no pot establir enllaços d’H ni interaccions favorables amb l’aigua.',
                step_by_step_solution: [
                  '1. Etanol: grup –OH → enllaços d’hidrogen amb H₂O → soluble.',
                  '2. Età: apolar → no trenca la xarxa d’enllaços d’H de l’aigua → insoluble.',
                ],
                rubric: ['Enllaços d’H etanol–aigua (0,5 p).', 'Apolaritat i absència d’interacció favorable en età (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-1.4.6-04',
                title: 'Comparació de dues espècies isòmeres: etanol vs. dimetilèter (1.4.6 · #4)',
                statement:
                  'L’etanol (CH₃CH₂OH, T_eb = +78 °C) i el metoximetà o dimetilèter (CH₃OCH₃, T_eb = −24 °C) tenen exactament la mateixa fórmula molecular (C₂H₆O) i massa molar (46 g·mol⁻¹). Per què tenen punts d’ebullició tan diferents?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Identificar la condició estructural de l’enllaç d’hidrogen (H unit a O, N o F).',
                rule_id: 'QUI-B1-FUERZAS-INTERMOL',
                correct_answer:
                  'En l’etanol hi ha un hidrogen unit directament a l’oxigen (O–H), de manera que pot formar enllaços d’hidrogen intermoleculars molt forts. En el dimetilèter tots els hidrògens estan units al carboni (C–H), així que les seves molècules només es mantenen unides per interaccions dipol-dipol i de London, molt més febles.',
                step_by_step_solution: [
                  '1. Mateixa massa molar → forces de London equivalents.',
                  '2. Etanol té grup O–H → pot fer enllaços d’H entre molècules.',
                  '3. Dimetilèter té C–O–C sense H unit a O → no pot formar enllaços d’H entre si, només dipol-dipol.',
                ],
                rubric: ['Reconeix que l’enllaç d’H exigeix H unit a O (0,5 p).', 'Compara enllaç d’H vs. dipol-dipol i explica la T_eb (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-146-01',
              'CARD-QUI-146-02',
              'CARD-QUI-146-03',
              'CARD-QUI-146-04',
              'CARD-QUI-146-05',
            ],
            prerequisites: ['QUI-1.4.3'],
            related_subtopics: ['QUI-3.3.1'],
            content_status: 'complete',
          },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // APARTAT 2. REACCIONS QUÍMIQUES — BLOC 2 (2.1 Termodinàmica i 2.2 Cinètica)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    block_id: 'QUI-B2',
    subject: 'QUIMICA',
    order: 2,
    code: 'Apartat 2 (I)',
    title: 'Reaccions químiques: Termodinàmica i Cinètica química',
    description:
      'Apartat oficial 2 (subapartats 2.1 i 2.2): primer i segon principi de la termodinàmica, entalpia, llei de Hess, energia de Gibbs, teoria de col·lisions i llei de velocitat.',
    verification_status: 'CONFIRMED_2027',
    section_kind: 'official_part',
    topics: [
      {
        topic_id: 'QUI-T2.1',
        block_id: 'QUI-B2',
        subject: 'QUIMICA',
        code: '2.1',
        title: 'Termodinàmica química',
        description: 'Intercanvis d’energia, entalpia, llei de Hess, entropia i energia lliure de Gibbs.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-2.1.1',
            topic_id: 'QUI-T2.1',
            block_id: 'QUI-B2',
            subject: 'QUIMICA',
            code: '2.1.1',
            title: 'Primer principi de la termodinàmica: calor, treball i energia interna',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B2-TERMOQ'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.1.1, p. 6 i Precisions p. 11',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Aplicar el primer principi (ΔU = Q + W) i relacionar l’entalpia (q_p = ΔH) amb l’energia interna (q_v = ΔU).',
            ],
            key_concepts: ['Primer principi (ΔU = Q + W)', 'q_p = ΔH i q_v = ΔU', 'ΔH = ΔU + Δn_gas·R·T'],
            theory_summary:
              'L’energia total de l’univers es conserva. A volum constant, la calor intercanviada coincideix amb la variació d’energia interna (q_v = ΔU); a pressió constant (condicions habituals de laboratori), coincideix amb la variació d’entalpia (q_p = ΔH).',
            theory_sections: [
              {
                title: '1. Sistema termodinàmic, energia interna (U) i primer principi',
                body: 'En termodinàmica química distingim el sistema (les substàncies que reaccionen) de l’entorn (la resta de l’univers). L’energia interna (U) és la suma de totes les energies cinètiques i potencials de les partícules del sistema i és una funció d’estat (només depèn de l’estat inicial i final, no del camí).\n\nEl primer principi estableix la conservació de l’energia:\n  ΔU = Q + W\nSegons el conveni de signes IUPAC:\n• Q > 0: calor absorbida pel sistema; Q < 0: calor cedida a l’entorn.\n• W > 0: treball realitzat sobre el sistema (compressió); W < 0: treball realitzat pel sistema sobre l’entorn (expansió, W = −P_ext · ΔV).',
              },
              {
                title: '2. Calor a volum constant (ΔU) vs. calor a pressió constant (ΔH)',
                body: '• A volum constant (ΔV = 0, en un recipient rígid tancat com una bomba calorimètrica): no hi ha treball d’expansió (W = 0), per tant q_v = ΔU.\n• A pressió constant (condicions habituals de laboratori en recipient obert): definim la funció d’estat entalpia H = U + P·V. Com que ΔH = ΔU + P·ΔV i Q_p = ΔU − W = ΔU + P·ΔV, resulta que q_p = ΔH.\n\nPer a reaccions amb gasos ideals (P·ΔV = Δn_gas·R·T), la relació entre ΔH i ΔU és:\n  ΔH = ΔU + Δn_gas · R · T\non Δn_gas = (mols de gasos productes) − (mols de gasos reactius), T en kelvins (K) i R = 8,314 J·mol⁻¹·K⁻¹ (o 8,314×10⁻³ kJ·mol⁻¹·K⁻¹ per treballar en kJ!).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.1.1-SIGNES',
                title: 'Conveni de signes IUPAC i relació ΔH–ΔU',
                kind: 'table',
                description: 'Signes de Q i W i diferència entre processos a V constant i P constant.',
                didactic_purpose: 'Evitar errors de signe a ΔU = Q + W i en les unitats de R.',
                alt_text: 'Taula amb el conveni de signes IUPAC per a calor i treball i la comparació entre q_v = ΔU i q_p = ΔH.',
                table_headers: ['Magnitud / Condició', 'Signe positiu (+)', 'Signe negatiu (−)', 'Equació clau'],
                table_rows: [
                  ['Calor (Q)', 'Absorbida pel sistema', 'Alliberada a l’entorn', 'ΔU = Q + W'],
                  ['Treball (W)', 'Fet sobre el sistema (compressió)', 'Fet pel sistema (expansió)', 'W = −P · ΔV'],
                  ['Volum constant', 'q_v > 0 (endotèrmic)', 'q_v < 0 (exotèrmic)', 'q_v = ΔU'],
                  ['Pressió constant', 'q_p > 0 (endotèrmic)', 'q_p < 0 (exotèrmic)', 'q_p = ΔH = ΔU + Δn_gas·R·T'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.1.1, p. 6 i p. 11',
              },
              {
                resource_id: 'VIS-QUI-2.1.1-UNIT',
                title: 'Atenció a les unitats de R a ΔH = ΔU + Δn_gas·R·T',
                kind: 'schema',
                description: 'Comprovar sempre que ΔH, ΔU i Δn_gas·R·T estiguin en les mateixes unitats.',
                didactic_purpose: 'Comprovar sempre que ΔH, ΔU i Δn_gas·R·T estiguin en les mateixes unitats.',
                alt_text: 'Esquema visual: Atenció a les unitats de R a ΔH = ΔU + Δn_gas·R·T.',
                summary_points: [
                  'ΔH i ΔU acostumen a donar-se en kJ (o kJ·mol⁻¹).',
                  'Utilitza R = 8,314×10⁻³ kJ·mol⁻¹·K⁻¹ (o passa el resultat de J a kJ dividint per 1.000).',
                  'En Δn_gas només es compten les substàncies en estat gasós (g); s’ignoren sòlids (s) i líquids (l).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.1.1, p. 6',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.1.1-01',
                title: 'Primer principi amb calor i treball (2.1.1 · #1)',
                statement:
                  'Un gas tancat en un cilindre amb pistó absorbeix 450 J de calor de l’entorn i s’expandeix realitzant un treball de 180 J contra l’exterior. Calcula la variació d’energia interna ΔU del sistema.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar el primer principi (ΔU = Q + W) amb el conveni de signes IUPAC.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer: 'ΔU = +270 J.',
                step_by_step_solution: [
                  '1. Q = +450 J (calor absorbida pel sistema).',
                  '2. W = −180 J (treball d’expansió fet pel sistema sobre l’entorn).',
                  '3. ΔU = Q + W = 450 + (−180) = +270 J.',
                ],
                rubric: ['Signe correcte de Q i W (0,5 p).', 'Càlcul ΔU = +270 J (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.1-02',
                title: 'Càlcul de ΔU a partir de ΔH en combustió (2.1.1 · #2)',
                statement:
                  'La combustió d’1 mol de metà a 298 K i 1 bar segueix l’equació CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l) amb ΔH° = −890,3 kJ. Calcula ΔU° per a aquesta reacció a 298 K. (R = 8,314 J·mol⁻¹·K⁻¹).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar ΔH i ΔU mitjançant ΔH = ΔU + Δn_gas·R·T.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer: 'ΔU° = −885,3 kJ.',
                step_by_step_solution: [
                  '1. Calculem Δn_gas (només gasos!): productes = 1 mol CO₂(g); reactius = 1 + 2 = 3 mols → Δn_gas = 1 − 3 = −2 mols.',
                  '2. Δn_gas·R·T = (−2) × 8,314×10⁻³ kJ·mol⁻¹·K⁻¹ × 298 K = −4,955 kJ.',
                  '3. ΔU° = ΔH° − Δn_gas·R·T = −890,3 − (−4,955) = −885,3 kJ.',
                ],
                rubric: ['Δn_gas = −2 excloent H₂O(l) (0,4 p).', 'Conversió de J a kJ i càlcul correcte de ΔU° (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.1-03',
                title: 'Quan coincideixen q_p i q_v? (2.1.1 · #3)',
                statement:
                  'En quines dues reaccions següents la calor intercanviada a pressió constant (q_p) coincideix pràcticament amb la calor a volum constant (q_v) a la mateixa temperatura?\na) H₂(g) + I₂(g) → 2 HI(g)\nb) 2 SO₂(g) + O₂(g) → 2 SO₃(g)\nc) C(s) + O₂(g) → CO₂(g)',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar ΔH i ΔU amb Δn_gas.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer:
                  'En a) i c), perquè en ambdues Δn_gas = 0 (en a: 2 − 2 = 0; en c: 1 − 1 = 0), de manera que ΔH = ΔU. En b) Δn_gas = 2 − 3 = −1 ≠ 0.',
                step_by_step_solution: [
                  '1. q_p = ΔH i q_v = ΔU són iguals quan Δn_gas = 0.',
                  '2. a) 2 − (1+1) = 0; b) 2 − (2+1) = −1; c) 1 − 1 = 0 (C(s) no és gas).',
                ],
                rubric: ['Identifica a) i c) (0,5 p).', 'Justifica amb Δn_gas = 0 (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.1-04',
                title: 'Funció d’estat vs. calor i treball (2.1.1 · #4)',
                statement:
                  'Explica per què la variació d’energia interna ΔU és una funció d’estat, mentre que la calor (Q) i el treball (W) no ho són.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Comprendre el concepte de funció d’estat en termodinàmica.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer:
                  'ΔU només depèn dels estats inicial i final del sistema, independentment del procés seguit; en canvi, Q i W depenen del camí concret (per exemple, si l’expansió es fa a pressió constant o en diverses etapes).',
                step_by_step_solution: [
                  '1. Funció d’estat: el seu canvi depèn només de l’estat final menys l’inicial.',
                  '2. Tot i que Q i W varien segons el camí, la seva suma Q + W = ΔU sempre dona el mateix valor.',
                ],
                rubric: ['Defineix funció d’estat per a ΔU (0,5 p).', 'Explica la dependència del camí de Q i W (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-211-01',
              'CARD-QUI-211-02',
              'CARD-QUI-211-03',
              'CARD-QUI-211-04',
              'CARD-QUI-211-05',
            ],
            prerequisites: ['QUI-PRAC-1.2'],
            related_subtopics: ['QUI-2.1.2'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.1.2',
            topic_id: 'QUI-T2.1',
            block_id: 'QUI-B2',
            subject: 'QUIMICA',
            code: '2.1.2',
            title: 'Equacions termoquímiques, diagrames d’entalpia i processos exo/endotèrmics',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B2-TERMOQ'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.1.2, p. 6 i Precisions p. 11',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Diferenciar processos exotèrmics (ΔH < 0) i endotèrmics (ΔH > 0) i representar-los en diagrames d’entalpia.',
              'Realitzar càlculs d’estequiometria energètica.',
            ],
            key_concepts: ['Procés exotèrmic vs. endotèrmic', 'Diagrama entàlpic', 'Estequiometria energètica'],
            theory_summary:
              'Una equació termoquímica indica l’estat físic de cada substància i el valor de ΔH associat als coeficients estequiomètrics escrits. Els diagrames d’entalpia mostren el nivell energètic de reactius i productes.',
            theory_sections: [
              {
                title: '1. Equacions termoquímiques i regles de manipulació',
                body: 'Una equació termoquímica inclou l’equació química ajustada, l’estat físic de cada espècie (s, l, g, aq) —ja que els canvis d’estat absorbeixen o alliberen calor— i el valor de ΔH (habitualment ΔH° en condicions estàndard: 298 K i 1 bar / 1 atm).\n\nPropietats bàsiques:\n• Si multipliquem o dividim tots els coeficients per un factor n, ΔH també es multiplica o divideix per n (és una propietat extensiva).\n• Si invertim el sentit d’una reacció, ΔH canvia de signe (el que era exotèrmic passa a endotèrmic amb el mateix valor absolut).',
              },
              {
                title: '2. Processos exotèrmics vs. endotèrmics i diagrames d’entalpia',
                body: '• Procés exotèrmic (ΔH < 0): els productes tenen menor entalpia que els reactius (H_productes < H_reactius); el sistema allibera calor a l’entorn i el recipient s’escalfa.\n• Procés endotèrmic (ΔH > 0): els productes tenen major entalpia que els reactius (H_productes > H_reactius); el sistema absorbeix calor de l’entorn i el medi es refreda.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.1.2-DIAG',
                title: 'Diagrames d’entalpia: exotèrmic vs. endotèrmic',
                kind: 'schema',
                description: 'Nivells entàlpics de reactius i productes.',
                didactic_purpose: 'Nivells entàlpics de reactius i productes.',
                alt_text: 'Esquema visual: Diagrames d’entalpia: exotèrmic vs. endotèrmic.',
                summary_points: [
                  'Exotèrmic (ΔH < 0): Reactius (nivell alt) ──(fletxa avall, ΔH < 0)──▶ Productes (nivell baix) + calor alliberada.',
                  'Endotèrmic (ΔH > 0): Reactius (nivell baix) ──(fletxa amunt, ΔH > 0)──▶ Productes (nivell alt), absorbeix calor.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.1.2, p. 6',
              },
              {
                resource_id: 'VIS-QUI-2.1.2-ESTEQ',
                title: 'Passos per a càlculs d’estequiometria energètica',
                kind: 'table',
                description: 'Relació directa entre massa/volum de reactiu i calor intercanviada.',
                didactic_purpose: 'Evitar confondre kJ per mol de reacció amb kJ per mol d’un reactiu concret.',
                alt_text: 'Taula amb els tres passos d’estequiometria energètica: mols de substància, proporció estequiomètrica amb ΔH i signe.',
                table_headers: ['Pas', 'Operació', 'Precaució'],
                table_rows: [
                  ['1', 'Calcular els mols n de la substància donada', 'Comprovar si hi ha reactiu limitant si donen quantitats de dos reactius'],
                  ['2', 'Aplicar el factor estequiomètric (ΔH / coeficient)', 'Si l’equació té coeficient 2 i ΔH = −500 kJ, són −250 kJ per mol d’aquella substància'],
                  ['3', 'Expressar el resultat amb signe i unitat (kJ)', 'Indicar si s’allibera (−) o s’absorbeix (+)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.1.2, p. 6',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.1.2-01',
                title: 'Estequiometria energètica de la combustió del propà (2.1.2 · #1)',
                statement:
                  'La combustió del propà segueix l’equació: C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(l)   ΔH° = −2220 kJ.\nCalcula la calor alliberada en cremar 110 g de propà (M(C₃H₈) = 44,0 g·mol⁻¹) i el volum de CO₂ mesurat a 25 °C i 1 atm que es genera.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Realitzar càlculs d’estequiometria energètica.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer:
                  'Calor alliberada: 5550 kJ (ΔH = −5550 kJ); volum de CO₂ = 183,4 L.',
                step_by_step_solution: [
                  '1. Mols de C₃H₈: n = 110 g / 44,0 g·mol⁻¹ = 2,50 mols.',
                  '2. Calor: 2,50 mols × (−2220 kJ / 1 mol) = −5550 kJ (s’alliberen 5550 kJ).',
                  '3. Mols de CO₂: 2,50 × 3 = 7,50 mols. V = n·R·T / P = 7,50 × 0,082 × 298 / 1 = 183,3 L.',
                ],
                rubric: ['Mols de propà (0,3 p).', 'Calor alliberada 5550 kJ (0,35 p).', 'Volum de CO₂ (0,35 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.2-02',
                title: 'Manipulació d’equació termoquímica (2.1.2 · #2)',
                statement:
                  'Donada l’equació: 2 NH₃(g) → N₂(g) + 3 H₂(g)   ΔH° = +92,4 kJ.\nQuina és la variació d’entalpia de la síntesi d’1 mol d’NH₃(g) a partir de N₂(g) i H₂(g)? El procés de síntesi és exotèrmic o endotèrmic?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar les propietats extensives i d’inversió d’equacions termoquímiques.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer: '½ N₂(g) + 3/2 H₂(g) → NH₃(g) té ΔH° = −46,2 kJ; és un procés exotèrmic.',
                step_by_step_solution: [
                  '1. Invertim l’equació (canvi de signe): N₂ + 3 H₂ → 2 NH₃   ΔH° = −92,4 kJ.',
                  '2. Dividim per 2 per obtenir 1 mol d’NH₃: ΔH° = −92,4 / 2 = −46,2 kJ (< 0, exotèrmic).',
                ],
                rubric: ['Inversió de signe (0,5 p).', 'Divisió per 2 i classificació exotèrmica (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.2-03',
                title: 'Importància de l’estat físic a les equacions termoquímiques (2.1.2 · #3)',
                statement:
                  'Per què és imprescindible indicar si l’aigua formada en una combustió es troba en estat líquid H₂O(l) o gasós H₂O(g) abans de donar el valor de ΔH°?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Comprendre el significat complet d’una equació termoquímica.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer:
                  'Perquè el canvi d’estat H₂O(l) → H₂O(g) és un procés endotèrmic que absorbeix ~44 kJ·mol⁻¹; per tant, formar H₂O(l) allibera més calor (ΔH° més negatiu) que formar H₂O(g).',
                step_by_step_solution: [
                  '1. Vaporitzar aigua requereix energia per trencar enllaços d’hidrogen.',
                  '2. Per això l’estat físic altera el balanç entàlpic global de la reacció.',
                ],
                rubric: ['Explica que el canvi d’estat té associada una ΔH (0,5 p).', 'Indica que H₂O(l) allibera més calor que H₂O(g) (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.2-04',
                title: 'Diagrama entàlpic d’una descomposició endotèrmica (2.1.2 · #4)',
                statement:
                  'La descomposició del carbonat de calci, CaCO₃(s) → CaO(s) + CO₂(g), té ΔH° = +178 kJ.\na) Dibuixa o descriu el diagrama d’entalpia indicant la posició relativa de reactius i productes i el sentit de ΔH.\nb) Quants grams de CaCO₃ (M = 100 g·mol⁻¹) es descomponen si s’aporten 89 kJ a pressió constant?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Representar diagrames d’entalpia i calcular masses a partir de calor.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer:
                  'a) Reactiu CaCO₃(s) a un nivell entàlpic inferior i productes CaO(s) + CO₂(g) a un nivell superior, amb fletxa ascendent ΔH = +178 kJ. b) 50 g de CaCO₃ (0,5 mols).',
                step_by_step_solution: [
                  '1. ΔH > 0 → procés endotèrmic → H(productes) > H(reactius).',
                  '2. Mols descompostos = 89 kJ / 178 kJ·mol⁻¹ = 0,50 mols → massa = 0,50 × 100 = 50 g.',
                ],
                rubric: ['Diagrama endotèrmic correcte (0,5 p).', 'Càlcul de 50 g (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-212-01',
              'CARD-QUI-212-02',
              'CARD-QUI-212-03',
              'CARD-QUI-212-04',
              'CARD-QUI-212-05',
            ],
            prerequisites: ['QUI-2.1.1', 'QUI-PRAC-1.1'],
            related_subtopics: ['QUI-2.1.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.1.3',
            topic_id: 'QUI-T2.1',
            block_id: 'QUI-B2',
            subject: 'QUIMICA',
            code: '2.1.3',
            title: 'Llei de Hess, entalpies de formació estàndard i energies d’enllaç',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B2-TERMOQ'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.1.3, p. 6',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Calcular ΔH° de reacció mitjançant la llei de Hess, entalpies estàndard de formació i energies d’enllaç.',
            ],
            key_concepts: [
              'Llei de Hess',
              'ΔH°_r = Σ n·ΔH°_f(productes) − Σ n·ΔH°_f(reactius)',
              'ΔH_r ≈ Σ E_enllaços trencats − Σ E_enllaços formats',
            ],
            theory_summary:
              'Com que l’entalpia és una funció d’estat, la variació d’entalpia d’una reacció no depèn del camí seguit. Això permet sumar equacions termoquímiques (llei de Hess) o usar entalpies de formació estàndard (recordant que ΔH°_f = 0 per als elements en estat de referència).',
            theory_sections: [
              {
                title: '1. La llei de Hess (1840)',
                body: 'Com que l’entalpia H és una funció d’estat, la variació d’entalpia ΔH d’una reacció química és la mateixa tant si es produeix en una sola etapa com en diverses etapes intermèdies.\n\nPer calcular ΔH d’una reacció problema combinant reaccions donades:\n1. Identifica en quina reacció donada apareix cada espècie de la reacció objectiu.\n2. Inverteix les equacions on l’espècie estigui al costat contrari (canviant el signe de ΔH) i multiplica pels coeficients adients.\n3. Suma les equacions comprovant que els intermediaris s’anul·lin, i suma els valors de ΔH corresponents.',
              },
              {
                title: '2. Entalpies estàndard de formació (ΔH°_f)',
                body: 'L’entalpia estàndard de formació ΔH°_f d’un compost és la variació d’entalpia quan es forma 1 mol del compost a partir dels seus elements en el seu estat estàndard de referència (298 K i 1 bar). Per definició, ΔH°_f = 0 per a tot element en el seu estat més estable (p. ex. O₂(g), N₂(g), C(grafit), Fe(s)).\n\nFórmula clau:\n  ΔH°_reacció = Σ n_p · ΔH°_f(productes) − Σ n_r · ΔH°_f(reactius)',
              },
              {
                title: '3. Càlcul aproximat amb energies d’enllaç (fase gasosa)',
                body: 'Trencar enllaços absorbeix energia (positiva) i formar enllaços allibera energia (negativa). Per a reaccions entre molècules en fase gasosa:\n  ΔH_reacció ≈ Σ E(enllaços trencats, reactius) − Σ E(enllaços formats, productes)\n⚠️ Atenció! Aquesta fórmula va al revés que la d’entalpies de formació: és REACTIUS (trencats) menys PRODUCTES (formats)!',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.1.3-3MET',
                title: 'Els tres mètodes per calcular ΔH de reacció',
                kind: 'table',
                description: 'Comparació de fórmules i signes per no confondre entalpies de formació amb energies d’enllaç.',
                didactic_purpose: 'Prevenir l’error clàssic d’invertir reactius i productes entre tots dos mètodes.',
                alt_text: 'Taula comparativa dels tres mètodes: Llei de Hess, Entalpies de formació (Productes - Reactius) i Energies d’enllaç (Trencats - Formats).',
                table_headers: ['Mètode', 'Fórmula', 'Precaució clau'],
                table_rows: [
                  ['Llei de Hess', 'Σ ΔH_etapes ajustades', 'Invertir equació canvia signe; multiplicar coeficient multiplica ΔH'],
                  ['Entalpies de formació', 'Σ n·ΔH°_f(prod) − Σ n·ΔH°_f(react)', 'Productes − Reactius; ΔH°_f(element estable) = 0'],
                  ['Energies d’enllaç', 'Σ E(trencats, react) − Σ E(formats, prod)', 'Reactius − Productes; comptar tots els enllaços (simples, dobles, triples) només en gas'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.1.3, p. 6',
              },
              {
                resource_id: 'VIS-QUI-2.1.3-HESS',
                title: 'Esquema visual de la Llei de Hess',
                kind: 'schema',
                description: 'Independència del camí per a funcions d’estat.',
                didactic_purpose: 'Independència del camí per a funcions d’estat.',
                alt_text: 'Esquema visual: Esquema visual de la Llei de Hess.',
                summary_points: [
                  'Camí directe: A + B ──(ΔH_total)──▶ C + D',
                  'Camí alternatiu: A + B ──(ΔH₁)──▶ Intermedi ──(ΔH₂)──▶ C + D',
                  'Com que H és funció d’estat: ΔH_total = ΔH₁ + ΔH₂.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.1.3, p. 6',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.1.3-01',
                title: 'Càlcul amb Llei de Hess (2.1.3 · #1)',
                statement:
                  'Calcula l’entalpia de formació del monòxid de carboni, C(grafit) + ½ O₂(g) → CO(g), a partir de:\n(1) C(grafit) + O₂(g) → CO₂(g)   ΔH°₁ = −393,5 kJ\n(2) CO(g) + ½ O₂(g) → CO₂(g)   ΔH°₂ = −283,0 kJ',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar la llei de Hess per calcular ΔH°.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer: 'ΔH° = −110,5 kJ·mol⁻¹.',
                step_by_step_solution: [
                  '1. Mantenim l’equació (1) tal qual: C(grafit) + O₂(g) → CO₂(g)   ΔH°₁ = −393,5 kJ.',
                  '2. Invertim l’equació (2): CO₂(g) → CO(g) + ½ O₂(g)   −ΔH°₂ = +283,0 kJ.',
                  '3. Sumem: C(grafit) + ½ O₂(g) → CO(g) amb ΔH° = −393,5 + 283,0 = −110,5 kJ.',
                ],
                rubric: ['Inversió correcta de (2) i canvi de signe (0,5 p).', 'Suma neta i resultat −110,5 kJ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.3-02',
                title: 'Càlcul mitjançant entalpies estàndard de formació (2.1.3 · #2)',
                statement:
                  'Calcula l’entalpia estàndard de combustió de l’etanol líquid:\nC₂H₅OH(l) + 3 O₂(g) → 2 CO₂(g) + 3 H₂O(l)\nDades ΔH°_f (kJ·mol⁻¹): C₂H₅OH(l) = −277,7; CO₂(g) = −393,5; H₂O(l) = −285,8.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Calcular ΔH° de reacció amb entalpies estàndard de formació.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer: 'ΔH°_c = −1366,7 kJ·mol⁻¹.',
                step_by_step_solution: [
                  '1. Recordem que ΔH°_f(O₂(g)) = 0.',
                  '2. Σ prod = 2(−393,5) + 3(−285,8) = −787,0 − 857,4 = −1644,4 kJ.',
                  '3. Σ react = 1(−277,7) + 3(0) = −277,7 kJ.',
                  '4. ΔH° = −1644,4 − (−277,7) = −1366,7 kJ·mol⁻¹.',
                ],
                rubric: ['ΔH°_f(O₂) = 0 i coeficients correctes (0,4 p).', 'Càlcul Productes − Reactius = −1366,7 kJ (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.3-03',
                title: 'Càlcul amb energies d’enllaç (2.1.3 · #3)',
                statement:
                  'Estima ΔH° de la hidrogenació de l’etè en fase gasosa: CH₂=CH₂(g) + H₂(g) → CH₃–CH₃(g).\nDades d’energies d’enllaç (kJ·mol⁻¹): C=C: 614; C–C: 348; C–H: 413; H–H: 436.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Calcular ΔH de reacció a partir d’energies d’enllaç.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer: 'ΔH° ≈ −124 kJ·mol⁻¹.',
                step_by_step_solution: [
                  '1. Enllaços trencats (reactius): 1(C=C) + 4(C–H) + 1(H–H) = 614 + 4(413) + 436 = 2702 kJ.',
                  '2. Enllaços formats (productes): 1(C–C) + 6(C–H) = 348 + 6(413) = 2826 kJ.',
                  '3. ΔH° ≈ 2702 − 2826 = −124 kJ·mol⁻¹ (també es pot simplificar als enllaços que canvien: 1 C=C + 1 H–H − 1 C–C − 2 C–H = −124 kJ).',
                ],
                rubric: ['Recompte exacte d’enllaços trencats i formats (0,5 p).', 'Fórmula Trencats − Formats = −124 kJ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.3-04',
                title: 'Obtenció d’una ΔH°_f desconeguda des de ΔH°_r (2.1.3 · #4)',
                statement:
                  'La combustió d’1 mol de benzè líquid (C₆H₆(l) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l)) allibera 3267 kJ. Sabent que ΔH°_f(CO₂(g)) = −393,5 kJ·mol⁻¹ i ΔH°_f(H₂O(l)) = −285,8 kJ·mol⁻¹, calcula ΔH°_f(C₆H₆(l)).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Utilitzar les entalpies de formació de manera inversa.',
                rule_id: 'QUI-B2-TERMOQ',
                correct_answer: 'ΔH°_f(C₆H₆(l)) = +48,6 kJ·mol⁻¹.',
                step_by_step_solution: [
                  '1. ΔH°_r = −3267 kJ = 6(−393,5) + 3(−285,8) − ΔH°_f(C₆H₆).',
                  '2. −3267 = −2361,0 − 857,4 − ΔH°_f(C₆H₆) = −3218,4 − ΔH°_f(C₆H₆).',
                  '3. ΔH°_f(C₆H₆) = −3218,4 + 3267 = +48,6 kJ·mol⁻¹.',
                ],
                rubric: ['Signe negatiu de combustió −3267 kJ (0,3 p).', 'Aïllament i resultat +48,6 kJ·mol⁻¹ (0,7 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-213-01',
              'CARD-QUI-213-02',
              'CARD-QUI-213-03',
              'CARD-QUI-213-04',
              'CARD-QUI-213-05',
            ],
            prerequisites: ['QUI-2.1.2'],
            related_subtopics: ['QUI-2.1.5'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.1.4',
            topic_id: 'QUI-T2.1',
            block_id: 'QUI-B2',
            subject: 'QUIMICA',
            code: '2.1.4',
            title: 'Segon principi de la termodinàmica i entropia',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B2-GIBBS'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.1.4, p. 6',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Predir qualitativament el signe de ΔS en una reacció (canvis d’estat i variació de mols de gas).',
              'Calcular ΔS° a partir d’entropies molars estàndard.',
            ],
            key_concepts: ['Entropia (S)', 'Segon principi', 'Unitats: J·K⁻¹·mol⁻¹ (compte amb kJ vs J!)'],
            theory_summary:
              'L’entropia (S) mesura el grau de dispersió o desordre molecular. Quan en una reacció augmenten els mols de gas (Δn_gas > 0), ΔS sol ser positiva. Atenció a les unitats: l’entropia s’expressa habitualment en J·K⁻¹·mol⁻¹, mentre que ΔH ve en kJ·mol⁻¹.',
            theory_sections: [
              {
                title: '1. Entropia (S) i segon principi de la termodinàmica',
                body: 'El primer principi diu que l’energia es conserva, però no explica per què els processos espontanis només van en un sentit (p. ex. un gas s’expandeix al buit i no es comprimeix sol). L’entropia (S) és una funció d’estat que mesura el grau de desordre o dispersió energètica i espacial de les partícules d’un sistema.\n\nEl segon principi estableix que en tot procés espontani l’entropia total de l’univers augmenta:\n  ΔS_univers = ΔS_sistema + ΔS_entorn > 0.',
              },
              {
                title: '2. Predicció qualitativa i càlcul de ΔS°',
                body: '• Predicció del signe de ΔS_sistema:\n  – Estat físic: S(gas) >> S(líquid) > S(sòlid). La fusió, vaporització i sublimació tenen ΔS > 0.\n  – Variació de mols de gas (Δn_gas): si Δn_gas > 0 (es formen més mols de gas dels que es consumeixen), ΔS > 0; si Δn_gas < 0, ΔS < 0.\n  – Dissolució d’un sòlid o augment de temperatura: augmenten la dispersió (ΔS > 0).\n\n• Càlcul quantitatiu de ΔS°:\n  ΔS°_reacció = Σ n_p · S°(productes) − Σ n_r · S°(reactius)\n⚠️ Recorda: S°(element pur) ≠ 0 (només és zero en un cristall perfecte a 0 K!), i les unitats de S° són J·K⁻¹·mol⁻¹ (cal dividir per 1.000 per passar a kJ·K⁻¹·mol⁻¹ quan s’utilitza a l’equació de Gibbs!).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.1.4-SIGNE',
                title: 'Guia ràpida per predir el signe de ΔS',
                kind: 'table',
                description: 'Criteris qualitatius d’entropia en reaccions i canvis físics.',
                didactic_purpose: 'Decidir ràpidament si ΔS > 0 o ΔS < 0 sense dades numèriques.',
                alt_text: 'Taula per predir el signe de ΔS segons canvis d’estat i Δn_gas.',
                table_headers: ['Situació', 'Signe de ΔS', 'Exemple'],
                table_rows: [
                  ['Pas a un estat més desordenat (s → l → g)', 'ΔS > 0 (+)', 'H₂O(l) → H₂O(g)'],
                  ['Augment de mols de gas (Δn_gas > 0)', 'ΔS > 0 (+)', 'CaCO₃(s) → CaO(s) + CO₂(g)'],
                  ['Disminució de mols de gas (Δn_gas < 0)', 'ΔS < 0 (−)', 'N₂(g) + 3 H₂(g) → 2 NH₃(g)'],
                  ['Condensació o cristal·lització (g → l → s)', 'ΔS < 0 (−)', 'CO₂(g) → CO₂(s)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.1.4, p. 6',
              },
              {
                resource_id: 'VIS-QUI-2.1.4-TRAP',
                title: 'Dues trampes típiques d’entropia a les PAU',
                kind: 'schema',
                description: 'Errors freqüents en càlculs de ΔS°.',
                didactic_purpose: 'Errors freqüents en càlculs de ΔS°.',
                alt_text: 'Esquema visual: Dues trampes típiques d’entropia a les PAU.',
                summary_points: [
                  'Trampa 1: posar S° = 0 als elements purs (com O₂ o N₂). NO és zero! Només ΔH°_f i ΔG°_f són zero per als elements.',
                  'Trampa 2: oblidar que S° ve en J·K⁻¹·mol⁻¹ i sumar-lo directament a ΔH° en kJ·mol⁻¹.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.1.4, p. 6',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.1.4-01',
                title: 'Predicció qualitativa del signe de ΔS (2.1.4 · #1)',
                statement:
                  'Prediu el signe de ΔS (positiu o negatiu) en cadascun dels processos següents i justifica-ho:\na) 2 KClO₃(s) → 2 KCl(s) + 3 O₂(g)\nb) 2 NO(g) + O₂(g) → 2 NO₂(g)\nc) NH₃(g) + HCl(g) → NH₄Cl(s)',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Predir qualitativament el signe de ΔS.',
                rule_id: 'QUI-B2-GIBBS',
                correct_answer:
                  'a) ΔS > 0 (Δn_gas = +3; apareix gas a partir de sòlids). b) ΔS < 0 (Δn_gas = 2 − 3 = −1; disminueixen els mols gasosos). c) ΔS < 0 (Δn_gas = −2; dos gasos formen un sòlid cristal·lí ordenat).',
                step_by_step_solution: [
                  '1. a) De 0 mols de gas a 3 mols d’O₂(g) → augmenta molt el desordre → ΔS > 0.',
                  '2. b) De 3 mols de gas a 2 mols de gas → disminueix el nombre de partícules gasoses → ΔS < 0.',
                  '3. c) De 2 mols de gas a un sòlid → gran reducció de mobilitat → ΔS < 0.',
                ],
                rubric: ['Signe i justificació per Δn_gas/estat físic: ~0,33 p cadascun.'],
              },
              {
                exercise_id: 'EX-QUI-2.1.4-02',
                title: 'Càlcul de ΔS° de síntesi de l’amoníac (2.1.4 · #2)',
                statement:
                  'Calcula ΔS° (en J·K⁻¹ i en kJ·K⁻¹) per a la reacció N₂(g) + 3 H₂(g) → 2 NH₃(g).\nDades S° (J·mol⁻¹·K⁻¹): N₂(g) = 191,6; H₂(g) = 130,7; NH₃(g) = 192,8.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Calcular ΔS° a partir d’entropies molars estàndard.',
                rule_id: 'QUI-B2-GIBBS',
                correct_answer: 'ΔS° = −198,1 J·K⁻¹ = −0,1981 kJ·K⁻¹.',
                step_by_step_solution: [
                  '1. ΔS° = 2·S°(NH₃) − [1·S°(N₂) + 3·S°(H₂)].',
                  '2. ΔS° = 2(192,8) − [191,6 + 3(130,7)] = 385,6 − 583,7 = −198,1 J·K⁻¹ = −0,1981 kJ·K⁻¹.',
                ],
                rubric: ['No posar 0 a N₂ i H₂ (0,3 p).', 'Càlcul en J·K⁻¹ i conversió a kJ·K⁻¹ (0,7 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.4-03',
                title: 'Segon principi i processos aparentment ordenadors (2.1.4 · #3)',
                statement:
                  'La congelació de l’aigua líquida a −10 °C fa disminuir l’entropia de l’aigua (ΔS_sistema < 0). Per què aquest procés és espontani a −10 °C sense violar el segon principi de la termodinàmica?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Aplicar el segon principi (ΔS_univers > 0).',
                rule_id: 'QUI-B2-GIBBS',
                correct_answer:
                  'Perquè el segon principi exigeix que augmenti l’entropia total de l’univers (ΔS_univ = ΔS_sist + ΔS_entorn > 0). En congelar-se, l’aigua allibera calor exotèrmicament a l’entorn i fa augmentar ΔS_entorn en una quantitat superior a la disminució de ΔS_sistema.',
                step_by_step_solution: [
                  '1. ΔS_sistema < 0 és possible si ΔS_entorn > |ΔS_sistema|.',
                  '2. L’alliberament de calor de solidificació augmenta l’agitació tèrmica de l’entorn (ΔS_entorn > 0), fent que ΔS_univers > 0.',
                ],
                rubric: ['Distingeix sistema i univers (0,5 p).', 'Explica que ΔS_entorn compensa per la calor cedida (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.4-04',
                title: 'Comparació d’entropies molars d’estats i complexitat (2.1.4 · #4)',
                statement:
                  'Ordena de menor a major entropia molar estàndard a 298 K les substàncies següents: H₂O(l), H₂O(g), C(diamant) i C₃H₈(g). Justifica breument.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar l’entropia molar amb l’estat físic i la complexitat molecular.',
                rule_id: 'QUI-B2-GIBBS',
                correct_answer:
                  'C(diamant) < H₂O(l) < H₂O(g) < C₃H₈(g). El diamant és un sòlid covalent rígid (mínim desordre); el líquid té més mobilitat; els gasos tenen molta més entropia, i entre dos gasos, C₃H₈ té més àtoms i modes de vibració/rotació que H₂O.',
                step_by_step_solution: [
                  '1. Sòlid cristal·lí < líquid < gas.',
                  '2. Entre gasos a la mateixa T, les molècules més grans i complexes tenen més microestats (major entropia).',
                ],
                rubric: ['Ordre correcte (0,5 p).', 'Justificació per estat físic i complexitat molecular (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-214-01',
              'CARD-QUI-214-02',
              'CARD-QUI-214-03',
              'CARD-QUI-214-04',
              'CARD-QUI-214-05',
            ],
            prerequisites: ['QUI-2.1.1'],
            related_subtopics: ['QUI-2.1.5'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.1.5',
            topic_id: 'QUI-T2.1',
            block_id: 'QUI-B2',
            subject: 'QUIMICA',
            code: '2.1.5',
            title: 'Energia lliure de Gibbs i espontaneïtat',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B2-GIBBS'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.1.5, p. 6 i Precisions p. 11',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Aplicar ΔG° = ΔH° − T·ΔS° i el criteri d’espontaneïtat (ΔG < 0).',
              'Determinar l’interval de temperatures en què un procés és espontani.',
              'Relacionar ΔG amb el treball útil màxim a P i T constants (ΔG = W_útil).',
            ],
            key_concepts: [
              'Equació de Gibbs (ΔG° = ΔH° − T·ΔS°)',
              'Espontaneïtat (ΔG < 0)',
              'Temperatura d’equilibri (T = ΔH°/ΔS°)',
              'ΔG = W_útil a P, T constants',
            ],
            theory_summary:
              'A pressió i temperatura constants, una reacció és termodinàmicament espontània quan ΔG < 0. Segons els signes de ΔH° i ΔS°, una reacció pot ser espontània a qualsevol temperatura (ΔH° < 0, ΔS° > 0), mai espontània (ΔH° > 0, ΔS° < 0), o espontània només per sobre o per sota d’una temperatura límit.',
            theory_sections: [
              {
                title: '1. L’energia lliure de Gibbs (G) i criteri d’espontaneïtat',
                body: 'Per predir si un procés és espontani sense haver de calcular ΔS_entorn, J. W. Gibbs va definir l’energia lliure G = H − T·S. A pressió i temperatura constants:\n  ΔG = ΔH − T · ΔS   (en condicions estàndard: ΔG° = ΔH° − T · ΔS°)\n\nCriteri d’espontaneïtat (a P i T constants):\n• ΔG < 0: procés espontani (termodinàmicament favorable en el sentit escrit).\n• ΔG = 0: sistema en equilibri (la temperatura d’equilibri en què canvia el signe és T_eq = ΔH° / ΔS°).\n• ΔG > 0: procés no espontani (serà espontani el procés invers).\n\n⚠️ Termodinàmica ≠ Cinètica: que una reacció sigui espontània (ΔG < 0) NO indica que sigui ràpida; pot ser extremadament lenta si té una energia d’activació alta (p. ex. combustió del paper a 25 °C).',
              },
              {
                title: '2. Els quatre casos possibles segons els signes de ΔH i ΔS',
                body: '1. ΔH < 0 i ΔS > 0: ΔG sempre < 0 → espontània a TOTA temperatura.\n2. ΔH > 0 i ΔS < 0: ΔG sempre > 0 → MAI espontània a cap temperatura (espontània la inversa).\n3. ΔH < 0 i ΔS < 0: espontània només a temperatures BAIXES (quan |ΔH| > |T·ΔS|, és a dir T < ΔH/ΔS).\n4. ΔH > 0 i ΔS > 0: espontània només a temperatures ALTES (quan T·ΔS > ΔH, és a dir T > ΔH/ΔS).',
              },
              {
                title: '3. Significat de ΔG com a treball útil màxim (SRC-QUI-01, p. 11)',
                body: 'A pressió i temperatura constants, −ΔG representa el treball màxim diferent del d’expansió (treball útil, W_útil, com el treball elèctric en una pila galvànica o el treball bioquímic de l’ATP) que es pot extreure d’un procés espontani: ΔG = W_útil,màx (per a un procés espontani ΔG < 0, el sistema pot fer treball útil sobre l’entorn).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.1.5-CASOS',
                title: 'Taula d’espontaneïtat segons ΔH, ΔS i temperatura',
                kind: 'table',
                description: 'Els quatre escenaris de ΔG = ΔH − T·ΔS.',
                didactic_purpose: 'Determinar immediatament si una reacció depèn de la temperatura.',
                alt_text: 'Taula amb les quatre combinacions de signes de ΔH i ΔS i el resultat d’espontaneïtat.',
                table_headers: ['ΔH', 'ΔS', 'Signe de ΔG = ΔH − T·ΔS', 'Espontaneïtat'],
                table_rows: [
                  ['− (exotèrmic)', '+ (més desordre)', 'Sempre negatiu (−)', 'Espontània a totes les temperatures'],
                  ['+ (endotèrmic)', '− (menys desordre)', 'Sempre positiu (+)', 'No espontània a cap temperatura'],
                  ['− (exotèrmic)', '− (menys desordre)', 'Negatiu a T baixes', 'Espontània si T < ΔH / ΔS'],
                  ['+ (endotèrmic)', '+ (més desordre)', 'Negatiu a T altes', 'Espontània si T > ΔH / ΔS'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.1.5, p. 6',
              },
              {
                resource_id: 'VIS-QUI-2.1.5-WORK',
                title: 'Significat físic de ΔG i avís de unitats',
                kind: 'schema',
                description: 'Treball útil i temperatura d’inversió.',
                didactic_purpose: 'Treball útil i temperatura d’inversió.',
                alt_text: 'Esquema visual: Significat físic de ΔG i avís de unitats.',
                summary_points: [
                  'Treball útil: a P, T constants, |ΔG| = treball útil màxim (no d’expansió) que pot subministrar el procés (p. ex. energia elèctrica d’una pila).',
                  'Temperatura d’equilibri: T_eq = ΔH° / ΔS° (amb ΔH° i ΔS° en les mateixes unitats: tots dos en J o tots dos en kJ!).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.1.5, p. 6 i p. 11',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.1.5-01',
                title: 'Càlcul de ΔG° i temperatura límit d’espontaneïtat (2.1.5 · #1)',
                statement:
                  'Per a la descomposició tèrmica CaCO₃(s) → CaO(s) + CO₂(g), ΔH° = +178,3 kJ·mol⁻¹ i ΔS° = +160,4 J·mol⁻¹·K⁻¹.\na) Calcula ΔG° a 298 K i indica si és espontània a temperatura ambient.\nb) A partir de quina temperatura (en °C) esdevé espontània (suposant ΔH° i ΔS° constants amb T)?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Aplicar ΔG° = ΔH° − T·ΔS° i determinar l’interval de temperatures d’espontaneïtat.',
                rule_id: 'QUI-B2-GIBBS',
                correct_answer:
                  'a) ΔG°(298 K) = +130,5 kJ·mol⁻¹ > 0 (no espontània). b) T > 1111,6 K (838,4 °C).',
                step_by_step_solution: [
                  '1. Passem ΔS° a kJ: ΔS° = +0,1604 kJ·mol⁻¹·K⁻¹.',
                  '2. ΔG°(298) = 178,3 − 298 × 0,1604 = 178,3 − 47,8 = +130,5 kJ·mol⁻¹ (> 0, no espontània).',
                  '3. Per ser espontània (ΔG° < 0): 178,3 − T(0,1604) < 0 → T > 178,3 / 0,1604 = 1111,6 K = 838,4 °C.',
                ],
                rubric: ['Conversió de ΔS° a kJ (0,3 p).', 'ΔG° a 298 K (0,35 p).', 'Temperatura límit 1111,6 K / 838,4 °C (0,35 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.5-02',
                title: 'Anàlisi qualitativa dels 4 casos d’espontaneïtat (2.1.5 · #2)',
                statement:
                  'Sense fer càlculs numèrics, indica en quines condicions de temperatura seran espontànies les reaccions:\na) 2 H₂O₂(l) → 2 H₂O(l) + O₂(g)   (ΔH° < 0)\nb) 3 O₂(g) → 2 O₃(g)   (ΔH° > 0)',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Predir l’espontaneïtat a partir dels signes de ΔH i ΔS.',
                rule_id: 'QUI-B2-GIBBS',
                correct_answer:
                  'a) ΔH < 0 i ΔS > 0 (Δn_gas = +1) → ΔG < 0 sempre → espontània a totes les temperatures. b) ΔH > 0 i ΔS < 0 (Δn_gas = −1) → ΔG > 0 sempre → no espontània a cap temperatura.',
                step_by_step_solution: [
                  '1. a) Exotèrmica i augmenta el gas → ΔH − T·ΔS sempre negatiu.',
                  '2. b) Endotèrmica i disminueix el gas → ΔH − T·ΔS sempre positiu.',
                ],
                rubric: ['Signe de ΔS i conclusió per a (0,5 p).', 'Signe de ΔS i conclusió per b (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.5-03',
                title: 'Significat de ΔG com a treball útil (2.1.5 · #3)',
                statement:
                  'Una pila galvànica funciona a 25 °C i 1 bar mitjançant una reacció amb ΔG° = −212 kJ·mol⁻¹. Quin és el significat físic d’aquest valor respecte al treball útil que pot subministrar la pila? Per què una reacció amb ΔG < 0 pot no observar-se a temperatura ambient?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar ΔG amb el treball útil màxim i distingir espontaneïtat de velocitat.',
                rule_id: 'QUI-B2-GIBBS',
                correct_answer:
                  'Indica que el procés pot realitzar com a màxim 212 kJ de treball útil (treball elèctric, diferent del treball P·ΔV) per cada mol de reacció. Tot i això, una reacció espontània pot no observar-se si la seva velocitat cinètica és molt baixa per una energia d’activació elevada.',
                step_by_step_solution: [
                  '1. −ΔG = W_útil,màx a P i T constants (treball elèctric aprofitable).',
                  '2. ΔG < 0 només garanteix espontaneïtat termodinàmica, no rapidesa cinètica.',
                ],
                rubric: ['Significat de treball útil màxim (0,5 p).', 'Distinció entre espontaneïtat termodinàmica i cinètica (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.1.5-04',
                title: 'Càlcul de ΔG° a partir de ΔG°_f (2.1.5 · #4)',
                statement:
                  'Calcula ΔG° a 298 K per a la reacció 2 SO₂(g) + O₂(g) → 2 SO₃(g) sabent que ΔG°_f(SO₂(g)) = −300,1 kJ·mol⁻¹ i ΔG°_f(SO₃(g)) = −371,1 kJ·mol⁻¹. És espontània a 298 K?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar energies lliures estàndard de formació i el criteri ΔG < 0.',
                rule_id: 'QUI-B2-GIBBS',
                correct_answer: 'ΔG° = −142,0 kJ (< 0, espontània a 298 K).',
                step_by_step_solution: [
                  '1. ΔG°_f(O₂(g)) = 0 (element en estat estàndard).',
                  '2. ΔG° = 2(−371,1) − [2(−300,1) + 0] = −742,2 + 600,2 = −142,0 kJ (< 0, espontània).',
                ],
                rubric: ['ΔG°_f(O₂) = 0 i fórmula Productes − Reactius (0,6 p).', 'Resultat −142,0 kJ i conclusió espontània (0,4 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-215-01',
              'CARD-QUI-215-02',
              'CARD-QUI-215-03',
              'CARD-QUI-215-04',
              'CARD-QUI-215-05',
            ],
            prerequisites: ['QUI-2.1.3', 'QUI-2.1.4'],
            related_subtopics: ['QUI-2.5.3'],
            content_status: 'complete',
          },
        ],
      },
      {
        topic_id: 'QUI-T2.2',
        block_id: 'QUI-B2',
        subject: 'QUIMICA',
        code: '2.2',
        title: 'Cinètica química',
        description: 'Teoria de col·lisions, factors de velocitat, catalitzadors i llei diferencial de velocitat.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-2.2.1',
            topic_id: 'QUI-T2.2',
            block_id: 'QUI-B2',
            subject: 'QUIMICA',
            code: '2.2.1',
            title: 'Teoria de les col·lisions i energia d’activació',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B2-CIN-COLISIONES'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.2.1, p. 6',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Explicar la velocitat de reacció segons la teoria de les col·lisions (freqüència de xocs, energia mínima ≥ E_a i orientació adequada).',
              'No utilitzar el model de l’estat de transició per a justificacions (exclòs expressament).',
            ],
            key_concepts: ['Xoc eficaç', 'Energia d’activació (E_a)', 'Orientació molecular'],
            theory_summary:
              'Perquè dues molècules reaccionin han de xocar amb una orientació geomètrica favorable i amb una energia cinètica igual o superior a l’energia d’activació (E_a).',
            theory_sections: [
              {
                title: '1. Velocitat de reacció: definició i estequiometria',
                body: 'La velocitat d’una reacció química mesura la rapidesa amb què disminueix la concentració dels reactius o augmenta la dels productes al llarg del temps (expressada habitualment en mol·L⁻¹·s⁻¹). Per a una reacció general a A + b B → c C + d D:\n  v = −(1/a)·(d[A]/dt) = −(1/b)·(d[B]/dt) = +(1/c)·(d[C]/dt) = +(1/d)·(d[D]/dt)\nAixí la velocitat és sempre positiva i única independentment de l’espècie mesurada.',
              },
              {
                title: '2. Teoria de les col·lisions i condicions de xoc eficaç',
                body: 'Segons la teoria de les col·lisions, perquè es produeixi una reacció química entre partícules, no n’hi ha prou que xoquin; el xoc ha de ser eficaç, cosa que exigeix dues condicions simultànies:\n1. Energia suficient: l’energia cinètica conjunta de les molècules que xoquen ha de ser igual o superior a un llindar mínim anomenat energia d’activació (E_a), necessari per afeblir els enllaços inicials.\n2. Orientació adequada: les molècules han d’impactar amb la geometria espacial correcta perquè s’enfrontin els àtoms que han de formar els nous enllaços.\n\nPer tant, la velocitat de reacció augmenta si augmenta la freqüència total de col·lisions o la fracció de col·lisions eficaces.',
              },
              {
                title: '3. Restricció oficial PAU 2027 (SRC-QUI-01)',
                body: 'Les justificacions cinètiques s’han de fer mitjançant la teoria de les col·lisions (freqüència de xocs, energia ≥ E_a i orientació); queda exclòs justificar processos basant-se en el model de l’estat de transició o l’equació d’Arrhenius.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.2.1-COL',
                title: 'Condicions per a un xoc eficaç (Teoria de col·lisions)',
                kind: 'schema',
                description: 'Per què no tots els xocs produeixen reacció.',
                didactic_purpose: 'Per què no tots els xocs produeixen reacció.',
                alt_text: 'Esquema visual: Condicions per a un xoc eficaç (Teoria de col·lisions).',
                summary_points: [
                  'Xoc entre reactius → Té energia ≥ E_a? NO → Rebot elàstic (sense reacció).',
                  'Té energia ≥ E_a? SÍ → Té orientació adequada? NO → Rebot sense reacció.',
                  'Té energia ≥ E_a I orientació adequada → XOC EFICAÇ → Formació de productes.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.2.1, p. 6',
              },
              {
                resource_id: 'VIS-QUI-2.2.1-VEL',
                title: 'Relació estequiomètrica de velocitats',
                kind: 'table',
                description: 'Com relacionar la desaparició d’un reactiu amb la formació d’un producte.',
                didactic_purpose: 'Evitar oblidar els coeficients estequiomètrics en passar de Δ[A]/Δt a Δ[C]/Δt.',
                alt_text: 'Taula amb la fórmula de velocitat general i un exemple aplicat a N2 + 3 H2 -> 2 NH3.',
                table_headers: ['Reacció exemple', 'Velocitat de reacció', 'Relació pràctica'],
                table_rows: [
                  ['N₂(g) + 3 H₂(g) → 2 NH₃(g)', 'v = −Δ[N₂]/Δt = −⅓ Δ[H₂]/Δt = +½ Δ[NH₃]/Δt', 'L’H₂ desapareix 3 vegades més ràpid que el N₂'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.2.1, p. 6',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.2.1-01',
                title: 'Requisits de la teoria de col·lisions (2.2.1 · #1)',
                statement:
                  'En un recipient amb H₂(g) i Cl₂(g) a temperatura ambient es produeixen milers de milions de xocs per segon, però gairebé no hi ha reacció fins que no s’aporta energia. Explica per què no tots els xocs produeixen reacció segons la teoria de les col·lisions.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Explicar la velocitat segons la teoria de col·lisions (E_a i orientació).',
                rule_id: 'QUI-B2-CIN-COLISIONES',
                correct_answer:
                  'Perquè un xoc sigui eficaç cal que es compleixin dues condicions: que les molècules xoquen amb energia cinètica igual o superior a l’energia d’activació (E_a) i que tinguin l’orientació geomètrica adequada.',
                step_by_step_solution: [
                  '1. A temperatura ambient, la majoria de molècules tenen energia menor que E_a.',
                  '2. Fins i tot superant E_a, un xoc mal orientat tampoc forma productes.',
                ],
                rubric: ['Esmenta energia ≥ E_a (0,5 p).', 'Esmenta orientació geomètrica adequada (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.2.1-02',
                title: 'Relació de velocitats de desaparició i formació (2.2.1 · #2)',
                statement:
                  'Per a la reacció 4 NH₃(g) + 5 O₂(g) → 4 NO(g) + 6 H₂O(g), en un instant donat l’amoníac es consumeix a una velocitat de 0,20 mol·L⁻¹·s⁻¹. Calcula:\na) La velocitat general de la reacció en aquell instant.\nb) La velocitat de consum d’O₂ i la de formació d’H₂O.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar la velocitat de reacció amb les variacions de concentració.',
                rule_id: 'QUI-B2-CIN-COLISIONES',
                correct_answer:
                  'a) v = 0,050 mol·L⁻¹·s⁻¹. b) Consum d’O₂ = 0,25 mol·L⁻¹·s⁻¹; formació d’H₂O = 0,30 mol·L⁻¹·s⁻¹.',
                step_by_step_solution: [
                  '1. v = −(1/4)·(d[NH₃]/dt) = (1/4)(0,20) = 0,050 mol·L⁻¹·s⁻¹.',
                  '2. Consum d’O₂: 5 × v = 5 × 0,050 = 0,25 mol·L⁻¹·s⁻¹.',
                  '3. Formació d’H₂O: 6 × v = 6 × 0,050 = 0,30 mol·L⁻¹·s⁻¹.',
                ],
                rubric: ['Velocitat general 0,050 mol·L⁻¹·s⁻¹ (0,4 p).', 'Velocitats d’O₂ i H₂O correctes (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.2.1-03',
                title: 'Energia d’activació directa vs. inversa (2.2.1 · #3)',
                statement:
                  'Una reacció exotèrmica té ΔH = −60 kJ i una energia d’activació directa E_a(dir) = +85 kJ. Quina serà l’energia d’activació de la reacció inversa E_a(inv)?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar E_a directa, E_a inversa i ΔH.',
                rule_id: 'QUI-B2-CIN-COLISIONES',
                correct_answer: 'E_a(inv) = +145 kJ.',
                step_by_step_solution: [
                  '1. En tota reacció d’una etapa: ΔH = E_a(dir) − E_a(inv).',
                  '2. −60 = 85 − E_a(inv) → E_a(inv) = 85 + 60 = +145 kJ.',
                ],
                rubric: ['Relació ΔH = E_a(dir) − E_a(inv) (0,5 p).', 'Resultat +145 kJ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.2.1-04',
                title: 'Comparació de dues reaccions amb diferent E_a (2.2.1 · #4)',
                statement:
                  'Dues reaccions a la mateixa temperatura tenen energies d’activació E_a(1) = 40 kJ·mol⁻¹ i E_a(2) = 110 kJ·mol⁻¹. Quina serà més ràpida a temperatura ambient i per què, segons la teoria de col·lisions?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar la magnitud d’E_a amb la velocitat.',
                rule_id: 'QUI-B2-CIN-COLISIONES',
                correct_answer:
                  'La reacció 1 serà molt més ràpida, perquè en tenir una energia d’activació menor, una fracció molt més gran de les col·lisions entre molècules supera el llindar d’energia necessari per ser eficaç.',
                step_by_step_solution: [
                  '1. A la mateixa temperatura, la distribució d’energies cinètiques és similar.',
                  '2. Un llindar E_a més baix implica un percentatge superior de xocs amb E ≥ E_a.',
                ],
                rubric: ['Identifica reacció 1 (0,4 p).', 'Justifica per major fracció de xocs amb E ≥ E_a (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-221-01',
              'CARD-QUI-221-02',
              'CARD-QUI-221-03',
              'CARD-QUI-221-04',
              'CARD-QUI-221-05',
            ],
            prerequisites: ['QUI-2.1.2'],
            related_subtopics: ['QUI-2.2.2', 'QUI-2.2.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.2.2',
            topic_id: 'QUI-T2.2',
            block_id: 'QUI-B2',
            subject: 'QUIMICA',
            code: '2.2.2',
            title: 'Factors que modifiquen la velocitat de reacció',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B2-CIN-FACTORES'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.2.2, pp. 6–7',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Justificar l’efecte de la temperatura, la concentració, la superfície de contacte i els catalitzadors sobre la velocitat.',
              'Distingir clarament entre acció cinètica (un catalitzador rebaixa E_a) i termodinàmica (ΔH i ΔG no canvien).',
            ],
            key_concepts: ['Temperatura', 'Concentració', 'Catalitzador (rebaixa E_a, no altera ΔH ni K_eq)'],
            theory_summary:
              'Augmentar la concentració incrementa la freqüència de col·lisions; augmentar la temperatura fa que més molècules superin E_a; i un catalitzador obre un camí alternatiu amb menor energia d’activació sense modificar ΔH ni la posició d’equilibri.',
            theory_sections: [
              {
                title: '1. Concentració, pressió (gasos) i superfície de contacte',
                body: '• Concentració (i pressió en gasos): en augmentar la concentració dels reactius (o la pressió parcial d’un gas), hi ha més partícules per unitat de volum; per tant, augmenta la freqüència de col·lisions per segon i creix la velocitat de reacció.\n• Superfície de contacte (reaccions heterogènies amb sòlids): polvoritzar o dividir un sòlid augmenta l’àrea exposada al fluid, incrementant el nombre de col·lisions a la interfície i accelerant la reacció.',
              },
              {
                title: '2. Efecte de la temperatura (sense usar Arrhenius)',
                body: 'Quan augmenta la temperatura, augmenta l’energia cinètica mitjana de les molècules. Això té un doble efecte: augmenta lleugerament la freqüència de xocs i, sobretot, augmenta dràsticament la fracció de molècules que posseeixen energia igual o superior a E_a. Com a resultat, el nombre de xocs eficaces creix molt i la velocitat augmenta de forma notable (la constant cinètica k augmenta amb T).',
              },
              {
                title: '3. Catalitzadors: acció cinètica vs. termodinàmica',
                body: 'Un catalitzador és una substància que augmenta la velocitat d’una reacció química sense consumir-se en el procés global.\n• Mecanisme: proporciona un camí alternatiu de reacció amb una energia d’activació més baixa (E_a,cat < E_a), de manera que moltes més molècules tenen energia suficient per reaccionar.\n• Precisió fonamental: un catalitzador accelera igualment la reacció directa i la inversa (redueix tant E_a(dir) com E_a(inv) en la mateixa quantitat). NO modifica ΔH, NO modifica ΔG i NO desplaça l’equilibri químic ni canvia Kc (només fa que l’equilibri s’assoleixi abans!).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.2.2-FACT',
                title: 'Efecte dels factors sobre la teoria de col·lisions',
                kind: 'table',
                description: 'Com justificar cada factor a les PAU.',
                didactic_purpose: 'Relacionar cada variable experimental amb la freqüència de xocs o la fracció de xocs eficaces.',
                alt_text: 'Taula dels quatre factors cinètics (concentració, superfície, temperatura, catalitzador) i el seu mecanisme.',
                table_headers: ['Factor que augmenta', 'Efecte principal en col·lisions', 'Modifica k?', 'Modifica ΔH o K_eq?'],
                table_rows: [
                  ['Concentració / Pressió', 'Més partícules per volum → més freqüència de xocs', 'No', 'No (ΔH i K_eq invariants)'],
                  ['Superfície de contacte', 'Més àtoms exposats a la interfície → més xocs', 'No', 'No'],
                  ['Temperatura', 'Més energia cinètica → molta més fracció de xocs amb E ≥ E_a', 'Sí (k augmenta)', 'No modifica ΔH (sí K_eq)'],
                  ['Catalitzador positiu', 'Nou camí amb E_a menor → molta més fracció amb E ≥ E_a,cat', 'Sí (k augmenta)', 'NO modifica ni ΔH ni K_eq'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.2.2, pp. 6–7',
              },
              {
                resource_id: 'VIS-QUI-2.2.2-CAT',
                title: 'Catalitzador: què canvia i què NO canvia',
                kind: 'schema',
                description: 'Separació estricta entre cinètica i termodinàmica.',
                didactic_purpose: 'Separació estricta entre cinètica i termodinàmica.',
                alt_text: 'Esquema visual: Catalitzador: què canvia i què NO canvia.',
                summary_points: [
                  'CANVIA: E_a(directa) ↓, E_a(inversa) ↓, constant cinètica k ↑, velocitat directa i inversa ↑, temps fins a l’equilibri ↓.',
                  'NO CANVIA: entalpia dels reactius/productes, ΔH, ΔS, ΔG, rendiment en l’equilibri ni constant d’equilibri K.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.2.2, pp. 6–7',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.2.2-01',
                title: 'Catalitzador en un procés industrial en equilibri (2.2.2 · #1)',
                statement:
                  'En la síntesi de l’amoníac (N₂ + 3 H₂ ⇌ 2 NH₃) s’utilitza un catalitzador sòlid de ferro.\na) Com actua el catalitzador sobre l’energia d’activació i la velocitat de reacció?\nb) Augmentarà el catalitzador la quantitat màxima d’amoníac obtinguda quan s’assoleix l’equilibri? Justifica-ho.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Distingir acció cinètica i termodinàmica d’un catalitzador.',
                rule_id: 'QUI-B2-CIN-FACTORES',
                correct_answer:
                  'a) Obre un camí alternatiu amb menor energia d’activació E_a, augmentant la velocitat. b) No, perquè rebaixa igualment E_a directa i inversa, accelerant totes dues velocitats per igual sense modificar ΔG ni la constant d’equilibri K (només s’hi arriba més ràpid).',
                step_by_step_solution: [
                  '1. El catalitzador redueix E_a tant de la reacció directa com de la inversa.',
                  '2. Com que ΔH i K_eq depenen només de reactius i productes, la composició d’equilibri no canvia.',
                ],
                rubric: ['Mecanisme de menor E_a (0,5 p).', 'Explica que no altera K_eq ni el rendiment d’equilibri (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.2.2-02',
                title: 'Efecte de la temperatura i superfície en HCl + CaCO₃ (2.2.2 · #2)',
                statement:
                  'Fem reaccionar 2 g de CaCO₃ amb HCl 1 M en tres assajos: (1) tros compacte a 20 °C; (2) pols fina a 20 °C; (3) pols fina a 50 °C. Ordena els tres assajos de menor a major velocitat inicial i justifica-ho amb la teoria de col·lisions.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Justificar l’efecte de la superfície de contacte i la temperatura.',
                rule_id: 'QUI-B2-CIN-FACTORES',
                correct_answer:
                  'Velocitat: (1) < (2) < (3). De (1) a (2) augmenta la superfície de contacte i hi ha més col·lisions a la interfície; de (2) a (3) augmenta T, les molècules tenen més energia cinètica i moltes més superen E_a.',
                step_by_step_solution: [
                  '1. (1) vs. (2): mateixa T, però en pols hi ha molta més àrea exposada → més freqüència de xocs.',
                  '2. (2) vs. (3): mateixa àrea, però a 50 °C la fracció de xocs amb E ≥ E_a és molt superior.',
                ],
                rubric: ['Ordre (1) < (2) < (3) (0,3 p).', 'Justificació de superfície i temperatura per col·lisions (0,7 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.2.2-03',
                title: 'Per què baixem el volum d’un reactor gasós? (2.2.2 · #3)',
                statement:
                  'Una reacció entre dos gasos A(g) + B(g) → C(g) té lloc en un recipient amb pistó mòbil. Què passa amb la velocitat de reacció si reduïm el volum a la meitat mantenint la temperatura constant?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Justificar l’efecte de la concentració/pressió sobre la velocitat.',
                rule_id: 'QUI-B2-CIN-FACTORES',
                correct_answer:
                  'En reduir el volum a la meitat es dupliquen les concentracions (i pressions parcials) de A i B; augmenta molt la freqüència de col·lisions per unitat de volum i temps, i la velocitat de reacció augmenta.',
                step_by_step_solution: [
                  '1. [A] = n/V: si V es redueix a la meitat, [A] i [B] es dupliquen.',
                  '2. Més molècules per litre → més xocs per segon → velocitat més gran.',
                ],
                rubric: ['Duplicació de concentracions (0,5 p).', 'Major freqüència de col·lisions (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.2.2-04',
                title: 'Conservació d’aliments al frigorífic (2.2.2 · #4)',
                statement:
                  'Explica des del punt de vista cinètic (sense usar l’equació d’Arrhenius) per què refrigerar els aliments a 4 °C en retarda el deteriorament respecte a deixar-los a 25 °C.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar l’efecte de la temperatura a situacions quotidianes.',
                rule_id: 'QUI-B2-CIN-FACTORES',
                correct_answer:
                  'En baixar la temperatura disminueix l’energia cinètica mitjana de les molècules, reduint la fracció de col·lisions que superen l’energia d’activació E_a i frenant així les reaccions químiques i enzimàtiques de degradació.',
                step_by_step_solution: [
                  '1. Menor T → menor energia cinètica mitjana.',
                  '2. Molt menys xocs eficaces (amb E ≥ E_a) → velocitat de reacció molt més lenta.',
                ],
                rubric: ['Reducció d’energia cinètica (0,4 p).', 'Menor fracció de xocs amb E ≥ E_a (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-222-01',
              'CARD-QUI-222-02',
              'CARD-QUI-222-03',
              'CARD-QUI-222-04',
              'CARD-QUI-222-05',
            ],
            prerequisites: ['QUI-2.2.1'],
            related_subtopics: ['QUI-2.2.3', 'QUI-2.3.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.2.3',
            topic_id: 'QUI-T2.2',
            block_id: 'QUI-B2',
            subject: 'QUIMICA',
            code: '2.2.3',
            title: 'Llei diferencial de velocitat, ordres de reacció i diagrames d’energia',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B2-CIN-ORDENES'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.2.3, p. 7 i Precisions p. 11',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Determinar els ordres parcials (0, 1 o 2), l’ordre total i la constant cinètica k (amb unitats) a partir de dades experimentals de velocitat inicial.',
              'Identificar reactius, productes i estat de transició en diagrames d’energia d’una única etapa.',
            ],
            key_concepts: [
              'v = k·[A]^α·[B]^β',
              'Ordres de reacció 0, 1 i 2',
              'Diagrames d’energia d’una etapa',
              'Exclusions: equació d’Arrhenius i justificacions per estat de transició',
            ],
            theory_summary:
              'L’equació de velocitat s’obté experimentalment comparant velocitats inicials en variar la concentració d’un reactiu mantenint els altres constants. A les PAU 2027 s’exclou l’equació d’Arrhenius, i els diagrames d’energia només s’estudien per a reaccions d’una única etapa.',
            theory_sections: [
              {
                title: '1. Llei diferencial de velocitat i ordres de reacció (0, 1 i 2)',
                body: 'Per a una reacció a A + b B → productes, la llei diferencial de velocitat té la forma:\n  v = k · [A]^α · [B]^β\non k és la constant cinètica (només depèn de la temperatura i dels catalitzadors) i α, β són els ordres parcials respecte a A i B. L’ordre total de la reacció és n = α + β.\n\n⚠️ Els exponents α i β NO es dedueixen dels coeficients estequiomètrics a i b (tret de reaccions elementals d’una sola etapa); s’han de determinar EXPERIMENTALMENT pel mètode de les velocitats inicials:\n• Si dupliquem [A] (×2) mantenint [B] constant i:\n  – v no canvia (×1 = 2⁰) → ordre α = 0 (v independent de [A]).\n  – v es duplica (×2 = 2¹) → ordre α = 1.\n  – v es quadruplica (×4 = 2²) → ordre α = 2.',
              },
              {
                title: '2. Unitats de la constant cinètica k segons l’ordre total',
                body: 'A diferència de Kc/Kp, la constant cinètica k SÍ té unitats i depenen de l’ordre total n = α + β (com que v es mesura en mol·L⁻¹·s⁻¹):\n• Ordre total 0: k té unitats de mol·L⁻¹·s⁻¹ (M·s⁻¹).\n• Ordre total 1: k té unitats de s⁻¹.\n• Ordre total 2: k té unitats de L·mol⁻¹·s⁻¹ (M⁻¹·s⁻¹).\n• Ordre total 3: k té unitats de L²·mol⁻²·s⁻¹ (M⁻²·s⁻¹).',
              },
              {
                title: '3. Diagrames d’energia d’una única etapa i exclusions PAU 2027',
                body: 'En un diagrama d’energia potencial vs. coordenada de reacció per a una reacció d’una única etapa:\n• El màxim de la corba correspon a l’estat de transició (complex activat).\n• L’alçada des dels reactius fins al màxim és E_a(directa); des dels productes fins al màxim és E_a(inversa).\n• La diferència entre productes i reactius és ΔH = E_a(dir) − E_a(inv).\n• Un catalitzador rebaixa l’alçada del màxim sense moure els nivells inicial i final.\n\nExclusions oficials PAU 2027 (SRC-QUI-01, p. 7 i p. 11): NO entra l’equació d’Arrhenius, NO entren diagrames de múltiples etapes, ni justificacions basades en el model de l’estat de transició.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.2.3-ORD',
                title: 'Determinació d’ordres parcials i unitats de k',
                kind: 'table',
                description: 'Resum per al mètode de velocitats inicials (ordres 0, 1 i 2).',
                didactic_purpose: 'Identificar l’ordre parcial i assignar correctament les unitats de k.',
                alt_text: 'Taula dels ordres 0, 1 i 2 amb l’efecte de duplicar la concentració i les unitats de la constant cinètica k.',
                table_headers: ['Ordre', 'Efecte de duplicar [A] (×2)', 'Unitats de k (si és ordre total)'],
                table_rows: [
                  ['0', 'v es manté igual (×1)', 'mol·L⁻¹·s⁻¹'],
                  ['1', 'v es duplica (×2)', 's⁻¹'],
                  ['2', 'v es quadruplica (×4)', 'L·mol⁻¹·s⁻¹'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.2.3, p. 7',
              },
              {
                resource_id: 'VIS-QUI-2.2.3-DIAG',
                title: 'Parts d’un diagrama d’energia d’una única etapa',
                kind: 'schema',
                description: 'Elements que cal saber identificar en el gràfic.',
                didactic_purpose: 'Elements que cal saber identificar en el gràfic.',
                alt_text: 'Esquema visual: Parts d’un diagrama d’energia d’una única etapa.',
                summary_points: [
                  'Eix X: coordenada o avanç de reacció. Eix Y: energia potencial (kJ·mol⁻¹).',
                  'Estat de transició: punt màxim de la corba única.',
                  'E_a(dir) = E(màxim) − E(reactius); ΔH = E(productes) − E(reactius).',
                  'Corba amb catalitzador: mateix inici i mateix final, màxim més baix.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.2.3, p. 7 i p. 11',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.2.3-01',
                title: 'Mètode de velocitats inicials i càlcul de k (2.2.3 · #1)',
                statement:
                  'Per a la reacció 2 NO(g) + Cl₂(g) → 2 NOCl(g) a 25 °C s’obtenen aquestes dades:\n• Exp 1: [NO] = 0,10 M; [Cl₂] = 0,10 M → v₀ = 1,8×10⁻⁴ mol·L⁻¹·s⁻¹\n• Exp 2: [NO] = 0,10 M; [Cl₂] = 0,20 M → v₀ = 3,6×10⁻⁴ mol·L⁻¹·s⁻¹\n• Exp 3: [NO] = 0,20 M; [Cl₂] = 0,20 M → v₀ = 1,44×10⁻³ mol·L⁻¹·s⁻¹\na) Determina els ordres parcials, l’equació de velocitat i l’ordre total.\nb) Calcula la constant cinètica k amb les seves unitats.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Determinar ordres parcials, ordre total i constant cinètica k amb unitats.',
                rule_id: 'QUI-B2-CIN-ORDENES',
                correct_answer:
                  'a) Ordre respecte a Cl₂ = 1; ordre respecte a NO = 2; v = k·[NO]²·[Cl₂]; ordre total = 3. b) k = 0,18 L²·mol⁻²·s⁻¹.',
                step_by_step_solution: [
                  '1. Exp 2 / Exp 1 ([NO] constant, [Cl₂] ×2): v₂/v₁ = 3,6×10⁻⁴ / 1,8×10⁻⁴ = 2 = 2^β → β = 1.',
                  '2. Exp 3 / Exp 2 ([Cl₂] constant, [NO] ×2): v₃/v₂ = 1,44×10⁻³ / 3,6×10⁻⁴ = 4 = 2^α → α = 2.',
                  '3. Ordre total = 2 + 1 = 3. k = v₁ / ([NO]²[Cl₂]) = 1,8×10⁻⁴ / (0,10² × 0,10) = 0,18 L²·mol⁻²·s⁻¹.',
                ],
                rubric: ['Ordres parcials α=2, β=1 i ordre total 3 (0,5 p).', 'Valor de k = 0,18 i unitats L²·mol⁻²·s⁻¹ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.2.3-02',
                title: 'Reacció d’ordre zero respecte a un reactiu (2.2.3 · #2)',
                statement:
                  'En una reacció A + B → C s’observa que en triplicar [A] mantenint [B] constant, la velocitat inicial no varia; i en duplicar [B] mantenint [A] constant, la velocitat es quadruplica.\na) Escriu l’equació de velocitat.\nb) Quines unitats tindrà la constant k?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar ordres 0, 1 i 2 i unitats de k.',
                rule_id: 'QUI-B2-CIN-ORDENES',
                correct_answer: 'a) v = k·[B]² (ordre 0 en A, ordre 2 en B). b) L·mol⁻¹·s⁻¹.',
                step_by_step_solution: [
                  '1. [A] ×3 → v ×1 = 3⁰ → α = 0.',
                  '2. [B] ×2 → v ×4 = 2² → β = 2.',
                  '3. Ordre total = 2 → k = v / [B]² → (mol·L⁻¹·s⁻¹) / (mol²·L⁻²) = L·mol⁻¹·s⁻¹.',
                ],
                rubric: ['Equació v = k·[B]² (0,6 p).', 'Unitats L·mol⁻¹·s⁻¹ (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.2.3-03',
                title: 'Lectura d’un diagrama d’energia d’una etapa (2.2.3 · #3)',
                statement:
                  'En un diagrama d’energia d’una reacció d’una única etapa A → B, els reactius es troben a 40 kJ·mol⁻¹, el màxim (estat de transició) a 115 kJ·mol⁻¹ i els productes a 15 kJ·mol⁻¹. Calcula E_a(directa), ΔH i E_a(inversa), i indica on quedaria el màxim amb un catalitzador positiu.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar reactius, productes, estat de transició, E_a i ΔH en diagrames d’una etapa.',
                rule_id: 'QUI-B2-CIN-ORDENES',
                correct_answer:
                  'E_a(directa) = 75 kJ·mol⁻¹; ΔH = −25 kJ·mol⁻¹ (exotèrmica); E_a(inversa) = 100 kJ·mol⁻¹. Amb catalitzador, el màxim quedaria per sota de 115 kJ·mol⁻¹ mantenint els nivells de 40 i 15.',
                step_by_step_solution: [
                  '1. E_a(dir) = 115 − 40 = 75 kJ·mol⁻¹.',
                  '2. ΔH = 15 − 40 = −25 kJ·mol⁻¹.',
                  '3. E_a(inv) = 115 − 15 = 100 kJ·mol⁻¹.',
                ],
                rubric: ['E_a(dir), ΔH i E_a(inv) correctes (0,75 p).', 'Efecte del catalitzador al diagrama (0,25 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.2.3-04',
                title: 'Per què no s’ha de deduir l’ordre de l’estequiometria (2.2.3 · #4)',
                statement:
                  'Per a la reacció 2 N₂O₅(g) → 4 NO₂(g) + O₂(g), s’ha comprovat experimentalment que l’equació de velocitat és v = k·[N₂O₅].\na) Per què l’exponent és 1 i no 2 com el coeficient estequiomètric?\nb) Com variarà la velocitat si reduïm [N₂O₅] a un terç?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Diferenciar coeficients estequiomètrics d’ordres de reacció.',
                rule_id: 'QUI-B2-CIN-ORDENES',
                correct_answer:
                  'a) Perquè l’ordre de reacció s’obté experimentalment i no coincideix amb l’estequiometria global quan la reacció té lloc en diverses etapes (mecanisme). b) Com que és d’ordre 1, la velocitat també es reduirà a un terç.',
                step_by_step_solution: [
                  '1. Només en processos elementals d’una etapa coincideixen ordre i estequiometria.',
                  '2. v’ = k·([N₂O₅]/3)¹ = v/3.',
                ],
                rubric: ['Justificació experimental vs. estequiomètrica (0,5 p).', 'Reducció a un terç (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-223-01',
              'CARD-QUI-223-02',
              'CARD-QUI-223-03',
              'CARD-QUI-223-04',
              'CARD-QUI-223-05',
            ],
            prerequisites: ['QUI-2.2.1', 'QUI-2.2.2'],
            related_subtopics: ['QUI-2.3.1'],
            content_status: 'complete',
          },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // APARTAT 2. REACCIONS QUÍMIQUES — BLOC 3 (2.3 Equilibri, 2.4 Àcid-base, 2.5 Redox)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    block_id: 'QUI-B3',
    subject: 'QUIMICA',
    order: 3,
    code: 'Apartat 2 (II)',
    title: 'Reaccions químiques: Equilibri, Àcid-base i Redox',
    description:
      'Apartat oficial 2 (subapartats 2.3 a 2.5): equilibri químic (Kc, Kp, Le Châtelier, Kps), reaccions àcid-base (pH, hidròlisi, volumetries) i reaccions redox (potencials, piles, electròlisi i Faraday).',
    verification_status: 'CONFIRMED_2027',
    section_kind: 'official_part',
    topics: [
      {
        topic_id: 'QUI-T2.3',
        block_id: 'QUI-B3',
        subject: 'QUIMICA',
        code: '2.3',
        title: 'Equilibri químic i solubilitat',
        description:
          'Equilibri dinàmic, Kc, Kp, principi de Le Châtelier, quocient de reacció i producte de solubilitat Kps. (Exclòs diagrama de fases de substància pura.)',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-2.3.1',
            topic_id: 'QUI-T2.3',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.3.1',
            title: 'Equilibri químic dinàmic i llei d’acció de masses (Kc)',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-EQ-KC'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.3.1, p. 7',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Interpretar l’equilibri com un procés dinàmic on v_directa = v_inversa.',
              'Escriure i calcular la constant d’equilibri Kc (sense unitats, segons precisió oficial p. 12).',
            ],
            key_concepts: ['Equilibri dinàmic', 'Llei d’acció de masses', 'Kc (sense unitats)'],
            theory_summary:
              'En un sistema tancat a temperatura constant, les reaccions directa i inversa continuen ocorrent a la mateixa velocitat, mantenint constants les concentracions macroscòpiques.',
            theory_sections: [
              {
                title: '1. Naturalesa dinàmica de l’equilibri químic',
                body: 'Moltes reaccions químiques són reversibles: a mesura que es formen productes, aquests també reaccionen entre si regenerant els reactius. S’arriba a l’equilibri químic quan la velocitat de la reacció directa iguala exactament la velocitat de la reacció inversa (v_dir = v_inv).\n\nÉs un equilibri dinàmic: a escala microscòpica totes dues reaccions continuen tenint lloc, però a escala macroscòpica les concentracions de totes les espècies romanen constants amb el temps (atenció: constants no vol dir iguals!).',
              },
              {
                title: '2. Llei d’acció de masses i constant d’equilibri Kc',
                body: 'Per a una reacció reversible homogènia en fase gasosa o en dissolució: a A + b B ⇌ c C + d D, a una temperatura donada la relació de concentracions en l’equilibri és constant:\n  Kc = ([C]^c · [D]^d) / ([A]^a · [B]^b)\non les concentracions estan expressades en mol·L⁻¹ (M) però Kc s’expressa SENSE UNITATS (criteri oficial PAU 2027, SRC-QUI-01 p. 12).\n\n• Si Kc >> 1 (p. ex. > 10³): l’equilibri està molt desplaçat cap als productes.\n• Si Kc << 1 (p. ex. < 10⁻³): l’equilibri està molt desplaçat cap als reactius.\n• Kc només depèn de la temperatura (T) i de com estigui ajustada l’equació (si invertim l’equació, K’ = 1/Kc; si multipliquem per 2, K’ = Kc²).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.3.1-TAULA',
                title: 'Plantilla ICE (Inicial – Canvi – Equilibri) per a càlculs de Kc',
                kind: 'table',
                description: 'Mètode ordenat per trobar concentracions en l’equilibri.',
                didactic_purpose: 'Evitar errors estequiomètrics en passar de mols inicials a concentracions d’equilibri.',
                alt_text: 'Taula ICE per a una reacció general aA + bB <-> cC amb files Inicial, Canvi i Equilibri.',
                table_headers: ['Etapa (en mols o mol·L⁻¹)', 'Reactiu A (coef. a)', 'Reactiu B (coef. b)', 'Producte C (coef. c)'],
                table_rows: [
                  ['Inicial', 'n₀(A)', 'n₀(B)', '0 (o n₀(C))'],
                  ['Canvi (reacciona / es forma)', '− a·x', '− b·x', '+ c·x'],
                  ['Equilibri (mols)', 'n₀(A) − a·x', 'n₀(B) − b·x', 'c·x'],
                  ['Equilibri (concentració M)', '(n₀(A) − a·x) / V', '(n₀(B) − b·x) / V', 'c·x / V'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.3.1, p. 7 i p. 12',
              },
              {
                resource_id: 'VIS-QUI-2.3.1-DIN',
                title: 'Propietats clau de Kc',
                kind: 'schema',
                description: 'Regles ràpides de manipulació i interpretació de Kc.',
                didactic_purpose: 'Regles ràpides de manipulació i interpretació de Kc.',
                alt_text: 'Esquema visual: Propietats clau de Kc.',
                summary_points: [
                  'Kc s’escriu SENSE unitats a les PAU 2027 (tot i que les concentracions es posen en mol·L⁻¹).',
                  'Només canvia el valor numèric de Kc quan canvia la temperatura T.',
                  'Si invertim la reacció: Kc(inversa) = 1 / Kc(directa).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.3.1, p. 7 i p. 12',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.3.1-01',
                title: 'Càlcul de Kc mitjançant taula ICE (2.3.1 · #1)',
                statement:
                  'En un recipient tancat de 2,0 L s’introdueixen 0,40 mols de HI(g) i s’escalfen a 450 °C fins assolir l’equilibri: 2 HI(g) ⇌ H₂(g) + I₂(g). En l’equilibri hi ha 0,040 mols d’I₂(g). Calcula el valor de Kc a 450 °C.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Calcular Kc a partir de dades experimentals d’equilibri.',
                rule_id: 'QUI-B3-EQ-KC',
                correct_answer: 'Kc = 0,0156 (sense unitats).',
                step_by_step_solution: [
                  '1. Taula ICE en mols: inicial HI = 0,40, H₂ = 0, I₂ = 0. Canvi: HI = −2x, H₂ = +x, I₂ = +x.',
                  '2. Com que en equilibri n(I₂) = x = 0,040 mols: n(H₂) = 0,040 mols i n(HI) = 0,40 − 2(0,040) = 0,32 mols.',
                  '3. Concentracions en V = 2,0 L: [HI] = 0,16 M; [H₂] = 0,020 M; [I₂] = 0,020 M.',
                  '4. Kc = ([H₂][I₂]) / [HI]² = (0,020 × 0,020) / (0,16)² = 0,00040 / 0,0256 = 0,0156.',
                ],
                rubric: ['Taula ICE correcta (0,4 p).', 'Divisió pel volum V=2,0 L (0,2 p).', 'Kc = 0,0156 sense unitats (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.3.1-02',
                title: 'Concentracions en l’equilibri a partir de Kc (2.3.1 · #2)',
                statement:
                  'Per a l’equilibri H₂(g) + I₂(g) ⇌ 2 HI(g) a una certa temperatura, Kc = 50,0. Si en un matràs d’1,0 L posem inicialment 0,50 mols d’H₂ i 0,50 mols d’I₂, quines seran les concentracions de totes les espècies en assolir l’equilibri?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Calcular concentracions en l’equilibri a partir de Kc.',
                rule_id: 'QUI-B3-EQ-KC',
                correct_answer: '[H₂] = [I₂] = 0,11 M; [HI] = 0,78 M.',
                step_by_step_solution: [
                  '1. En V = 1,0 L: [H₂] = 0,50 − x; [I₂] = 0,50 − x; [HI] = 2x.',
                  '2. Kc = (2x)² / (0,50 − x)² = 50,0. Fem l’arrel quadrada a tots dos membres: 2x / (0,50 − x) = √50,0 = 7,071.',
                  '3. 2x = 3,536 − 7,071x → 9,071x = 3,536 → x = 0,390 M.',
                  '4. [H₂] = [I₂] = 0,50 − 0,39 = 0,11 M; [HI] = 2(0,39) = 0,78 M.',
                ],
                rubric: ['Plantejament d’equilibri correcte (0,4 p).', 'Resolució d’x = 0,390 M (0,3 p).', 'Concentracions finals correctes (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.3.1-03',
                title: 'Significat de l’equilibri dinàmic (2.3.1 · #3)',
                statement:
                  'Un alumne afirma: «Quan una reacció arriba a l’equilibri, les molècules deixen de reaccionar i la concentració dels reactius es torna igual a la dels productes». Indica els dos errors d’aquesta afirmació.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Interpretar l’equilibri com un procés dinàmic on v_directa = v_inversa.',
                rule_id: 'QUI-B3-EQ-KC',
                correct_answer:
                  '1) Les molècules NO deixen de reaccionar: l’equilibri és dinàmic i continuen produint-se la reacció directa i la inversa a la mateixa velocitat (v_dir = v_inv). 2) Les concentracions es mantenen constants, però no tenen per què ser iguals entre reactius i productes.',
                step_by_step_solution: [
                  '1. Error 1: confondre equilibri dinàmic amb aturada microscòpica.',
                  '2. Error 2: confondre concentracions constants amb concentracions iguals.',
                ],
                rubric: ['Correcció de dinàmic (v_dir = v_inv) (0,5 p).', 'Correcció de constant ≠ igual (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.3.1-04',
                title: 'Manipulació de constants d’equilibri (2.3.1 · #4)',
                statement:
                  'A 700 K, l’equilibri N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) té Kc = 0,10. Quin valor tindrà Kc’ per a l’equilibri NH₃(g) ⇌ ½ N₂(g) + 3/2 H₂(g) a la mateixa temperatura?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar el valor de Kc amb l’ajust i el sentit de l’equació.',
                rule_id: 'QUI-B3-EQ-KC',
                correct_answer: 'Kc’ = 1 / √0,10 = 3,16.',
                step_by_step_solution: [
                  '1. Invertim l’equació: K_inv = 1 / Kc = 1 / 0,10 = 10.',
                  '2. Dividim tots els coeficients per 2 (elevem a 1/2): Kc’ = √10 = 3,16.',
                ],
                rubric: ['Inversió 1/Kc (0,5 p).', 'Arrel quadrada i resultat 3,16 (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-231-01',
              'CARD-QUI-231-02',
              'CARD-QUI-231-03',
              'CARD-QUI-231-04',
              'CARD-QUI-231-05',
            ],
            prerequisites: ['QUI-2.2.3'],
            related_subtopics: ['QUI-2.3.2', 'QUI-2.3.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.3.2',
            topic_id: 'QUI-T2.3',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.3.2',
            title: 'Equilibris heterogenis, relació Kc–Kp, grau de dissociació i Kps',
            verification_status: 'CONFIRMED_2027',
            scope_condition: 'partial',
            rule_ids: ['QUI-B3-EQ-KC', 'QUI-B3-SOL-RELACION', 'QUI-B3-SOL-CALC'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.3.2, p. 7 i Precisions p. 12',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Aplicar Kp = Kc·(R·T)^Δn utilitzant pressions parcials en atm o bar (no en Pa), i expressant Kc i Kp sense unitats.',
              'Relacionar la solubilitat d’un compost iònic poc soluble amb Kps.',
            ],
            key_concepts: [
              'Kp = Kc·(R·T)^Δn (atm o bar; prohibit Pa)',
              'Grau de dissociació (α)',
              'Producte de solubilitat (Kps)',
              'Exclusions: càlcul de pressions parcials des de Kp, comparació Qps vs. Kps, diagrames de fases',
            ],
            theory_summary:
              'En equilibris heterogenis, els sòlids i líquids purs no s’inclouen a l’expressió de Kc, Kp ni Kps. Per a les PAU 2027, Kp i Kc s’expressen sense unitats, però el càlcul de Kp requereix treballar en atm o bar (no en pascals). Es manté pendent de confirmació el càlcul numèric concret de la solubilitat molar s a partir de Kps.',
            theory_sections: [
              {
                title: '1. Equilibris heterogenis i relació Kc–Kp',
                body: 'En un equilibri heterogeni hi participen espècies en fases diferents (sòlids, líquids, gasos). Les concentracions dels sòlids purs i líquids purs són constants i NO apareixen a les expressions de Kc ni Kp. Exemple: CaCO₃(s) ⇌ CaO(s) + CO₂(g) → Kc = [CO₂] i Kp = P(CO₂).\n\nPer a gasos, la constant en funció de les pressions parcials (Kp, expressada SENSE UNITATS) es relaciona amb Kc mitjançant:\n  Kp = Kc · (R · T)^Δn_gas\non:\n• Δn_gas = (mols de gasos productes) − (mols de gasos reactius).\n• Les pressions parcials s’han d’expressar en atm (amb R = 0,082 atm·L·mol⁻¹·K⁻¹) o en bar (amb R = 0,0831 bar·L·mol⁻¹·K⁻¹), mai en pascals (Pa) (SRC-QUI-01, p. 12).',
              },
              {
                title: '2. Grau de dissociació (α)',
                body: 'El grau de dissociació α és la fracció de mols inicials que han reaccionat en assolir l’equilibri:\n  α = (mols dissociats, x) / (mols inicials, n₀)   [0 ≤ α ≤ 1, o en % multiplicant per 100]\nSi partim de n₀ mols d’un reactiu, en l’equilibri en quedaran n₀·(1 − α) i es formaran productes proporcionals a n₀·α.',
              },
              {
                title: '3. Equilibri de solubilitat i producte de solubilitat (Kps)',
                body: 'Per a un compost iònic poc soluble A_a B_b(s) ⇌ a Aⁿ⁺(aq) + b Bᵐ⁻(aq) en dissolució saturada:\n  Kps = [Aⁿ⁺]^a · [Bᵐ⁻]^b   (el sòlid no s’hi inclou).\nAnomenant s la solubilitat molar (mol·L⁻¹ de sal que es dissol):\n• Sal tipus AB (AgCl): Kps = s · s = s².\n• Sal tipus AB₂ o A₂B (PbCl₂, Ag₂CrO₄): Kps = s · (2s)² = 4s³.\n\nExclusions i precisions PAU 2027 (SRC-QUI-01, p. 7 i p. 12): NO són avaluables els diagrames de fases de substàncies pures, el càlcul de pressions parcials a partir de Kp ni la predicció de formació de precipitats comparant Qps amb Kps.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.3.2-KPS',
                title: 'Relació entre solubilitat molar (s) i Kps',
                kind: 'table',
                description: 'Expressions estàndard per a sals poc solubles.',
                didactic_purpose: 'Escriure correctament els exponents i coeficients en equilibris de solubilitat.',
                alt_text: 'Taula amb les expressions de Kps en funció de la solubilitat molar s per a sals AB, AB2 i AB3.',
                table_headers: ['Tipus de sal', 'Equilibri de dissociació', 'Expressió Kps', 'Kps en funció de s'],
                table_rows: [
                  ['AB (AgCl)', 'AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)', '[Ag⁺][Cl⁻]', 's²'],
                  ['AB₂ (CaF₂)', 'CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)', '[Ca²⁺][F⁻]²', 's · (2s)² = 4s³'],
                  ['A₂B (Ag₂S)', 'Ag₂S(s) ⇌ 2 Ag⁺(aq) + S²⁻(aq)', '[Ag⁺]²[S²⁻]', '(2s)² · s = 4s³'],
                  ['AB₃ (Fe(OH)₃)', 'Fe(OH)₃(s) ⇌ Fe³⁺(aq) + 3 OH⁻(aq)', '[Fe³⁺][OH⁻]³', 's · (3s)³ = 27s⁴'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.3.2, p. 7',
              },
              {
                resource_id: 'VIS-QUI-2.3.2-KP',
                title: 'Regles d’or per a Kp i Kc a PAU 2027',
                kind: 'schema',
                description: 'Unitats i exclusions oficials.',
                didactic_purpose: 'Unitats i exclusions oficials.',
                alt_text: 'Esquema visual: Regles d’or per a Kp i Kc a PAU 2027.',
                summary_points: [
                  'Kc i Kp s’escriuen SENSE unitats.',
                  'Pressions parcials en atm (R = 0,082) o bar (R = 0,0831); PROHIBIT usar Pa.',
                  'Sòlids i líquids purs NO entren a Kc, Kp ni Kps.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.3.2, p. 12',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.3.2-01',
                title: 'Grau de dissociació i càlcul de Kc i Kp (2.3.2 · #1)',
                statement:
                  'En un recipient de 5,0 L s’introdueixen 0,50 mols de PCl₅(g) a 523 K. Un cop assolit l’equilibri PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), el grau de dissociació és α = 0,40. Calcula Kc i Kp a 523 K (treballant en atm, R = 0,082 atm·L·mol⁻¹·K⁻¹).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Aplicar el grau de dissociació i Kp = Kc·(R·T)^Δn.',
                rule_id: 'QUI-B3-EQ-KC',
                correct_answer: 'Kc = 0,0267; Kp = 1,14 (ambdues sense unitats).',
                step_by_step_solution: [
                  '1. Mols dissociats: x = n₀·α = 0,50 × 0,40 = 0,20 mols.',
                  '2. En equilibri: n(PCl₅) = 0,50 − 0,20 = 0,30 mols; n(PCl₃) = 0,20 mols; n(Cl₂) = 0,20 mols.',
                  '3. Concentracions (V = 5,0 L): [PCl₅] = 0,060 M; [PCl₃] = 0,040 M; [Cl₂] = 0,040 M.',
                  '4. Kc = (0,040 × 0,040) / 0,060 = 0,0267.',
                  '5. Δn_gas = 2 − 1 = +1. Kp = Kc·(R·T)¹ = 0,0267 × (0,082 × 523) = 1,14.',
                ],
                rubric: ['Mols en equilibri amb α = 0,40 (0,35 p).', 'Kc = 0,0267 (0,35 p).', 'Kp = 1,14 amb Δn = 1 (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.3.2-02',
                title: 'Equilibri heterogeni tèrmic del carbonat de calci (2.3.2 · #2)',
                statement:
                  'Per a l’equilibri heterogeni CaCO₃(s) ⇌ CaO(s) + CO₂(g) a 1100 K, escriu les expressions de Kc i Kp. Si la pressió total en l’equilibri dins d’un reactor tancat és d’1,20 atm, quant val Kp i quant val Kc?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Escriure Kc i Kp d’equilibris heterogenis i relacionar-les.',
                rule_id: 'QUI-B3-EQ-KC',
                correct_answer: 'Kc = [CO₂]; Kp = P(CO₂) = 1,20; Kc = 1,20 / (0,082 × 1100) = 0,0133.',
                step_by_step_solution: [
                  '1. CaCO₃(s) i CaO(s) són sòlids purs → no apareixen a Kc ni Kp.',
                  '2. L’únic gas és CO₂, per tant P(CO₂) = P_total = 1,20 atm → Kp = 1,20.',
                  '3. Δn_gas = 1 − 0 = 1 → Kc = Kp / (R·T) = 1,20 / (0,082 × 1100) = 0,0133.',
                ],
                rubric: ['Expressions sense sòlids (0,4 p).', 'Kp = 1,20 i Kc = 0,0133 (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.3.2-03',
                title: 'Expressió de Kps en funció de la solubilitat (2.3.2 · #3)',
                statement:
                  'Escriu l’equilibri de solubilitat en aigua i l’expressió del producte de solubilitat Kps en funció de la solubilitat molar s per a:\na) Cromat d’argent, Ag₂CrO₄(s)\nb) Hidròxid de magnesi, Mg(OH)₂(s)',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar la solubilitat d’un compost iònic poc soluble amb Kps.',
                rule_id: 'QUI-B3-SOL-RELACION',
                correct_answer:
                  'a) Ag₂CrO₄(s) ⇌ 2 Ag⁺(aq) + CrO₄²⁻(aq); Kps = [Ag⁺]²[CrO₄²⁻] = (2s)²·s = 4s³. b) Mg(OH)₂(s) ⇌ Mg²⁺(aq) + 2 OH⁻(aq); Kps = [Mg²⁺][OH⁻]² = s·(2s)² = 4s³.',
                step_by_step_solution: [
                  '1. Per cada s mols/L de sal dissolta s’obtenen 2s de Ag⁺ i s de CrO₄²⁻ → Kps = (2s)²·s = 4s³.',
                  '2. Per cada s mols/L de Mg(OH)₂ s’obtenen s de Mg²⁺ i 2s d’OH⁻ → Kps = s·(2s)² = 4s³.',
                ],
                rubric: ['Equació i expressió d’Ag₂CrO₄ (0,5 p).', 'Equació i expressió de Mg(OH)₂ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.3.2-04',
                title: 'Equilibri amb Δn_gas = 0 i Kc = Kp (2.3.2 · #4)',
                statement:
                  'Per a l’equilibri N₂(g) + O₂(g) ⇌ 2 NO(g) a 2000 K, es compleix que Kc = Kp. Explica per què, i indica si el grau de dissociació d’una mescla depèn del volum en aquest cas.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar Kp = Kc·(R·T)^Δn.',
                rule_id: 'QUI-B3-EQ-KC',
                correct_answer:
                  'Com que Δn_gas = 2 − (1 + 1) = 0, (R·T)⁰ = 1 i per tant Kp = Kc. Tampoc no depèn del volum del recipient perquè els factors V s’anul·len al numerador i denominador de Kc.',
                step_by_step_solution: [
                  '1. Δn_gas = 0 → Kp = Kc·(RT)⁰ = Kc.',
                  '2. Kc = n(NO)² / [n(N₂)·n(O₂)] sense dependència de V.',
                ],
                rubric: ['Justifica Δn_gas = 0 → Kp = Kc (0,5 p).', 'Indica independència de V (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.3.2-05',
                title: 'Relació Kc–Kp en bar i solubilitat amb Kps (2.3.2 · #5)',
                statement:
                  'Per a l’equilibri 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) a 1000 K, Kc = 280. Calcula Kp utilitzant pressions parcials en bar (R = 0,0831 bar·L·mol⁻¹·K⁻¹), expressant totes dues constants sense unitats. D’altra banda, escriu l’expressió de Kps en funció de la solubilitat molar s per al fosfat de calci, Ca₃(PO₄)₂(s).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Aplicar Kp = Kc·(R·T)^Δn en bar i relacionar solubilitat amb Kps.',
                rule_id: 'QUI-B3-SOL-RELACION',
                correct_answer:
                  'Kp = 3,37 (sense unitats); Kps(Ca₃(PO₄)₂) = [Ca²⁺]³[PO₄³⁻]² = (3s)³·(2s)² = 108s⁵.',
                step_by_step_solution: [
                  '1. Δn_gas = 2 − (2 + 1) = −1. Kp = Kc · (R·T)⁻¹ = 280 / (0,0831 × 1000) = 280 / 83,1 = 3,37 (sense unitats).',
                  '2. Ca₃(PO₄)₂(s) ⇌ 3 Ca²⁺(aq) + 2 PO₄³⁻(aq) → [Ca²⁺] = 3s, [PO₄³⁻] = 2s → Kps = (3s)³·(2s)² = 27s³·4s² = 108s⁵.',
                ],
                rubric: ['Càlcul Kp = 3,37 amb R = 0,0831 en bar (0,5 p).', 'Expressió Kps = 108s⁵ (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-232-01',
              'CARD-QUI-232-02',
              'CARD-QUI-232-03',
              'CARD-QUI-232-04',
              'CARD-QUI-232-05',
            ],
            prerequisites: ['QUI-2.3.1', 'QUI-PRAC-1.2'],
            related_subtopics: ['QUI-2.3.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.3.3',
            topic_id: 'QUI-T2.3',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.3.3',
            title: 'Principi de Le Châtelier, quocient de reacció i solubilitat',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-EQ-KC', 'QUI-B3-SOL-LECHATELIER'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.3.3, p. 7 i Precisions p. 12',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Predir el sentit d’evolució comparant el quocient de reacció Q amb K.',
              'Justificar desplaçaments de l’equilibri davant canvis de concentració, pressió/volum i temperatura.',
              'Aplicar Le Châtelier a la solubilitat: efecte de l’ió comú, efecte salí i dissolució de precipitats.',
            ],
            key_concepts: ['Quocient de reacció (Q)', 'Principi de Le Châtelier', 'Efecte de l’ió comú'],
            theory_summary:
              'Quan un sistema en equilibri pateix una pertorbació externa, evoluciona en el sentit que tendeix a contrarestar-la. Només la temperatura modifica el valor numèric de Kc/Kp; els canvis de concentració o pressió només desplacen la composició d’equilibri.',
            theory_sections: [
              {
                title: '1. Quocient de reacció (Q) i sentit d’evolució',
                body: 'El quocient de reacció Q té exactament la mateixa expressió matemàtica que Kc, però avaluada amb les concentracions en un instant qualsevol (no necessàriament d’equilibri):\n• Si Q < Kc: hi ha excés de reactius → la reacció evoluciona cap als productes (sentit directe) fins que Q = Kc.\n• Si Q = Kc: el sistema ja està en equilibri.\n• Si Q > Kc: hi ha excés de productes → la reacció evoluciona cap als reactius (sentit invers) fins que Q = Kc.',
              },
              {
                title: '2. Principi de Le Châtelier: pertorbacions sobre l’equilibri',
                body: 'Si un sistema en equilibri experimenta una pertorbació externa, evoluciona en el sentit que tendeix a contrarestar-la:\n• Canvi de concentració: afegir un reactiu (o retirar un producte) desplaça cap als productes; afegir un producte desplaça cap als reactius. (Afegir o treure un sòlid pur no desplaça l’equilibri!). Kc NO canvia.\n• Canvi de pressió o volum (en gasos): augmentar la pressió (reduir el volum) desplaça l’equilibri cap al costat amb MENOR nombre de mols de gas; disminuir la pressió (augmentar V) desplaça cap al costat amb MAJOR nombre de mols de gas. Si Δn_gas = 0, no es desplaça. Kc NO canvia.\n• Canvi de temperatura: únic factor que modifica el valor de Kc/Kp! Augmentar T afavoreix el sentit endotèrmic (ΔH > 0); disminuir T afavoreix el sentit exotèrmic (ΔH < 0).\n• Catalitzador: NO desplaça l’equilibri.',
              },
              {
                title: '3. Aplicació a la solubilitat: ió comú, efecte salí i dissolució de precipitats',
                body: '• Efecte de l’ió comú: si a una dissolució saturada de AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq) hi afegim NaCl (que aporta Cl⁻), augmenta [Cl⁻] i, per Le Châtelier, l’equilibri es desplaça cap a l’esquerra (precipita més AgCl): la solubilitat d’una sal disminueix en presència d’un ió comú.\n• Efecte salí (ió no comú): afegir una sal inerta (sense ions comuns, p. ex. KNO₃) augmenta les interaccions electrostàtiques entre ions en dissolució (força iònica) i augmenta lleugerament la solubilitat de la sal poc soluble.\n• Dissolució de precipitats: si retirem un dels ions de l’equilibri (p. ex. afegint un àcid H⁺ a Mg(OH)₂(s) ⇌ Mg²⁺ + 2 OH⁻, els H⁺ neutralitzen els OH⁻ formant H₂O), l’equilibri es desplaça cap a la dreta i el precipitat es dissol.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.3.3-LECH',
                title: 'Resum del Principi de Le Châtelier',
                kind: 'table',
                description: 'Resposta de l’equilibri i de la constant K davant de cada pertorbació.',
                didactic_purpose: 'Evitar confondre desplaçament de l’equilibri amb canvi del valor de Kc.',
                alt_text: 'Taula amb les pertorbacions (concentració, pressió/volum, temperatura, catalitzador), el sentit de desplaçament i si varia Kc.',
                table_headers: ['Pertorbació', 'Sentit del desplaçament', 'Canvia el valor de Kc?'],
                table_rows: [
                  ['Augment de [reactiu]', 'Cap als productes (dreta)', 'NO'],
                  ['Augment de pressió (reducció de V)', 'Cap a on hi ha MENYS mols de gas', 'NO'],
                  ['Augment de temperatura (T ↑)', 'Cap al sentit ENDOTÈRMIC (ΔH > 0)', 'SÍ'],
                  ['Disminució de temperatura (T ↓)', 'Cap al sentit EXOTÈRMIC (ΔH < 0)', 'SÍ'],
                  ['Addició de catalitzador', 'Cap (només accelera la velocitat)', 'NO'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.3.3, p. 7 i p. 12',
              },
              {
                resource_id: 'VIS-QUI-2.3.3-Q',
                title: 'Comparació Q vs. K',
                kind: 'schema',
                description: 'Predicció del sentit d’evolució fora de l’equilibri.',
                didactic_purpose: 'Predicció del sentit d’evolució fora de l’equilibri.',
                alt_text: 'Esquema visual: Comparació Q vs. K.',
                summary_points: [
                  'Q < Kc → massa reactius → evoluciona cap als productes (→).',
                  'Q = Kc → sistema en equilibri.',
                  'Q > Kc → massa productes → evoluciona cap als reactius (←).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.3.3, p. 7',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.3.3-01',
                title: 'Quocient de reacció Q vs. Kc (2.3.3 · #1)',
                statement:
                  'Per a l’equilibri CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g) a 800 K, Kc = 4,0. En un moment donat dins d’un reactor de 2,0 L hi ha 0,40 mols de CO, 0,40 mols d’H₂O, 0,80 mols de CO₂ i 0,80 mols d’H₂.\na) Es troba el sistema en equilibri? En cas negatiu, en quin sentit evolucionarà?\nb) Calcula les concentracions finals en assolir l’equilibri.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Predir el sentit d’evolució comparant Q amb Kc.',
                rule_id: 'QUI-B3-EQ-KC',
                correct_answer:
                  'a) Q = 4,0 = Kc → el sistema ja es troba en equilibri i no evolucionarà en cap sentit. b) [CO] = [H₂O] = 0,20 M; [CO₂] = [H₂] = 0,40 M.',
                step_by_step_solution: [
                  '1. Concentracions inicials (V = 2,0 L): [CO] = [H₂O] = 0,20 M; [CO₂] = [H₂] = 0,40 M.',
                  '2. Q = (0,40 × 0,40) / (0,20 × 0,20) = 0,16 / 0,04 = 4,0.',
                  '3. Com que Q = Kc, el sistema ja està en equilibri.',
                ],
                rubric: ['Càlcul de concentracions i Q = 4,0 (0,6 p).', 'Conclusió d’equilibri i concentracions finals (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.3.3-02',
                title: 'Le Châtelier en la síntesi d’amoníac (2.3.3 · #2)',
                statement:
                  'En l’equilibri N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)   ΔH° = −92,4 kJ, indica com es desplaçarà l’equilibri i si canviarà Kc quan:\na) Augmentem la pressió reduint el volum.\nb) Augmentem la temperatura.\nc) Afegim un catalitzador.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Justificar desplaçaments per Le Châtelier i variació de Kc.',
                rule_id: 'QUI-B3-EQ-KC',
                correct_answer:
                  'a) Es desplaça cap als productes (de 4 mols de gas a 2 mols de gas); Kc no canvia. b) Es desplaça cap als reactius (sentit endotèrmic); Kc disminueix. c) No es desplaça ni canvia Kc.',
                step_by_step_solution: [
                  '1. P ↑ → menys mols de gas (4 → 2, dreta); Kc constant.',
                  '2. T ↑ → sentit endotèrmic (esquerra, ja que la directa és exotèrmica); Kc baixa.',
                  '3. Catalitzador → només accelera l’arribada a l’equilibri.',
                ],
                rubric: ['0,33 p per cada apartat amb justificació i menció de Kc.'],
              },
              {
                exercise_id: 'EX-QUI-2.3.3-03',
                title: 'Efecte de l’ió comú i dissolució de Mg(OH)₂ (2.3.3 · #3)',
                statement:
                  'Considera l’equilibri de solubilitat Mg(OH)₂(s) ⇌ Mg²⁺(aq) + 2 OH⁻(aq). Explica què li passa a la solubilitat del Mg(OH)₂ si:\na) Afegim NaOH a la dissolució.\nb) Afegim un àcid fort com HCl.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar Le Châtelier a l’efecte de l’ió comú i dissolució de precipitats.',
                rule_id: 'QUI-B3-SOL-LECHATELIER',
                correct_answer:
                  'a) Disminueix la solubilitat (efecte de l’ió comú: augmenta [OH⁻] i l’equilibri es desplaça cap a l’esquerra precipitant més sòlid). b) Augmenta la solubilitat (els H⁺ neutralitzen els OH⁻ formant H₂O, redueixen [OH⁻] i desplacen l’equilibri cap a la dreta dissolent el precipitat).',
                step_by_step_solution: [
                  '1. NaOH aporta OH⁻ (ió comú) → desplaçament ←.',
                  '2. HCl aporta H⁺ que consumeixen OH⁻ (H⁺ + OH⁻ → H₂O) → desplaçament →.',
                ],
                rubric: ['Ió comú i reducció de solubilitat (0,5 p).', 'Neutralització d’OH⁻ i dissolució (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.3.3-04',
                title: 'Efecte salí sobre una sal poc soluble (2.3.3 · #4)',
                statement:
                  'Per què la solubilitat del sulfat de bari (BaSO₄) en aigua augmenta lleugerament quan s’hi dissol una sal inerta sense ions comuns com el nitrat de potassi (KNO₃)?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Explicar l’efecte salí en equilibris de solubilitat.',
                rule_id: 'QUI-B3-SOL-LECHATELIER',
                correct_answer:
                  'És l’efecte salí: els ions K⁺ i NO₃⁻ envolten els ions Ba²⁺ i SO₄²⁻ formant atmosferes iòniques que en redueixen l’atracció mútua i la probabilitat de recombinar-se per precipitar, augmentant lleugerament la solubilitat.',
                step_by_step_solution: [
                  '1. KNO₃ no aporta ni Ba²⁺ ni SO₄²⁻ (no hi ha ió comú).',
                  '2. L’augment de força iònica estabilitza els ions en dissolució i incrementa lleugerament s.',
                ],
                rubric: ['Identifica efecte salí (0,4 p).', 'Explica apantallament/interacció entre ions sense ió comú (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-233-01',
              'CARD-QUI-233-02',
              'CARD-QUI-233-03',
              'CARD-QUI-233-04',
              'CARD-QUI-233-05',
            ],
            prerequisites: ['QUI-2.3.1', 'QUI-2.3.2'],
            related_subtopics: ['QUI-PRAC-2.3'],
            content_status: 'complete',
          },
        ],
      },
      {
        topic_id: 'QUI-T2.4',
        block_id: 'QUI-B3',
        subject: 'QUIMICA',
        code: '2.4',
        title: 'Reaccions àcid-base',
        description:
          'Teories d’Arrhenius i Brønsted-Lowry, força d’àcids i bases, pH, hidròlisi qualitativa de sals i volumetries àcid-base.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-2.4.1',
            topic_id: 'QUI-T2.4',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.4.1',
            title: 'Teories d’Arrhenius i de Brønsted-Lowry',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-AB-EQUILIBRIOS'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.4.1, p. 7',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Justificar el caràcter àcid, bàsic o amfòter d’una substància segons Arrhenius i Brønsted-Lowry.',
            ],
            key_concepts: ['Àcid/base d’Arrhenius', 'Donador/acceptor de protons (Brønsted-Lowry)', 'Espècies amfòteres'],
            theory_summary:
              'Segons Brønsted i Lowry, un àcid és una espècie capaç de cedir un protó (H⁺) i una base és una espècie capaç d’acceptar-lo, formant parells àcid-base conjugats.',
            theory_sections: [
              {
                title: '1. Teoria d’Arrhenius (limitada a dissolucions aquoses)',
                body: 'Segons Svante Arrhenius:\n• Àcid: substància que en dissoldre’s en aigua augmenta la concentració d’ions H⁺ (o H₃O⁺): p. ex. HCl → H⁺ + Cl⁻.\n• Base: substància que en dissoldre’s en aigua augmenta la concentració d’ions OH⁻: p. ex. NaOH → Na⁺ + OH⁻.\n\nLimitació principal: no explica el caràcter bàsic de substàncies sense grups OH⁻ (com l’amoníac NH₃) ni les reaccions fora del medi aquós.',
              },
              {
                title: '2. Teoria de Brønsted-Lowry: transferència de protons i parells conjugats',
                body: 'Johannes Brønsted i Thomas Lowry defineixen àcids i bases per la transferència d’un protó (H⁺):\n• Àcid: tota espècie (molècula o ió) capaç de CEDIR un protó (H⁺).\n• Base: tota espècie capaç d’ACCEPTAR un protó (H⁺).\n\nQuan un àcid HA cedeix un protó a una base B, es formen dues espècies conjugades:\n  HA (àcid 1) + B (base 2) ⇌ A⁻ (base conjugada 1) + HB⁺ (àcid conjugat 2)\nExemple: NH₃ (base) + H₂O (àcid) ⇌ NH₄⁺ (àcid conjugat) + OH⁻ (base conjugada). Això explica per què l’NH₃ és bàsic sense tenir OH⁻!\n\n• Espècies amfòteres (amfipròtiques): poden actuar tant d’àcid com de base segons amb qui reaccionin (p. ex. H₂O, HCO₃⁻, HSO₄⁻, H₂PO₄⁻).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.4.1-TEO',
                title: 'Comparació: Arrhenius vs. Brønsted-Lowry',
                kind: 'table',
                description: 'Definició, àmbit d’aplicació i exemples de cada teoria.',
                didactic_purpose: 'Justificar el comportament de bases com NH₃ o anions bàsics com CO₃²⁻.',
                alt_text: 'Taula comparativa entre la teoria d’Arrhenius i la de Brønsted-Lowry.',
                table_headers: ['Teoria', 'Definició d’àcid', 'Definició de base', 'Explica NH₃ i sals?'],
                table_rows: [
                  ['Arrhenius', 'Allibera H⁺ en aigua', 'Allibera OH⁻ en aigua', 'No (només explica hidròxids)'],
                  ['Brønsted-Lowry', 'Cedeix un protó H⁺', 'Accepta un protó H⁺', 'Sí, per transferència de H⁺ amb H₂O'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.4.1, p. 7',
              },
              {
                resource_id: 'VIS-QUI-2.4.1-AMF',
                title: 'Comportament amfòter de l’ió hidrogencarbonat (HCO₃⁻)',
                kind: 'schema',
                description: 'Doble paper com a àcid i com a base de Brønsted-Lowry.',
                didactic_purpose: 'Doble paper com a àcid i com a base de Brønsted-Lowry.',
                alt_text: 'Esquema visual: Comportament amfòter de l’ió hidrogencarbonat (HCO₃⁻).',
                summary_points: [
                  'Com a àcid (davant d’una base): HCO₃⁻ + OH⁻ ⇌ CO₃²⁻ (base conjugada) + H₂O.',
                  'Com a base (davant d’un àcid): HCO₃⁻ + H₃O⁺ ⇌ H₂CO₃ (àcid conjugat) + H₂O.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.4.1, p. 7',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.4.1-01',
                title: 'Identificació de parells àcid-base conjugats (2.4.1 · #1)',
                statement:
                  'En les reaccions següents, identifica els àcids, les bases i els parells conjugats segons Brønsted-Lowry:\na) CH₃COOH(aq) + H₂O(l) ⇌ CH₃COO⁻(aq) + H₃O⁺(aq)\nb) CO₃²⁻(aq) + H₂O(l) ⇌ HCO₃⁻(aq) + OH⁻(aq)',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar àcids, bases i parells conjugats segons Brønsted-Lowry.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer:
                  'a) CH₃COOH (àcid 1) / CH₃COO⁻ (base conjugada 1); H₂O (base 2) / H₃O⁺ (àcid conjugat 2). b) CO₃²⁻ (base 1) / HCO₃⁻ (àcid conjugat 1); H₂O (àcid 2) / OH⁻ (base conjugada 2).',
                step_by_step_solution: [
                  '1. A a), CH₃COOH cedeix H⁺ a H₂O.',
                  '2. A b), H₂O cedeix H⁺ a CO₃²⁻. L’aigua actua de base a a) i d’àcid a b) (amfòtera).',
                ],
                rubric: ['0,5 punts per cada equació amb tots dos parells conjugats correctes.'],
              },
              {
                exercise_id: 'EX-QUI-2.4.1-02',
                title: 'Explicació del caràcter bàsic de l’amoníac (2.4.1 · #2)',
                statement:
                  'L’amoníac (NH₃) no conté ions OH⁻ a la seva fórmula, però les seves dissolucions aquoses tenen pH > 7. Explica aquest fet mitjançant les teories d’Arrhenius i de Brønsted-Lowry.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Contrast entre Arrhenius i Brønsted-Lowry.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer:
                  'La teoria d’Arrhenius no pot explicar-ho directament perquè NH₃ no té grups OH⁻ per dissociar. Segons Brønsted-Lowry, l’NH₃ actua com a base acceptant un protó de l’aigua (NH₃ + H₂O ⇌ NH₄⁺ + OH⁻), generant ions OH⁻ que fan bàsic el medi.',
                step_by_step_solution: [
                  '1. Limitació d’Arrhenius: exigeix OH⁻ a la fórmula.',
                  '2. Brønsted-Lowry: transferència d’H⁺ des de l’H₂O cap al parell solitari del N de l’NH₃.',
                ],
                rubric: ['Limitació d’Arrhenius (0,4 p).', 'Equilibri i explicació Brønsted-Lowry (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.1-03',
                title: 'Espècies amfòteres (2.4.1 · #3)',
                statement:
                  'Demostra mitjançant dues equacions químiques que l’ió hidrogensulfat (HSO₄⁻) és una espècie amfòtera en dissolució aquosa.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Justificar el caràcter amfòter segons Brønsted-Lowry.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer:
                  'Com a àcid (cedeix H⁺): HSO₄⁻ + H₂O ⇌ SO₄²⁻ + H₃O⁺. Com a base (accepta H⁺): HSO₄⁻ + H₃O⁺ ⇌ H₂SO₄ + H₂O (o amb aigua: HSO₄⁻ + H₂O ⇌ H₂SO₄ + OH⁻).',
                step_by_step_solution: [
                  '1. Cedeix H⁺ → es transforma en SO₄²⁻ (base conjugada).',
                  '2. Accepta H⁺ → es transforma en H₂SO₄ (àcid conjugat).',
                ],
                rubric: ['Equació actuant com a àcid (0,5 p).', 'Equació actuant com a base (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.1-04',
                title: 'Àcid i base conjugats d’una sèrie d’espècies (2.4.1 · #4)',
                statement:
                  'Escriu la base conjugada de HF, NH₄⁺ i H₂PO₄⁻, i l’àcid conjugat de NH₃, F⁻ i H₂O.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Construir parells àcid-base conjugats.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer:
                  'Bases conjugades (perden 1 H⁺): F⁻, NH₃, HPO₄²⁻. Àcids conjugats (guanyen 1 H⁺): NH₄⁺, HF, H₃O⁺.',
                step_by_step_solution: [
                  '1. Base conjugada = espècie menys H⁺ (restar 1 H i 1 càrrega +).',
                  '2. Àcid conjugat = espècie més H⁺ (sumar 1 H i 1 càrrega +).',
                ],
                rubric: ['0,5 p per les tres bases conjugades.', '0,5 p pels tres àcids conjugats.'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-241-01',
              'CARD-QUI-241-02',
              'CARD-QUI-241-03',
              'CARD-QUI-241-04',
              'CARD-QUI-241-05',
            ],
            prerequisites: [],
            related_subtopics: ['QUI-2.4.4'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.4.2',
            topic_id: 'QUI-T2.4',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.4.2',
            title: 'Àcids i bases forts i febles; grau de dissociació',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-AB-EQUILIBRIOS'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.4.2, p. 7',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Diferenciar àcids i bases forts (ionització completa) de febles (equilibri parcial).',
              'Calcular el grau de dissociació (α) en dissolució aquosa.',
            ],
            key_concepts: ['Àcid/base fort vs. feble', 'Grau de dissociació (α)'],
            theory_summary:
              'Els àcids i bases forts es dissocien completament en aigua (α = 1), mentre que els febles estableixen un equilibri químic caracteritzat per Ka o Kb i un grau de dissociació α < 1 que augmenta en diluir la dissolució.',
            theory_sections: [
              {
                title: '1. Classificació: àcids i bases forts vs. febles',
                body: 'La força d’un àcid o d’una base mesura la seva tendència a transferir protons amb l’aigua:\n• Àcids forts (α = 1, reacció completa →): HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (primera dissociació). En aigua, un àcid fort HA de concentració c₀ genera [H₃O⁺] = c₀.\n• Bases fortes (α = 1): hidròxids dels grups 1 i 2 solubles (NaOH, KOH, LiOH, Ca(OH)₂, Ba(OH)₂). Per a NaOH c₀ → [OH⁻] = c₀; per a Ca(OH)₂ c₀ → [OH⁻] = 2·c₀.\n• Àcids febles (α < 1, equilibri ⇌): CH₃COOH, HF, HCOOH, HCN, H₂CO₃, NH₄⁺.\n• Bases febles (α < 1, equilibri ⇌): NH₃, amines (CH₃NH₂), anions conjugats d’àcids febles.',
              },
              {
                title: '2. Grau de dissociació (α) i llei de dilució',
                body: 'Per a un àcid feble HA de concentració inicial c₀:\n  HA(aq) + H₂O(l) ⇌ A⁻(aq) + H₃O⁺(aq)\nEn equilibri: [HA] = c₀(1 − α), [A⁻] = c₀·α, [H₃O⁺] = c₀·α.\nPer tant:\n  α = [H₃O⁺]_eq / c₀   (i Ka = c₀·α² / (1 − α))\n\nConseqüència fonamental: com més diluïda està la dissolució d’un àcid feble (menor c₀), MAJOR és el seu grau de dissociació α (per Le Châtelier, en afegir aigua es desplaça cap on hi ha més partícules en dissolució)!',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.4.2-FORCA',
                title: 'Llista pràctica d’àcids i bases forts vs. febles habituals a PAU',
                kind: 'table',
                description: 'Classificació de referència per saber si cal usar fletxa única o equilibri Ka/Kb.',
                didactic_purpose: 'Identificar immediatament si α = 1 o α < 1.',
                alt_text: 'Taula amb exemples d’àcids forts, àcids febles, bases fortes i bases febles.',
                table_headers: ['Categoria', 'Comportament en aigua', 'Exemples habituals PAU'],
                table_rows: [
                  ['Àcids forts', 'Ionització 100 % (α = 1, fletxa →)', 'HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (1a)'],
                  ['Àcids febles', 'Equilibri parcial (α < 1, Ka)', 'CH₃COOH, HCOOH, HF, HCN, NH₄⁺'],
                  ['Bases fortes', 'Dissociació 100 % (α = 1, fletxa →)', 'NaOH, KOH, LiOH, Ca(OH)₂, Ba(OH)₂'],
                  ['Bases febles', 'Equilibri parcial (α < 1, Kb)', 'NH₃, CH₃NH₂, CH₃COO⁻, CN⁻'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.4.2, p. 7',
              },
              {
                resource_id: 'VIS-QUI-2.4.2-ALFA',
                title: 'Relació força d’àcid ↔ força de la base conjugada',
                kind: 'schema',
                description: 'Inversa proporcionalitat entre parells conjugats.',
                didactic_purpose: 'Inversa proporcionalitat entre parells conjugats.',
                alt_text: 'Esquema visual: Relació força d’àcid ↔ força de la base conjugada.',
                summary_points: [
                  'Com més fort és un àcid (major Ka), més feble és la seva base conjugada (menor Kb, ja que Ka · Kb = Kw).',
                  'La base conjugada d’un àcid fort (p. ex. Cl⁻ de HCl) és tan feble que és neutra en aigua.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.4.2, p. 7',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.4.2-01',
                title: 'Grau de dissociació i Ka de l’àcid acètic (2.4.2 · #1)',
                statement:
                  'Una dissolució aquosa 0,10 M d’àcid etanoic (CH₃COOH) té a 25 °C una concentració [H₃O⁺] = 1,33×10⁻³ M. Calcula el grau de dissociació α (en tant per u i en %) i la constant Ka de l’àcid.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Calcular el grau de dissociació α i Ka.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer: 'α = 0,0133 (1,33 %); Ka = 1,8×10⁻⁵.',
                step_by_step_solution: [
                  '1. α = [H₃O⁺] / c₀ = 1,33×10⁻³ / 0,10 = 0,0133 (1,33 %).',
                  '2. Ka = (c₀·α²) / (1 − α) = (1,33×10⁻³)² / (0,10 − 1,33×10⁻³) = 1,79×10⁻⁵ ≈ 1,8×10⁻⁵.',
                ],
                rubric: ['Càlcul d’α = 0,0133 (0,5 p).', 'Càlcul de Ka = 1,8×10⁻⁵ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.2-02',
                title: 'Efecte de la dilució sobre α i pH (2.4.2 · #2)',
                statement:
                  'Si diluïm amb aigua una dissolució d’àcid metanoic (HCOOH, feble) passant de 0,10 M a 0,010 M, què passarà amb el seu grau de dissociació α i amb el seu pH?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Comprendre com varia α amb la concentració.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer:
                  'El grau de dissociació α augmenta (en diluir es desplaça l’equilibri cap als ions), però la concentració final [H₃O⁺] = c₀·α disminueix perquè c₀ baixa més ràpid del que puja α, de manera que el pH augmenta (es fa menys àcid).',
                step_by_step_solution: [
                  '1. De Ka ≈ c₀·α², α ≈ √(Ka/c₀): si c₀ baixa ×10, α augmenta ~√10.',
                  '2. [H₃O⁺] ≈ √(Ka·c₀) disminueix, per tant pH puja.',
                ],
                rubric: ['α augmenta en diluir (0,5 p).', '[H₃O⁺] disminueix i pH augmenta (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.2-03',
                title: 'Comparació de pH d’àcid fort vs. feble a igual concentració (2.4.2 · #3)',
                statement:
                  'Disposem de dues dissolucions 0,050 M: una d’HCl i una altra d’àcid fluorhídric (HF, Ka = 6,8×10⁻⁴). Sense fer càlculs detallats, quina tindrà un pH més baix i per què?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Diferenciar àcids forts de febles.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer:
                  'La dissolució d’HCl tindrà un pH més baix (més àcid), perquè l’HCl és un àcid fort totalment dissociat ([H₃O⁺] = 0,050 M, α = 1), mentre que l’HF és feble i només es dissocia parcialment ([H₃O⁺] < 0,050 M).',
                step_by_step_solution: [
                  '1. A igual c₀, α(fort) = 1 > α(feble) < 1.',
                  '2. Major [H₃O⁺] → menor pH.',
                ],
                rubric: ['Identifica HCl amb pH més baix (0,4 p).', 'Justifica per dissociació completa vs. parcial (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.2-04',
                title: 'Força relativa de bases conjugades (2.4.2 · #4)',
                statement:
                  'Sabent que Ka(HF) = 6,8×10⁻⁴ i Ka(HCN) = 4,9×10⁻¹⁰ a 25 °C:\na) Quin dels dos àcids és més fort?\nb) Quina de les dues bases conjugades (F⁻ o CN⁻) és més forta?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar Ka amb la força de l’àcid i de la base conjugada.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer:
                  'a) HF és més fort (major Ka). b) CN⁻ és una base conjugada més forta que F⁻, perquè com més feble és l’àcid, més forta és la seva base conjugada (Kb = Kw / Ka).',
                step_by_step_solution: [
                  '1. 6,8×10⁻⁴ > 4,9×10⁻¹⁰ → HF > HCN en acidesa.',
                  '2. Kb(CN⁻) = 10⁻¹⁴ / 4,9×10⁻¹⁰ ≈ 2,0×10⁻⁵ > Kb(F⁻) ≈ 1,5×10⁻¹¹.',
                ],
                rubric: ['HF més fort (0,4 p).', 'CN⁻ base més forta justificat amb Kb = Kw/Ka (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-242-01',
              'CARD-QUI-242-02',
              'CARD-QUI-242-03',
              'CARD-QUI-242-04',
              'CARD-QUI-242-05',
            ],
            prerequisites: ['QUI-2.4.1', 'QUI-2.3.1'],
            related_subtopics: ['QUI-2.4.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.4.3',
            topic_id: 'QUI-T2.4',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.4.3',
            title: 'Càlcul i justificació del pH, Ka, Kb i Kw',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-AB-EQUILIBRIOS'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.4.3, p. 8 i Precisions p. 12',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Calcular pH, pOH, [H₃O⁺] i [OH⁻] en dissolucions d’àcids/bases forts i febles (sense aproximacions abusives quan α > 5 %).',
              'Utilitzar Kw = 1,0×10⁻¹⁴ a 25 °C i relacionar Ka·Kb = Kw.',
            ],
            key_concepts: ['pH = −log[H₃O⁺]', 'Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴', 'Constants Ka i Kb'],
            theory_summary:
              'El pH mesura l’acidesa d’una dissolució aquosa. Per a àcids i bases febles, cal plantejar la taula d’equilibri amb Ka o Kb i resoldre l’equació de segon grau quan l’aproximació no sigui vàlida. No entra el càlcul numèric de pH de sals solubles de bases febles.',
            theory_sections: [
              {
                title: '1. Autoionització de l’aigua (Kw) i escales pH / pOH',
                body: 'L’aigua pura presenta un lleuger equilibri d’autoionització: 2 H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq).\nA 25 °C, el producte iònic de l’aigua val:\n  Kw = [H₃O⁺] · [OH⁻] = 1,0×10⁻¹⁴\nDefinim:\n• pH = −log[H₃O⁺]   →   [H₃O⁺] = 10^(−pH)\n• pOH = −log[OH⁻]   →   [OH⁻] = 10^(−pOH)\n• A 25 °C: pH + pOH = 14\n  – Medi àcid: pH < 7 ([H₃O⁺] > 10⁻⁷ M)\n  – Medi neutre: pH = 7 ([H₃O⁺] = [OH⁻] = 10⁻⁷ M)\n  – Medi bàsic: pH > 7 ([OH⁻] > 10⁻⁷ M)',
              },
              {
                title: '2. Càlcul de pH en àcids/bases forts i febles (avís PAU sobre aproximacions)',
                body: '• Àcid fort monoprotic (c₀ ≥ 10⁻⁶ M): [H₃O⁺] = c₀ → pH = −log(c₀).\n• Base forta: per a NaOH [OH⁻] = c₀; per a Ca(OH)₂ [OH⁻] = 2·c₀ → pOH = −log[OH⁻] → pH = 14 − pOH.\n• Àcid feble (HA + H₂O ⇌ A⁻ + H₃O⁺): Ka = x² / (c₀ − x), on x = [H₃O⁺].\n• Base feble (B + H₂O ⇌ BH⁺ + OH⁻): Kb = x² / (c₀ − x), on x = [OH⁻].\n\n⚠️ Precisió oficial PAU 2027 (SRC-QUI-01, p. 12): NO facis l’aproximació c₀ − x ≈ c₀ de manera automàtica! Només és acceptable si α < 5 % (x/c₀ < 0,05); en cas de dubte (o sempre per seguretat), resol l’equació de segon grau x² + K·x − K·c₀ = 0.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.4.3-FORM',
                title: 'Formulari essencial de pH a 25 °C',
                kind: 'table',
                description: 'Relacions fonamentals per a càlculs àcid-base.',
                didactic_purpose: 'Tenir a mà totes les conversions entre [H₃O⁺], [OH⁻], pH, pOH, Ka i Kb.',
                alt_text: 'Taula amb les fórmules de pH, pOH, Kw = 10^-14 i Ka·Kb = Kw.',
                table_headers: ['Relació', 'Equació', 'Ús principal'],
                table_rows: [
                  ['Definició de pH', 'pH = −log[H₃O⁺]  ↔  [H₃O⁺] = 10^(−pH)', 'Passar d’acidesa molar a pH i viceversa'],
                  ['Producte iònic (25 °C)', 'Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴  ↔  pH + pOH = 14', 'Trobar pH des de [OH⁻] en bases'],
                  ['Parell conjugat', 'Ka · Kb = Kw = 10⁻¹⁴', 'Obtenir Kb de la base conjugada coneixent Ka'],
                  ['Equació exacta feble', 'x² + K·x − K·c₀ = 0', 'Sempre segura (obligatòria si α ≥ 5 %)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.4.3, p. 8 i p. 12',
              },
              {
                resource_id: 'VIS-QUI-2.4.3-ESCALA',
                title: 'Escala de pH a 25 °C',
                kind: 'schema',
                description: 'Zones àcida, neutra i bàsica.',
                didactic_purpose: 'Zones àcida, neutra i bàsica.',
                alt_text: 'Esquema visual: Escala de pH a 25 °C.',
                summary_points: [
                  '0 ◄──── Medi ÀCID ([H₃O⁺] > [OH⁻]) ──── 7 (NEUTRE) ──── Medi BÀSIC ([OH⁻] > [H₃O⁺]) ────► 14',
                  'Cada unitat que baixa el pH multiplica per 10 la concentració [H₃O⁺].',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.4.3, p. 8',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.4.3-01',
                title: 'pH d’una base forta dibàsica (2.4.3 · #1)',
                statement:
                  'Calcula el pH a 25 °C d’una dissolució aquosa obtinguda en dissoldre 0,37 g d’hidròxid de calci, Ca(OH)₂ (M = 74,1 g·mol⁻¹), en aigua fins a obtenir 500 mL de dissolució.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Calcular pH, pOH i [OH⁻] en dissolucions de bases fortes.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer: 'pH = 12,30.',
                step_by_step_solution: [
                  '1. Mols de Ca(OH)₂ = 0,37 / 74,1 = 5,0×10⁻³ mols. Concentració = 5,0×10⁻³ / 0,500 L = 0,010 M.',
                  '2. Ca(OH)₂ → Ca²⁺ + 2 OH⁻ → [OH⁻] = 2 × 0,010 = 0,020 M.',
                  '3. pOH = −log(0,020) = 1,70 → pH = 14 − 1,70 = 12,30.',
                ],
                rubric: ['Factor 2 per a Ca(OH)₂ (0,4 p).', 'Càlcul de pOH i pH = 12,30 (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.3-02',
                title: 'pH d’un àcid feble amb equació de segon grau (2.4.3 · #2)',
                statement:
                  'Calcula el pH i el grau de dissociació d’una dissolució 0,050 M d’àcid cloroacètic (CH₂ClCOOH, Ka = 1,4×10⁻³) a 25 °C.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Calcular el pH d’un àcid feble sense aproximacions abusives quan α > 5 %.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer: 'x = [H₃O⁺] = 7,70×10⁻³ M; pH = 2,11; α = 15,4 %.',
                step_by_step_solution: [
                  '1. Comprovem Ka/c₀ = 1,4×10⁻³ / 0,050 = 0,028 (> 10⁻³, α superarà el 5 % → NO es pot menysprear x!).',
                  '2. x² / (0,050 − x) = 1,4×10⁻³ → x² + 1,4×10⁻³ x − 7,0×10⁻⁵ = 0.',
                  '3. x = [−1,4×10⁻³ + √((1,4×10⁻³)² + 4·7,0×10⁻⁵)] / 2 = 7,70×10⁻³ M.',
                  '4. pH = −log(7,70×10⁻³) = 2,11; α = 7,70×10⁻³ / 0,050 = 0,154 (15,4 %).',
                ],
                rubric: ['Resolució exacta de l’equació de 2n grau (0,6 p).', 'pH = 2,11 i α = 15,4 % (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.3-03',
                title: 'pH d’una base feble (NH₃) (2.4.3 · #3)',
                statement:
                  'Calcula el pH d’una dissolució 0,20 M d’amoníac (NH₃) a 25 °C sabent que Kb(NH₃) = 1,8×10⁻⁵.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Calcular pH de bases febles mitjançant Kb i Kw.',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer: '[OH⁻] = 1,89×10⁻³ M; pOH = 2,72; pH = 11,28.',
                step_by_step_solution: [
                  '1. NH₃ + H₂O ⇌ NH₄⁺ + OH⁻; Kb = x² / (0,20 − x) = 1,8×10⁻⁵.',
                  '2. x² + 1,8×10⁻⁵ x − 3,6×10⁻⁶ = 0 → x = [OH⁻] = 1,89×10⁻³ M (α = 0,94 % < 5 %).',
                  '3. pOH = −log(1,89×10⁻³) = 2,72 → pH = 14 − 2,72 = 11,28.',
                ],
                rubric: ['Equilibri de base amb Kb (0,4 p).', 'Càlcul d’[OH⁻] (0,3 p) i pas a pH = 11,28 (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.3-04',
                title: 'Càlcul de Ka a partir del pH (2.4.3 · #4)',
                statement:
                  'Una dissolució 0,15 M d’un àcid monoprotic feble HA té un pH de 3,10 a 25 °C. Calcula la constant d’acidesa Ka d’aquest àcid i la Kb de la seva base conjugada A⁻.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar pH, Ka i Kb (Ka·Kb = Kw).',
                rule_id: 'QUI-B3-AB-EQUILIBRIOS',
                correct_answer: '[H₃O⁺] = 7,94×10⁻⁴ M; Ka = 4,2×10⁻⁶; Kb(A⁻) = 2,4×10⁻⁹.',
                step_by_step_solution: [
                  '1. [H₃O⁺] = 10^(−3,10) = 7,94×10⁻⁴ M.',
                  '2. Ka = (7,94×10⁻⁴)² / (0,15 − 7,94×10⁻⁴) = 4,23×10⁻⁶.',
                  '3. Kb(A⁻) = Kw / Ka = 1,0×10⁻¹⁴ / 4,23×10⁻⁶ = 2,36×10⁻⁹.',
                ],
                rubric: ['Càlcul d’[H₃O⁺] des del pH (0,3 p).', 'Càlcul de Ka (0,4 p) i Kb = Kw/Ka (0,3 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-243-01',
              'CARD-QUI-243-02',
              'CARD-QUI-243-03',
              'CARD-QUI-243-04',
              'CARD-QUI-243-05',
            ],
            prerequisites: ['QUI-2.4.2'],
            related_subtopics: ['QUI-2.4.4', 'QUI-2.4.5'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.4.4',
            topic_id: 'QUI-T2.4',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.4.4',
            title: 'Parells conjugats i hidròlisi qualitativa de sals',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-AB-HIDROLISIS'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.4.4, p. 8 i Precisions p. 12',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Predir qualitativament si la dissolució d’una sal és àcida, bàsica o neutra mitjançant les reaccions d’hidròlisi dels seus ions.',
            ],
            key_concepts: [
              'Parells àcid-base conjugats',
              'Hidròlisi de cations/anions procedents d’espècies febles',
              'Exclusió: càlcul numèric de pH de sals o casos on reaccionen els dos ions',
            ],
            theory_summary:
              'Només s’hidrolitzen (reaccionen amb l’aigua) els ions conjugats d’àcids o bases febles (p. ex. CH₃COO⁻ dona medi bàsic; NH₄⁺ dona medi àcid). Els ions procedents d’àcids forts (Cl⁻, NO₃⁻) o bases fortes (Na⁺, K⁺) no modifiquen el pH.',
            theory_sections: [
              {
                title: '1. Què és la hidròlisi d’una sal i quan es produeix?',
                body: 'Quan una sal soluble es dissol en aigua, es dissocia completament en els seus cations i anions. Aquests ions poden reaccionar amb l’aigua (hidròlisi) alterant el pH, només si procedeixen d’un àcid feble o d’una base feble:\n• Ions procedents d’àcids forts (Cl⁻, Br⁻, I⁻, NO₃⁻, ClO₄⁻) o bases fortes (Na⁺, K⁺, Li⁺, Ca²⁺, Ba²⁺): són conjugats extremadament febles i NO s’hidrolitzen.\n• Anió procedent d’un àcid feble (CH₃COO⁻, F⁻, CN⁻, CO₃²⁻): actua com a base feble i s’hidrolitza generant OH⁻ → medi BÀSIC (pH > 7).\n• Catió procedent d’una base feble (NH₄⁺): actua com a àcid feble i s’hidrolitza generant H₃O⁺ → medi ÀCID (pH < 7).',
              },
              {
                title: '2. Els quatre casos i limitacions oficials PAU 2027 (SRC-QUI-01, p. 12)',
                body: '1. Sal d’àcid fort + base forta (NaCl, KNO₃): cap ió s’hidrolitza → medi NEUTRE (pH = 7).\n2. Sal d’àcid feble + base forta (CH₃COONa, KCN, Na₂CO₃): s’hidrolitza l’anió → medi BÀSIC (pH > 7).\n3. Sal d’àcid fort + base feble (NH₄Cl, NH₄NO₃): s’hidrolitza el catió → medi ÀCID (pH < 7).\n\n⚠️ Limitacions oficials PAU 2027 (p. 12): l’estudi de la hidròlisi és QUALITATIU (predicció de medi àcid, bàsic o neutre amb les equacions); NO entra el càlcul numèric de pH de sals solubles ni els casos en què s’hidrolitzen tots dos ions (àcid feble + base feble).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.4.4-HID',
                title: 'Taula qualitativa d’hidròlisi de sals',
                kind: 'table',
                description: 'Predicció del pH d’una sal segons la procedència dels seus ions.',
                didactic_purpose: 'Justificar el pH de sals amb equació de dissociació + equació d’hidròlisi.',
                alt_text: 'Taula amb els tres tipus avaluables de sals (fort+fort, feble+forta, fort+feble), ió que s’hidrolitza i pH resultant.',
                table_headers: ['Procedència de la sal', 'Ió que s’hidrolitza', 'Equació d’hidròlisi exemple', 'Medi (a 25 °C)'],
                table_rows: [
                  ['Àcid fort + Base forta (NaCl)', 'Cap', 'No hi ha hidròlisi', 'Neutre (pH = 7)'],
                  ['Àcid feble + Base forta (CH₃COONa)', 'Anió (CH₃COO⁻)', 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻', 'Bàsic (pH > 7)'],
                  ['Àcid fort + Base feble (NH₄Cl)', 'Catió (NH₄⁺)', 'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺', 'Àcid (pH < 7)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.4.4, p. 8 i p. 12',
              },
              {
                resource_id: 'VIS-QUI-2.4.4-PASSOS',
                title: 'Mètode en 3 passos per justificar la hidròlisi a les PAU',
                kind: 'schema',
                description: 'Estructura de resposta perfecta per a exercicis d’hidròlisi.',
                didactic_purpose: 'Estructura de resposta perfecta per a exercicis d’hidròlisi.',
                alt_text: 'Esquema visual: Mètode en 3 passos per justificar la hidròlisi a les PAU.',
                summary_points: [
                  '1. Escriure la dissociació total de la sal en aigua (fletxa →).',
                  '2. Analitzar cada ió per separat indicant si ve d’espècie forta (no s’hidrolitza) o feble (sí s’hidrolitza).',
                  '3. Escriure l’equació d’hidròlisi (amb fletxa ⇌) i concloure pH < 7, = 7 o > 7.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.4.4, p. 8',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.4.4-01',
                title: 'Hidròlisi qualitativa de tres sals (2.4.4 · #1)',
                statement:
                  'Indica si les dissolucions aquoses de les sals següents tindran pH àcid, bàsic o neutre, escrivint les reaccions corresponents: a) KNO₃; b) NaF; c) NH₄Br.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Predir qualitativament el caràcter àcid, bàsic o neutre d’una sal.',
                rule_id: 'QUI-B3-AB-HIDROLISIS',
                correct_answer:
                  'a) KNO₃: neutre (pH = 7; K⁺ ve de KOH forta i NO₃⁻ d’HNO₃ fort). b) NaF: bàsic (pH > 7; F⁻ + H₂O ⇌ HF + OH⁻). c) NH₄Br: àcid (pH < 7; NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺).',
                step_by_step_solution: [
                  '1. KNO₃ → K⁺ + NO₃⁻ (cap s’hidrolitza) → neutre.',
                  '2. NaF → Na⁺ + F⁻ (F⁻ és base conjugada d’HF feble) → F⁻ + H₂O ⇌ HF + OH⁻ → bàsic.',
                  '3. NH₄Br → NH₄⁺ + Br⁻ (NH₄⁺ és àcid conjugat d’NH₃ feble) → NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ → àcid.',
                ],
                rubric: ['0,33 p per cada sal amb dissociació, hidròlisi i conclusió de pH.'],
              },
              {
                exercise_id: 'EX-QUI-2.4.4-02',
                title: 'Per què el NaCl no altera el pH de l’aigua? (2.4.4 · #2)',
                statement:
                  'Explica mitjançant la teoria de Brønsted-Lowry per què ni el catió Na⁺ ni l’anió Cl⁻ reaccionen amb l’aigua quan dissolem sal comuna (NaCl).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Justificar la no-hidròlisi dels ions procedents d’àcids i bases forts.',
                rule_id: 'QUI-B3-AB-HIDROLISIS',
                correct_answer:
                  'Cl⁻ és la base conjugada d’un àcid molt fort (HCl), per la qual cosa la seva força bàsica és pràcticament nul·la i no pot arrancar protons a l’aigua. Na⁺ és el catió d’una base forta (NaOH) i tampoc cedeix ni capta protons.',
                step_by_step_solution: [
                  '1. HCl és fort → Cl⁻ té Kb negligible (≪ Kw).',
                  '2. Na⁺ no té protons ni tendència a hidrolitzar-se.',
                ],
                rubric: ['Explica força negligible de Cl⁻ com a base conjugada d’HCl (0,6 p).', 'Explica inèrcia de Na⁺ (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.4-03',
                title: 'Identificació de sals en tres flascons per pH (2.4.4 · #3)',
                statement:
                  'Tenim tres dissolucions 0,1 M de KCl, NH₄Cl i CH₃COOK sense etiquetar. En mesurar-ne el pH obtenim 5,1, 7,0 i 8,9. Assigna cada pH a la sal corresponent justificant-ho.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar el pH experimental amb la hidròlisi de sals.',
                rule_id: 'QUI-B3-AB-HIDROLISIS',
                correct_answer:
                  'pH = 5,1 → NH₄Cl (hidròlisi àcida de NH₄⁺); pH = 7,0 → KCl (sense hidròlisi); pH = 8,9 → CH₃COOK (hidròlisi bàsica de CH₃COO⁻).',
                step_by_step_solution: [
                  '1. NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ → pH < 7 (5,1).',
                  '2. K⁺ i Cl⁻ no s’hidrolitzen → pH = 7,0.',
                  '3. CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ → pH > 7 (8,9).',
                ],
                rubric: ['Assignació correcta (0,4 p).', 'Equacions i justificació (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.4-04',
                title: 'Caràcter bàsic del carbonat de sodi (2.4.4 · #4)',
                statement:
                  'El carbonat de sodi (Na₂CO₃) s’utilitza com a agent alcalinitzant en detergents. Escriu la dissociació de la sal i la reacció d’hidròlisi que explica per què la seva dissolució aquosa és bàsica.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Explicar la hidròlisi bàsica d’anions d’àcids febles.',
                rule_id: 'QUI-B3-AB-HIDROLISIS',
                correct_answer:
                  'Na₂CO₃(s) → 2 Na⁺(aq) + CO₃²⁻(aq). L’anió carbonat CO₃²⁻ (base conjugada de l’àcid feble HCO₃⁻) s’hidrolitza: CO₃²⁻(aq) + H₂O(l) ⇌ HCO₃⁻(aq) + OH⁻(aq), augmentant [OH⁻] i fent el pH > 7.',
                step_by_step_solution: [
                  '1. Na⁺ no s’hidrolitza.',
                  '2. CO₃²⁻ capta un protó de l’aigua alliberant OH⁻.',
                ],
                rubric: ['Dissociació correcta (0,4 p).', 'Equació d’hidròlisi del CO₃²⁻ (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-244-01',
              'CARD-QUI-244-02',
              'CARD-QUI-244-03',
              'CARD-QUI-244-04',
              'CARD-QUI-244-05',
            ],
            prerequisites: ['QUI-2.4.1', 'QUI-2.4.3'],
            related_subtopics: ['QUI-2.4.5'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.4.5',
            topic_id: 'QUI-T2.4',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.4.5',
            title: 'Neutralització i volumetries àcid-base',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-AB-VALORACIONES'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.4.5, p. 8 i Pràctica 2.4 p. 15',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Escriure l’equació de neutralització i calcular concentracions o pureses a partir del punt d’equivalència.',
              'Escollir l’indicador adient segons el pH al punt d’equivalència i l’interval de viratge.',
              'Descriure el procediment experimental i el material (bureta, pipeta aforada, Erlenmeyer).',
            ],
            key_concepts: ['Punt d’equivalència', 'Indicador i interval de viratge', 'Material de valoració'],
            theory_summary:
              'En una valoració àcid-base s’afegeix un reactiu valorant de concentració coneguda des d’una bureta sobre un volum mesurat amb pipeta de la mostra problema en un Erlenmeyer fins a assolir el punt d’equivalència.',
            theory_sections: [
              {
                title: '1. Neutralització i càlculs en el punt d’equivalència',
                body: 'La reacció de neutralització entre un àcid i una base forma sal i aigua (p. ex. HCl + NaOH → NaCl + H₂O; H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O).\n\nEn una valoració o volumetria àcid-base, s’arriba al punt d’equivalència quan els mols de H⁺ aportats per l’àcid igualen estequiomètricament els mols d’OH⁻ aportats per la base:\n  a · M_àcid · V_àcid = b · M_base · V_base\non a és el nombre de H⁺ cedits per l’àcid (p. ex. 2 en H₂SO₄) i b el d’OH⁻ de la base (p. ex. 2 en Ca(OH)₂).',
              },
              {
                title: '2. Elecció de l’indicador i pH al punt d’equivalència',
                body: 'Un indicador àcid-base és un àcid o base orgànic feble que canvia de color en un interval de pH (interval de viratge). S’ha d’escollir un indicador l’interval de viratge del qual coincideixi amb el pH del punt d’equivalència (o el salt brusc de la corba):\n• Àcid fort + Base forta: pH_eq = 7 → vàlid blau de bromotimol (6,0–7,6) o fenolftaleïna (8,2–10,0).\n• Àcid feble (CH₃COOH) + Base forta (NaOH): al punt d’equivalència hi ha CH₃COO⁻ (hidròlisi bàsica) → pH_eq > 7 → cal FENOLFTALEÏNA (8,2–10,0).\n• Àcid fort (HCl) + Base feble (NH₃): al punt d’equivalència hi ha NH₄⁺ (hidròlisi àcida) → pH_eq < 7 → cal TARONJA DE METIL (3,1–4,4) o vermell de metil.',
              },
              {
                title: '3. Material i procediment experimental (Pràctica 2.4, p. 15)',
                body: '1. Mesurar un volum exacte de la mostra problema amb una pipeta aforada (amb prepipeta) i abocar-lo en un matràs Erlenmeyer juntament amb 2–3 gotes d’indicador.\n2. Omplir i enrasar una bureta (subjectada amb pinça en un suport) amb la dissolució valorant de concentració coneguda (prèviament purgada la punta).\n3. Afegir el valorant gota a gota tot agitant l’Erlenmeyer fins al primer canvi de color persistent (punt final), i anotar el volum consumit a la bureta.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.4.5-IND',
                title: 'Elecció de l’indicador segons el tipus de valoració',
                kind: 'table',
                description: 'Relació entre hidròlisi al punt d’equivalència i indicador adequat.',
                didactic_purpose: 'Justificar l’elecció de l’indicador a les PAU.',
                alt_text: 'Taula amb les tres valoracions (fort+forta, feble+forta, fort+feble), el pH al punt d’equivalència i l’indicador adient.',
                table_headers: ['Valoració', 'Espècie present al punt d’equivalència', 'pH_eq (a 25 °C)', 'Indicador recomanat'],
                table_rows: [
                  ['Àcid fort + Base forta', 'Sal neutra (NaCl)', 'pH = 7', 'Blau de bromotimol / Fenolftaleïna'],
                  ['Àcid feble + Base forta', 'Anió bàsic (CH₃COO⁻)', 'pH > 7', 'Fenolftaleïna (8,2 – 10,0)'],
                  ['Àcid fort + Base feble', 'Catió àcid (NH₄⁺)', 'pH < 7', 'Taronja de metil (3,1 – 4,4)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.4.5, p. 8 i p. 15',
              },
              {
                resource_id: 'VIS-QUI-2.4.5-MAT',
                title: 'Material bàsic de la volumetria àcid-base',
                kind: 'schema',
                description: 'Funció de cada instrument del laboratori.',
                didactic_purpose: 'Funció de cada instrument del laboratori.',
                alt_text: 'Esquema visual: Material bàsic de la volumetria àcid-base.',
                summary_points: [
                  'Bureta (en suport amb pinça): conté i mesura amb precisió el volum afegit de reactiu valorant.',
                  'Pipeta aforada: mesura el volum exacte inicial de mostra problema.',
                  'Matràs Erlenmeyer: conté la mostra + indicador i permet agitar sense esquitxar.',
                ],
                source_ref: 'SRC-QUI-01, Pràctica 2.4, p. 15',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.4.5-01',
                title: 'Determinació de la concentració d’un vinagre (2.4.5 · #1)',
                statement:
                  'Per valorar 25,0 mL d’un vinagre comercial (àcid etanoic, CH₃COOH) es necessiten 32,0 mL d’una dissolució de NaOH 0,50 M fins al punt d’equivalència.\na) Escriu l’equació de neutralització i calcula la molaritat de l’àcid etanoic al vinagre.\nb) Quin indicador escolliries entre taronja de metil (3,1–4,4) i fenolftaleïna (8,2–10,0)? Justifica-ho.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Calcular concentracions en volumetries i escollir l’indicador adequat.',
                rule_id: 'QUI-B3-AB-VALORACIONES',
                correct_answer:
                  'a) CH₃COOH + NaOH → CH₃COONa + H₂O; M(CH₃COOH) = 0,64 M. b) Fenolftaleïna, perquè en el punt d’equivalència hi ha CH₃COO⁻ que s’hidrolitza donant un pH bàsic (> 7).',
                step_by_step_solution: [
                  '1. Mols de NaOH = 0,50 M × 0,0320 L = 0,0160 mols.',
                  '2. Estequiometria 1:1 → mols de CH₃COOH = 0,0160 mols → M = 0,0160 / 0,0250 L = 0,64 M.',
                  '3. CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ → pH_eq > 7 → fenolftaleïna (8,2–10,0).',
                ],
                rubric: ['Equació i molaritat 0,64 M (0,5 p).', 'Elecció de fenolftaleïna justificada per hidròlisi bàsica (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.5-02',
                title: 'Valoració d’H₂SO₄ amb NaOH (estequiometria 1:2) (2.4.5 · #2)',
                statement:
                  'Quin volum d’una dissolució de NaOH 0,25 M cal afegir per neutralitzar completament 20,0 mL d’H₂SO₄ 0,15 M?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Resoldre càlculs de neutralització amb estequiometria no 1:1.',
                rule_id: 'QUI-B3-AB-VALORACIONES',
                correct_answer: 'V(NaOH) = 24,0 mL.',
                step_by_step_solution: [
                  '1. Equació: H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O.',
                  '2. Mols d’H₂SO₄ = 0,15 M × 0,0200 L = 3,0×10⁻³ mols → calen 2 × 3,0×10⁻³ = 6,0×10⁻³ mols de NaOH.',
                  '3. V(NaOH) = 6,0×10⁻³ / 0,25 = 0,0240 L = 24,0 mL.',
                ],
                rubric: ['Equació ajustada 1:2 (0,4 p).', 'Càlcul V = 24,0 mL (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.5-03',
                title: 'Descripció del procediment i material de valoració (2.4.5 · #3)',
                statement:
                  'Descriu breument el muntatge i els passos per realitzar al laboratori la valoració d’una dissolució d’HCl amb NaOH de concentració coneguda, citant el material volumètric necessari.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Descriure el procediment experimental i el material.',
                rule_id: 'QUI-B3-AB-VALORACIONES',
                correct_answer:
                  'Es mesura un volum exacte d’HCl amb pipeta aforada i s’aboca en un Erlenmeyer amb 2–3 gotes d’indicador. S’omple i s’enrasa una bureta amb NaOH patró, i s’afegeix gota a gota tot agitant fins al canvi de color persistent de l’indicador.',
                step_by_step_solution: [
                  '1. Material clau: pipeta aforada, Erlenmeyer, bureta en suport, indicador.',
                  '2. Procediment: enrasar bureta, afegir gota a gota agitant, llegir volum final al viratge.',
                ],
                rubric: ['Cita pipeta aforada, bureta i Erlenmeyer (0,5 p).', 'Explica l’addició fins al viratge de l’indicador (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.4.5-04',
                title: 'Puresa d’un hidròxid comercial per valoració (2.4.5 · #4)',
                statement:
                  'Es dissolen 0,50 g de sosa càustica impura (NaOH, M = 40,0 g·mol⁻¹) en aigua i es valoren amb HCl 0,20 M, consumint-se 50,0 mL d’àcid fins al punt d’equivalència. Calcula el percentatge de puresa de la mostra de NaOH.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Calcular pureses a partir d’una volumetria àcid-base.',
                rule_id: 'QUI-B3-AB-VALORACIONES',
                correct_answer: '80,0 % de puresa (0,40 g de NaOH pur).',
                step_by_step_solution: [
                  '1. Mols d’HCl = 0,20 M × 0,0500 L = 0,0100 mols.',
                  '2. Relació 1:1 → mols de NaOH pur = 0,0100 mols → massa = 0,0100 × 40,0 = 0,40 g.',
                  '3. % puresa = (0,40 / 0,50) × 100 = 80,0 %.',
                ],
                rubric: ['Mols i massa de NaOH pur (0,6 p).', 'Percentatge 80,0 % (0,4 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-245-01',
              'CARD-QUI-245-02',
              'CARD-QUI-245-03',
              'CARD-QUI-245-04',
              'CARD-QUI-245-05',
            ],
            prerequisites: ['QUI-2.4.3', 'QUI-2.4.4'],
            related_subtopics: ['QUI-PRAC-2.4'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.4.6',
            topic_id: 'QUI-T2.4',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.4.6',
            title: 'Propietats i aplicacions industrials i mediambientals d’àcids i bases',
            verification_status: 'EXCLUDED_2027',
            is_excluded: true,
            exclusion_note: 'Apartat situat explícitament a la columna NO AVALUABLES en les PAU-2027 (SRC-QUI-01, p. 8).',
            rule_ids: [],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.4.6 (columna NO AVALUABLES), p. 8',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: ['Contingut NO AVALUABLE a les PAU 2027.'],
            key_concepts: [],
            theory_summary: 'Aquest subapartat del currículum de Batxillerat consta explícitament com a NO AVALUABLE a les PAU 2027.',
            theory_sections: [],
            visual_resources: [],
            practice_exercises: [],
            flashcard_ids: [],
            prerequisites: [],
            related_subtopics: [],
            content_status: 'structured',
          },
        ],
      },
      {
        topic_id: 'QUI-T2.5',
        block_id: 'QUI-B3',
        subject: 'QUIMICA',
        code: '2.5',
        title: 'Reaccions redox i electroquímica',
        description:
          'Nombre d’oxidació, estequiometria redox, potencial estàndard, espontaneïtat, piles, electròlisi i lleis de Faraday.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-2.5.1',
            topic_id: 'QUI-T2.5',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.5.1',
            title: 'Estat d’oxidació, oxidació i reducció',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-REDOX'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.5.1, p. 8',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Calcular estats d’oxidació i identificar oxidant, reductor, espècie que s’oxida i espècie que es redueix.',
            ],
            key_concepts: ['Nombre d’oxidació', 'Oxidació (pèrdua e⁻)', 'Reducció (guany e⁻)', 'Agent oxidant i reductor'],
            theory_summary:
              'L’oxidació implica un augment del nombre d’oxidació (pèrdua d’electrons) i la reducció una disminució (guany d’electrons). L’espècie que es redueix actua com a oxidant i la que s’oxida com a reductor.',
            theory_sections: [
              {
                title: '1. Regles per assignar el nombre o estat d’oxidació (n.o.)',
                body: '• Elements lliures (Fe, O₂, Cl₂, S₈): n.o. = 0.\n• Ions monoatòmics: n.o. = càrrega de l’ió (Na⁺: +1; Ca²⁺: +2; Cl⁻: −1).\n• Hidrogen (H): +1 en compostos amb no-metalls (HCl, H₂O); −1 en hidrurs metàl·lics (NaH).\n• Oxigen (O): −2 en la majoria de compostos; −1 en peròxids (H₂O₂) i +2 en OF₂.\n• Suma en una molècula neutra = 0; suma en un ió poliatòmic = càrrega total de l’ió (p. ex. a MnO₄⁻: Mn + 4(−2) = −1 → Mn = +7).',
              },
              {
                title: '2. Conceptes d’oxidació, reducció, oxidant i reductor',
                body: '• Oxidació: pèrdua d’electrons (augment del nombre d’oxidació).\n• Reducció: guany d’electrons (disminució del nombre d’oxidació).\n\n⚠️ No confondre els papers creuats:\n• Agent OXIDANT: és l’espècie que provoca l’oxidació de l’altra; per tant, ella mateixa ES REDUEIX (guanya electrons).\n• Agent REDUCTOR: és l’espècie que provoca la reducció de l’altra; per tant, ella mateixa S’OXIDA (perd electrons).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.5.1-REDOX',
                title: 'Taula ràpida: oxidació vs. reducció',
                kind: 'table',
                description: 'Relació entre electrons, nombre d’oxidació i paper com a oxidant/reductor.',
                didactic_purpose: 'Evitar confondre l’espècie que s’oxida amb l’agent oxidant.',
                alt_text: 'Taula comparativa entre oxidació i reducció segons electrons, variació del nombre d’oxidació i paper d’agent.',
                table_headers: ['Procés', 'Electrons', 'Nombre d’oxidació', 'Paper de l’espècie'],
                table_rows: [
                  ['Oxidació', 'Cedeix / perd e⁻', 'Augmenta (p. ex. 0 → +2)', 'És l’agent REDUCTOR'],
                  ['Reducció', 'Capta / guanya e⁻', 'Disminueix (p. ex. +7 → +2)', 'És l’agent OXIDANT'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.5.1, p. 8',
              },
              {
                resource_id: 'VIS-QUI-2.5.1-NO',
                title: 'Nombres d’oxidació de referència',
                kind: 'schema',
                description: 'Valors fixos útils per deduir elements centrals en oxoanions.',
                didactic_purpose: 'Valors fixos útils per deduir elements centrals en oxoanions.',
                alt_text: 'Esquema visual: Nombres d’oxidació de referència.',
                summary_points: [
                  'Alcalins (grup 1): sempre +1; Alcalinoterris (grup 2): sempre +2; Fluor (F): sempre −1.',
                  'O = −2 (excepte peròxids −1); H = +1 (excepte hidrurs metàl·lics −1).',
                  'Exemples: Cr₂O₇²⁻ → Cr = +6; SO₄²⁻ → S = +6; NO₃⁻ → N = +5.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.5.1, p. 8',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.5.1-01',
                title: 'Càlcul d’estats d’oxidació (2.5.1 · #1)',
                statement:
                  'Determina el nombre d’oxidació de l’àtom subratllat o central en: KMnO₄, K₂Cr₂O₇, NH₄⁺, H₂O₂ (oxigen) i CaH₂ (hidrogen).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Calcular estats d’oxidació.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer:
                  'Mn en KMnO₄: +7; Cr en K₂Cr₂O₇: +6; N en NH₄⁺: −3; O en H₂O₂: −1; H en CaH₂: −1.',
                step_by_step_solution: [
                  '1. KMnO₄: +1 + Mn + 4(−2) = 0 → Mn = +7.',
                  '2. K₂Cr₂O₇: 2(+1) + 2·Cr + 7(−2) = 0 → Cr = +6.',
                  '3. NH₄⁺: N + 4(+1) = +1 → N = −3.',
                  '4. H₂O₂ (peròxid): 2(+1) + 2·O = 0 → O = −1.',
                  '5. CaH₂ (hidrur metàl·lic): +2 + 2·H = 0 → H = −1.',
                ],
                rubric: ['0,2 punts per cada estat d’oxidació correcte.'],
              },
              {
                exercise_id: 'EX-QUI-2.5.1-02',
                title: 'Identificació d’oxidant, reductor i transferència (2.5.1 · #2)',
                statement:
                  'En la reacció: Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s), indica els nombres d’oxidació de cada element, quina espècie s’oxida, quina es redueix, quin és l’oxidant i quin el reductor.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar oxidant, reductor, espècie que s’oxida i que es redueix.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer:
                  'Zn passa de 0 a +2 (s’oxida → agent reductor); Cu²⁺ passa de +2 a 0 (es redueix → agent oxidant); S (+6) i O (−2) no canvien.',
                step_by_step_solution: [
                  '1. Zn(s): 0 → Zn²⁺: +2 (perd 2 e⁻, s’oxida).',
                  '2. Cu²⁺: +2 → Cu(s): 0 (guanya 2 e⁻, es redueix).',
                ],
                rubric: ['Nombres d’oxidació (0,4 p).', 'Oxidació/reducció i oxidant/reductor (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.1-03',
                title: 'Distinció entre reacció redox i àcid-base (2.5.1 · #3)',
                statement:
                  'Indica quina de les dues reaccions següents és redox i quina no ho és, justificant-ho amb els estats d’oxidació:\na) CaCO₃(s) + 2 HCl(aq) → CaCl₂(aq) + CO₂(g) + H₂O(l)\nb) 2 Fe(s) + 3 Cl₂(g) → 2 FeCl₃(s)',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Reconèixer reaccions redox per variació del nombre d’oxidació.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer:
                  'a) NO és redox (Ca = +2, C = +4, O = −2, H = +1, Cl = −1 en reactius i productes). b) SÍ és redox (Fe passa de 0 a +3, s’oxida; Cl passa de 0 a −1, es redueix).',
                step_by_step_solution: [
                  '1. En una reacció redox hi ha d’haver canvi en almenys dos estats d’oxidació.',
                  '2. A a) cap element canvia d’estat d’oxidació (reacció àcid-base).',
                  '3. A b) Fe s’oxida (0 → +3) i Cl₂ es redueix (0 → −1).',
                ],
                rubric: ['Descarta a) comprovant els n.o. (0,5 p).', 'Confirma b) amb el canvi d’Fe i Cl (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.1-04',
                title: 'Dismutació (desproporció) d’un mateix element (2.5.1 · #4)',
                statement:
                  'En la descomposició de l’aigua oxigenada: 2 H₂O₂(aq) → 2 H₂O(l) + O₂(g), quin element s’oxida i quin es redueix? Explica per què s’anomena dismutació.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Aplicar el nombre d’oxidació a casos especials de dismutació.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer:
                  'L’oxigen d’H₂O₂ (n.o. = −1) alhora s’oxida fins a O₂ (n.o. = 0) i es redueix fins a H₂O (n.o. = −2). S’anomena dismutació perquè una mateixa espècie actua simultàniament d’oxidant i de reductor.',
                step_by_step_solution: [
                  '1. O en H₂O₂: −1.',
                  '2. O en O₂: 0 (augmenta → oxidació); O en H₂O: −2 (disminueix → reducció).',
                ],
                rubric: ['Identifica n.o. −1, 0 i −2 de l’O (0,6 p).', 'Explica que la mateixa espècie s’oxida i es redueix (0,4 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-251-01',
              'CARD-QUI-251-02',
              'CARD-QUI-251-03',
              'CARD-QUI-251-04',
              'CARD-QUI-251-05',
            ],
            prerequisites: ['QUI-F.1.1'],
            related_subtopics: ['QUI-2.5.2', 'QUI-2.5.3'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.5.2',
            topic_id: 'QUI-T2.5',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.5.2',
            title: 'Càlculs estequiomètrics i volumetries redox',
            verification_status: 'CONFIRMED_2027',
            scope_condition: 'partial',
            rule_ids: ['QUI-B3-REDOX', 'QUI-B3-REDOX-ION-ELECTRON-EXCL'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.5.2, p. 8; Altres precisions p. 14; Apartat 4 p. 15',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Resoldre càlculs estequiomètrics i volumetries redox (saber expressament avaluable al subapartat 2.5.2, p. 8).',
              'Ajustar reaccions químiques en general, igualar semireaccions d’oxidació i reducció amb el nombre de mols d’electrons necessari i escriure la reacció global.',
              'Conèixer l’excepció de l’electròlisi de l’aigua i recordar que la igualació directa pel mètode de l’ió-electró en medi àcid o bàsic no serà objecte de pregunta directa.',
            ],
            key_concepts: [
              'Càlculs estequiomètrics i volumetries redox (avaluables, §2.5.2 p. 8)',
              'Ajust de semireaccions amb electrons i reacció global',
              'Electròlisi de l’aigua',
              'No pregunta directa: igualació per ió-electró en medi àcid/bàsic (p. 8 i p. 14)',
              'La no inclusió de la pràctica 2.5 al bloc experimental (p. 15) no exclou les volumetries redox com a saber',
            ],
            theory_summary:
              'El subapartat 2.5.2 (p. 8) inclou expressament com a saber avaluable els càlculs estequiomètrics i les volumetries redox. Tot i que la igualació pel mètode de l’ió-electró en medi àcid o bàsic no serà objecte de pregunta directa (excepte l’electròlisi de l’aigua), l’alumnat ha de saber ajustar reaccions, igualar semireaccions d’oxidació/reducció amb electrons i escriure la reacció global (p. 14). A més, el fet que el treball pràctic 2.5 no es pregunti directament com a pràctica experimental (p. 15) no exclou les volumetries redox com a saber avaluable.',
            theory_sections: [
              {
                title: '1. Distinció oficial PAU 2027 sobre ajust redox i volumetries (pp. 8, 14 i 15)',
                body: '1) Saber avaluable (§2.5.2, p. 8): càlculs estequiomètrics i volumetries redox (p. ex. permanganimetries o dicromatometries on l’equació ajustada es dona o s’ajusta per balanç d’electrons).\n2) Ajust redox (p. 14): cal saber igualar semireaccions d’oxidació i reducció amb el nombre de mols d’electrons necessari, escriure la reacció global i conèixer l’electròlisi de l’aigua; no serà pregunta directa la igualació pel mètode de l’ió-electró en medi àcid o bàsic.\n3) Treball pràctic 2.5 (p. 15): la seva no inclusió com a pregunta pràctica experimental directa no exclou les volumetries redox com a càlcul teòric/estequiomètric.',
              },
              {
                title: '2. Igualació de semireaccions amb electrons i balanç electrònic',
                body: 'En qualsevol procés redox, el nombre d’electrons cedits en l’oxidació ha de ser igual al nombre d’electrons captats en la reducció:\n• Exemple en pila o desplaçament: Al(s) → Al³⁺ + 3 e⁻ (×2) i Cu²⁺ + 2 e⁻ → Cu(s) (×3) → Reacció global: 2 Al(s) + 3 Cu²⁺(aq) → 2 Al³⁺(aq) + 3 Cu(s) (6 e⁻ intercanviats).\n• Excepció explícita d’electròlisi de l’aigua (en medi neutre/àcid):\n  – Ànode (oxidació): 2 H₂O(l) → O₂(g) + 4 H⁺(aq) + 4 e⁻\n  – Càtode (reducció): 4 H⁺(aq) + 4 e⁻ → 2 H₂(g)  (o en medi bàsic/neutre: 4 H₂O + 4 e⁻ → 2 H₂ + 4 OH⁻)\n  – Global: 2 H₂O(l) → 2 H₂(g) + O₂(g)',
              },
              {
                title: '3. Volumetries redox i càlculs estequiomètrics',
                body: 'En una volumetria redox (p. ex. valoració de Fe²⁺ o aigua oxigenada H₂O₂ amb permanganat de potassi KMnO₄ en medi àcid), el mateix KMnO₄ (color porpra intens) sol actuar com a autoindicador: quan s’ha consumit tota la mostra reductora, la primera gota en excés de MnO₄⁻ tenyeix la dissolució de rosa persistent.\n\nCàlcul: a partir dels mols de valorant consumits (n = M · V) i de la proporció estequiomètrica de l’equació redox ajustada, es determinen els mols, la concentració o la puresa de l’espècie problema.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.5.2-H2O',
                title: 'Semireaccions de l’electròlisi de l’aigua (excepció oficial p. 14)',
                kind: 'table',
                description: 'Semireaccions d’oxidació i reducció de l’aigua.',
                didactic_purpose: 'Dominar l’única igualació amb H₂O/H⁺/OH⁻ exigida directament com a excepció.',
                alt_text: 'Taula amb les semireaccions a l’ànode i al càtode i l’equació global de l’electròlisi de l’aigua.',
                table_headers: ['Elèctrode', 'Semireacció (medi àcid/neutre)', 'Producte gasós i proporció'],
                table_rows: [
                  ['Ànode (+, oxidació)', '2 H₂O(l) → O₂(g) + 4 H⁺(aq) + 4 e⁻', '1 mol d’O₂ per cada 4 mols d’e⁻'],
                  ['Càtode (−, reducció)', '2 H₂O(l) + 2 e⁻ → H₂(g) + 2 OH⁻(aq) (×2)', '2 mols d’H₂ per cada 4 mols d’e⁻'],
                  ['Global neta', '2 H₂O(l) → 2 H₂(g) + O₂(g)', 'Volum d’H₂ = 2 × Volum d’O₂'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.5.2, p. 14',
              },
              {
                resource_id: 'VIS-QUI-2.5.2-VOL',
                title: 'Esquema de càlcul d’una volumetria redox',
                kind: 'schema',
                description: 'Seqüència estàndard per resoldre valoracions redox.',
                didactic_purpose: 'Seqüència estàndard per resoldre valoracions redox.',
                alt_text: 'Esquema visual: Esquema de càlcul d’una volumetria redox.',
                summary_points: [
                  '1. Mols de valorant = M_valorant × V_valorant (en L).',
                  '2. Aplicar coeficients de l’equació redox ajustada (o igualtat de mols d’e⁻ cedits = captats).',
                  '3. Calcular concentració (mols / V_mostra) o % puresa / riquesa.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.5.2, p. 8',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.5.2-01',
                title: 'Volumetria redox de Fe²⁺ amb permanganat (2.5.2 · #1)',
                statement:
                  'Per determinar la concentració d’una dissolució de FeSO₄, se’n prenen 25,0 mL i es valoren en medi àcid amb KMnO₄ 0,020 M, consumint-se 20,0 mL de permanganat fins al viratge a rosa persistent. L’equació iònica ajustada és:\nMnO₄⁻(aq) + 5 Fe²⁺(aq) + 8 H⁺(aq) → Mn²⁺(aq) + 5 Fe³⁺(aq) + 4 H₂O(l)\nCalcula la concentració molar de Fe²⁺ en la mostra.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Resoldre càlculs de volumetries redox.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer: '[Fe²⁺] = 0,080 M.',
                step_by_step_solution: [
                  '1. Mols de MnO₄⁻ = 0,020 M × 0,0200 L = 4,0×10⁻⁴ mols.',
                  '2. Estequiometria 1 MnO₄⁻ : 5 Fe²⁺ → mols de Fe²⁺ = 5 × 4,0×10⁻⁴ = 2,0×10⁻³ mols.',
                  '3. [Fe²⁺] = 2,0×10⁻³ mols / 0,0250 L = 0,080 M.',
                ],
                rubric: ['Mols de permanganat (0,3 p).', 'Factor estequiomètric 5 (0,4 p).', 'Concentració 0,080 M (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.2-02',
                title: 'Igualació de semireaccions amb electrons (2.5.2 · #2)',
                statement:
                  'Escriu les semireaccions d’oxidació i reducció degudament igualades amb electrons i dedueix l’equació iònica global per a la reacció entre magnesi metàl·lic Mg(s) i ions plata Ag⁺(aq) per donar Mg²⁺(aq) i Ag(s).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Igualar semireaccions d’oxidació i reducció amb electrons i escriure la reacció global.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer:
                  'Oxidació: Mg(s) → Mg²⁺(aq) + 2 e⁻; Reducció: 2 Ag⁺(aq) + 2 e⁻ → 2 Ag(s); Global: Mg(s) + 2 Ag⁺(aq) → Mg²⁺(aq) + 2 Ag(s).',
                step_by_step_solution: [
                  '1. Mg perd 2 e⁻; cada Ag⁺ guanya 1 e⁻.',
                  '2. Multipliquem la reducció per 2 perquè s’intercanviïn 2 e⁻ i sumem.',
                ],
                rubric: ['Semireaccions amb electrons correctes (0,6 p).', 'Equació global ajustada en massa i càrrega (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.2-03',
                title: 'Electròlisi de l’aigua: semireaccions i volums de gas (2.5.2 · #3)',
                statement:
                  'En l’electròlisi d’aigua acidulada es recullen gasos a l’ànode i al càtode.\na) Escriu les semireaccions a cada elèctrode i l’equació global.\nb) Si al càtode s’obtenen 40 mL d’hidrogen, quin volum d’oxigen s’haurà recollit a l’ànode en les mateixes condicions de P i T?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Conèixer l’electròlisi de l’aigua (excepció oficial p. 14).',
                rule_id: 'QUI-B3-REDOX',
                correct_answer:
                  'a) Ànode: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻; Càtode: 4 H⁺ + 4 e⁻ → 2 H₂; Global: 2 H₂O(l) → 2 H₂(g) + O₂(g). b) 20 mL d’O₂ (proporció molar i volumètrica H₂:O₂ = 2:1).',
                step_by_step_solution: [
                  '1. A P i T constants, la proporció en volum de gasos coincideix amb la molar (2:1).',
                  '2. V(O₂) = 40 mL / 2 = 20 mL.',
                ],
                rubric: ['Semireaccions i global de l’aigua (0,6 p).', 'Volum 20 mL d’O₂ (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.2-04',
                title: 'Riquesa d’una aigua oxigenada per permanganimetria (2.5.2 · #4)',
                statement:
                  'Es dilueixen 10,0 mL d’aigua oxigenada comercial fins a 100 mL, i una alíquota de 10,0 mL d’aquesta dissolució diluïda consumeix 15,0 mL de KMnO₄ 0,020 M segons:\n2 MnO₄⁻ + 5 H₂O₂ + 6 H⁺ → 2 Mn²⁺ + 5 O₂ + 8 H₂O\nCalcula la concentració molar de l’H₂O₂ en l’aigua oxigenada comercial original.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Resoldre volumetries redox amb factor de dilució.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer: '0,75 M en la mostra comercial original.',
                step_by_step_solution: [
                  '1. Mols de MnO₄⁻ = 0,020 × 0,0150 = 3,0×10⁻⁴ mols.',
                  '2. Estequiometria 2 MnO₄⁻ : 5 H₂O₂ → mols d’H₂O₂ en l’alíquota de 10 mL = (5/2) × 3,0×10⁻⁴ = 7,5×10⁻⁴ mols.',
                  '3. Concentració diluïda = 7,5×10⁻⁴ / 0,0100 L = 0,075 M.',
                  '4. Factor de dilució 100/10 = 10 → concentració original = 10 × 0,075 = 0,75 M.',
                ],
                rubric: ['Estequiometria 5/2 correcta (0,5 p).', 'Aplicació del factor de dilució ×10 i 0,75 M (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.2-05',
                title: 'Ajust de semireaccions i valoració amb dicromat (2.5.2 · #5)',
                statement:
                  'En medi àcid, l’ió dicromat (Cr₂O₇²⁻) oxida el ferro(II) (Fe²⁺) a ferro(III) (Fe³⁺) reduint-se a Cr³⁺ segons:\nCr₂O₇²⁻(aq) + 6 Fe²⁺(aq) + 14 H⁺(aq) → 2 Cr³⁺(aq) + 6 Fe³⁺(aq) + 7 H₂O(l)\na) Escriu la semireacció d’oxidació i comprova quants mols d’electrons es transfereixen per mol de Cr₂O₇²⁻.\nb) Si 25,0 mL d’una mostra de Fe²⁺ consumeixen 18,0 mL de K₂Cr₂O₇ 0,025 M, quina és la concentració de Fe²⁺?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Igualar semireaccions amb electrons i resoldre volumetries redox.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer:
                  'a) Oxidació: 6 Fe²⁺ → 6 Fe³⁺ + 6 e⁻ (6 mols d’e⁻ per mol de Cr₂O₇²⁻). b) [Fe²⁺] = 0,108 M.',
                step_by_step_solution: [
                  '1. Cada Fe²⁺ perd 1 e⁻; com que hi ha 6 Fe²⁺, es transfereixen 6 mols d’e⁻ per cada Cr₂O₇²⁻.',
                  '2. Mols de Cr₂O₇²⁻ = 0,025 M × 0,0180 L = 4,5×10⁻⁴ mols.',
                  '3. Mols de Fe²⁺ = 6 × 4,5×10⁻⁴ = 2,70×10⁻³ mols → [Fe²⁺] = 2,70×10⁻³ / 0,0250 L = 0,108 M.',
                ],
                rubric: ['Semireacció d’oxidació i 6 e⁻ (0,4 p).', 'Càlcul [Fe²⁺] = 0,108 M (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-252-01',
              'CARD-QUI-252-02',
              'CARD-QUI-252-03',
              'CARD-QUI-252-04',
              'CARD-QUI-252-05',
            ],
            prerequisites: ['QUI-2.5.1', 'QUI-PRAC-1.1'],
            related_subtopics: ['QUI-2.5.3', 'QUI-2.5.4'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.5.3',
            topic_id: 'QUI-T2.5',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.5.3',
            title: 'Potencial estàndard i espontaneïtat de processos redox',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-REDOX'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.5.3, p. 8',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Calcular E°_cel·la = E°_càtode (red) − E°_ànode (ox) i predir l’espontaneïtat (E° > 0).',
            ],
            key_concepts: ['Potencial estàndard de reducció (E°)', 'Ànode (oxidació) i càtode (reducció)', 'Espontaneïtat (E° > 0)'],
            theory_summary:
              'Un procés redox és espontani en condicions estàndard quan la força electromotriu E° = E°_reducció − E°_oxidació és positiva (equivalent a ΔG° < 0).',
            theory_sections: [
              {
                title: '1. Potencials estàndard de reducció (E°) i força oxidant/reductora',
                body: 'Les taules electroquímiques donen el potencial estàndard de reducció E° (en volts, V, mesurats a 25 °C, 1 M i 1 bar respecte a l’elèctrode estàndard d’hidrogen, E°(H⁺/H₂) = 0,00 V):\n• Com més alt (positiu) és E°, més tendència té l’espècie a REDUIR-SE (és més bon OXIDANT, p. ex. F₂: +2,87 V; MnO₄⁻: +1,51 V).\n• Com més baix (negatiu) és E°, més tendència té la forma reduïda a OXIDAR-SE (és més bon REDUCTOR, p. ex. Li: −3,04 V; Zn: −0,76 V).\n\n⚠️ Propietat intensiva: el potencial E° NO es multiplica mai pels coeficients estequiomètrics de la semireacció!',
              },
              {
                title: '2. Càlcul d’E°_cel·la i criteri d’espontaneïtat',
                body: 'Per a qualsevol reacció redox o pila galvànica:\n  E°_cel·la = E°_reducció (càtode) − E°_oxidació (ànode)\n(on tots dos valors s’agafen directament com a potencials de reducció de la taula).\n• Si E°_cel·la > 0 → reacció ESPONTÀNIA en condicions estàndard (ΔG° = −n·F·E° < 0).\n• Si E°_cel·la < 0 → reacció NO espontània (serà espontània la reacció inversa, o requerirà electròlisi).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.5.3-POT',
                title: 'Regles d’ús dels potencials estàndard E°',
                kind: 'table',
                description: 'Com predir reaccions espontànies amb taules d’E°.',
                didactic_purpose: 'Evitar multiplicar E° pels coeficients i evitar errors de signe.',
                alt_text: 'Taula amb els criteris de càlcul d’E°_cel·la, espontaneïtat i comparació d’oxidants/reductors.',
                table_headers: ['Regla', 'Expressió o criteri', 'Error a evitar'],
                table_rows: [
                  ['Força oxidant', 'Major E° de reducció → oxidant més fort', 'No mirar E° en valor absolut sense signe'],
                  ['Càlcul d’E°_cel·la', 'E°_cel·la = E°(càtode/red) − E°(ànode/ox)', 'NO multiplicar E° pels coeficients de les semireaccions'],
                  ['Espontaneïtat', 'E°_cel·la > 0 ↔ ΔG° < 0 (espontània)', 'Si E° < 0, el procés directe no és espontani'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.5.3, p. 8',
              },
              {
                resource_id: 'VIS-QUI-2.5.3-H2',
                title: 'Metalls davant d’àcids no oxidants (H⁺/H₂, E° = 0,00 V)',
                kind: 'schema',
                description: 'Quins metalls es dissolen en HCl alliberant H₂(g).',
                didactic_purpose: 'Quins metalls es dissolen en HCl alliberant H₂(g).',
                alt_text: 'Esquema visual: Metalls davant d’àcids no oxidants (H⁺/H₂, E° = 0,00 V).',
                summary_points: [
                  'Metall amb E°(Mⁿ⁺/M) < 0,00 V (Zn, Fe, Mg, Al): redueix H⁺ a H₂(g) espontàniament (E°_cel·la = 0 − E°_metall > 0).',
                  'Metall amb E°(Mⁿ⁺/M) > 0,00 V (Cu, Ag, Au): NO reacciona amb HCl per alliberar H₂.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.5.3, p. 8',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.5.3-01',
                title: 'Predicció d’espontaneïtat entre Cu, Zn i Ag⁺ (2.5.3 · #1)',
                statement:
                  'Donats E°(Zn²⁺/Zn) = −0,76 V, E°(Cu²⁺/Cu) = +0,34 V i E°(Ag⁺/Ag) = +0,80 V:\na) Es produirà espontàniament la reacció Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s)?\nb) Quin dels tres metalls (Zn, Cu o Ag) és el reductor més fort?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Calcular E°_cel·la i predir l’espontaneïtat.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer:
                  'a) Sí, perquè E°_cel·la = E°(Ag⁺/Ag) − E°(Cu²⁺/Cu) = +0,80 − 0,34 = +0,46 V > 0. b) El Zn (té el potencial de reducció més negatiu, −0,76 V, i per tant la màxima tendència a oxidar-se).',
                step_by_step_solution: [
                  '1. Ag⁺ es redueix (càtode, +0,80 V) i Cu s’oxida (ànode, +0,34 V). Noteu que no multipliquem +0,80 per 2!',
                  '2. E°_cel·la = 0,80 − 0,34 = +0,46 V (> 0 → espontània).',
                  '3. El millor reductor és la forma reduïda del parell amb menor E° → Zn.',
                ],
                rubric: ['Càlcul +0,46 V sense multiplicar per 2 (0,6 p).', 'Identificació del Zn com a millor reductor (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.3-02',
                title: 'Dissolució de metalls en àcid clorhídric (2.5.3 · #2)',
                statement:
                  'Submergim dues làmines, una de ferro (E°(Fe²⁺/Fe) = −0,44 V) i una d’argent (E°(Ag⁺/Ag) = +0,80 V), en HCl 1 M (E°(H⁺/H₂) = 0,00 V). En quin recipient s’observarà despreniment de bombolles d’H₂(g)? Justifica-ho calculant E°.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Predir l’espontaneïtat de reaccions metall + àcid.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer:
                  'Només en el del ferro: Fe + 2 H⁺ → Fe²⁺ + H₂ té E° = 0,00 − (−0,44) = +0,44 V > 0 (espontània). Per a l’argent, E° = 0,00 − (+0,80) = −0,80 V < 0 (no espontània).',
                step_by_step_solution: [
                  '1. L’H⁺ actua com a oxidant (0,00 V) reduint-se a H₂.',
                  '2. Només els metalls amb E° < 0 donen E°_cel·la > 0.',
                ],
                rubric: ['Càlcul d’E° per a Fe (+0,44 V) i Ag (−0,80 V) (0,6 p).', 'Conclusió correcta (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.3-03',
                title: 'Construcció de la pila espontània entre dos elèctrodes (2.5.3 · #3)',
                statement:
                  'Amb els elèctrodes Ni²⁺/Ni (E° = −0,25 V) i Au³⁺/Au (E° = +1,50 V), determina quina semireacció actuarà de càtode i quina d’ànode per obtenir una pila espontània, escriu la reacció global i calcula’n la fem estàndard.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar ànode, càtode i fem estàndard.',
                rule_id: 'QUI-B3-REDOX',
                correct_answer:
                  'Càtode (reducció, major E°): 2 Au³⁺ + 6 e⁻ → 2 Au; Ànode (oxidació, menor E°): 3 Ni → 3 Ni²⁺ + 6 e⁻; Global: 3 Ni(s) + 2 Au³⁺(aq) → 3 Ni²⁺(aq) + 2 Au(s); E°_pila = +1,50 − (−0,25) = +1,75 V.',
                step_by_step_solution: [
                  '1. El potencial més alt (+1,50 V) es redueix (càtode); el més baix (−0,25 V) s’oxida (ànode).',
                  '2. E°_pila = 1,50 − (−0,25) = 1,75 V.',
                ],
                rubric: ['Ànode i càtode correctes (0,4 p).', 'Reacció global ajustada (0,3 p).', 'E° = +1,75 V (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.3-04',
                title: 'Relació entre E°_cel·la i ΔG° (2.5.3 · #4)',
                statement:
                  'Per a una pila galvànica amb reacció global Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), sabem que E°_cel·la = +1,10 V. Calcula ΔG° en kJ·mol⁻¹ (F = 96 500 C·mol⁻¹).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar E° amb ΔG° (ΔG° = −n·F·E°).',
                rule_id: 'QUI-B3-REDOX',
                correct_answer: 'ΔG° = −212,3 kJ·mol⁻¹.',
                step_by_step_solution: [
                  '1. Nombre d’electrons transferits: n = 2 mols d’e⁻ per mol de reacció.',
                  '2. ΔG° = −n·F·E° = −2 × 96 500 C·mol⁻¹ × 1,10 V = −212 300 J·mol⁻¹ = −212,3 kJ·mol⁻¹.',
                ],
                rubric: ['Identifica n = 2 (0,4 p).', 'Càlcul −212,3 kJ·mol⁻¹ (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-253-01',
              'CARD-QUI-253-02',
              'CARD-QUI-253-03',
              'CARD-QUI-253-04',
              'CARD-QUI-253-05',
            ],
            prerequisites: ['QUI-2.5.1', 'QUI-2.1.5'],
            related_subtopics: ['QUI-2.5.4', 'QUI-2.5.5'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.5.4',
            topic_id: 'QUI-T2.5',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.5.4',
            title: 'Lleis de Faraday i cel·les electrolítiques',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-ELECTROQ'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.5.4, p. 9',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Relacionar intensitat de corrent, temps, càrrega elèctrica (Q = I·t) i mols de substància dipositada o alliberada mitjançant la constant de Faraday (F = 96 500 C·mol⁻¹).',
            ],
            key_concepts: ['Q = I·t (1 A = 1 C·s⁻¹)', 'Constant de Faraday (F = 96 500 C·mol⁻¹)', 'Electròlisi'],
            theory_summary:
              'En una cel·la electrolítica es força una reacció redox no espontània aplicant corrent elèctric. La càrrega circulada Q = I·t dividida per la constant de Faraday F dona els mols d’electrons transferits, i d’aquí els mols o massa de producte.',
            theory_sections: [
              {
                title: '1. Cel·les electrolítiques: forçant processos no espontanis',
                body: 'Una cel·la electrolítica utilitza energia elèctrica externa (una font de corrent continu) per forçar una reacció redox no espontània (ΔG > 0, E°_cel·la < 0). Com en tota cel·la electroquímica:\n• Ànode: sempre hi té lloc l’OXIDACIÓ (connectat al pol positiu + de la font externa).\n• Càtode: sempre hi té lloc la REDUCCIÓ (connectat al pol negatiu − de la font externa, on es dipositen els metalls Mⁿ⁺ + n e⁻ → M(s)).',
              },
              {
                title: '2. Lleis de Faraday de l’electròlisi',
                body: 'Michael Faraday va establir que la massa de substància dipositada o alliberada en un elèctrode és proporcional a la càrrega elèctrica Q que travessa la cel·la:\n1. Càrrega elèctrica total: Q = I · t   (on I és la intensitat en amperes A = C·s⁻¹, i t el temps en SEGONS).\n2. Mols d’electrons circulants: n(e⁻) = Q / F, on F = 96 500 C·mol⁻¹ (constant de Faraday, càrrega d’1 mol d’electrons).\n3. Mols de substància obtinguda: a partir de la semireacció (p. ex. Cu²⁺ + 2 e⁻ → Cu(s), on z = 2), n(substància) = n(e⁻) / z.\n4. Massa o volum: m = n · M = (I · t · M) / (z · F).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.5.4-FAR',
                title: 'Ruta de càlcul de Faraday (4 passos segurs)',
                kind: 'schema',
                description: 'De la intensitat i el temps fins a la massa o volum de gas.',
                didactic_purpose: 'De la intensitat i el temps fins a la massa o volum de gas.',
                alt_text: 'Esquema visual: Ruta de càlcul de Faraday (4 passos segurs).',
                summary_points: [
                  'Pas 1: Passar el temps t a segons i calcular Q = I · t (coulombs).',
                  'Pas 2: Dividir per F = 96 500 C·mol⁻¹ → mols d’electrons: n(e⁻) = Q / F.',
                  'Pas 3: Mirar la semireacció (coeficient z d’electrons) → n(producte) = n(e⁻) / z.',
                  'Pas 4: Multiplicar per M (massa) o aplicar P·V = n·R·T (si és gas).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.5.4, p. 9',
              },
              {
                resource_id: 'VIS-QUI-2.5.4-COMP',
                title: 'Pila galvànica vs. Cel·la electrolítica',
                kind: 'table',
                description: 'Signes dels elèctrodes i espontaneïtat.',
                didactic_purpose: 'Recordar que ànode = oxidació i càtode = reducció en tots dos casos, però canvia el signe.',
                alt_text: 'Taula comparativa entre pila galvànica i cel·la electrolítica.',
                table_headers: ['Aspecte', 'Pila galvànica', 'Cel·la electrolítica'],
                table_rows: [
                  ['Espontaneïtat', 'Espontània (ΔG < 0, E° > 0)', 'No espontània (requereix font externa)'],
                  ['Conversió d’energia', 'Química → Elèctrica', 'Elèctrica → Química'],
                  ['Ànode (oxidació)', 'Pol negatiu (−)', 'Pol positiu (+)'],
                  ['Càtode (reducció)', 'Pol positiu (+)', 'Pol negatiu (−)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.5.4 i 2.5.5, p. 9',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.5.4-01',
                title: 'Electròlisi d’una sal de coure(II) (2.5.4 · #1)',
                statement:
                  'Es fa passar un corrent de 2,50 A durant 40 minuts a través d’una dissolució aquosa de CuSO₄. Quina massa de coure metàl·lic (M(Cu) = 63,5 g·mol⁻¹) es dipositarà al càtode? (F = 96 500 C·mol⁻¹).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar les lleis de Faraday (Q = I·t, F = 96 500 C·mol⁻¹).',
                rule_id: 'QUI-B3-ELECTROQ',
                correct_answer: '1,97 g de Cu.',
                step_by_step_solution: [
                  '1. t = 40 min × 60 s/min = 2400 s → Q = 2,50 A × 2400 s = 6000 C.',
                  '2. n(e⁻) = 6000 / 96 500 = 0,06218 mols d’e⁻.',
                  '3. Semireacció al càtode: Cu²⁺ + 2 e⁻ → Cu(s) (z = 2) → n(Cu) = 0,06218 / 2 = 0,03109 mols.',
                  '4. m(Cu) = 0,03109 × 63,5 = 1,97 g.',
                ],
                rubric: ['Conversió a segons i Q = 6000 C (0,3 p).', 'Factor z = 2 de Cu²⁺ (0,35 p).', 'Massa 1,97 g (0,35 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.4-02',
                title: 'Temps necessari per dipositar argent (2.5.4 · #2)',
                statement:
                  'Quant de temps (en minuts) cal mantenir un corrent d’1,50 A per recobrir una cullera amb 5,40 g d’argent (M(Ag) = 107,9 g·mol⁻¹) a partir d’una dissolució d’AgNO₃?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Calcular intensitat o temps en una electròlisi.',
                rule_id: 'QUI-B3-ELECTROQ',
                correct_answer: 't = 53,7 minuts (3220 s).',
                step_by_step_solution: [
                  '1. n(Ag) = 5,40 / 107,9 = 0,05005 mols.',
                  '2. Ag⁺ + 1 e⁻ → Ag(s) (z = 1) → n(e⁻) = 0,05005 mols → Q = 0,05005 × 96 500 = 4830 C.',
                  '3. t = Q / I = 4830 / 1,50 = 3220 s = 53,7 min.',
                ],
                rubric: ['Mols d’Ag i z = 1 (0,4 p).', 'Càlcul de Q i t en minuts (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.4-03',
                title: 'Volum de gas Cl₂ alliberat a l’ànode (2.5.4 · #3)',
                statement:
                  'En l’electròlisi de NaCl fos circula un corrent de 5,00 A durant 1 hora. Quin volum de clor gasós Cl₂(g), mesurat a 25 °C i 1 atm, s’alliberarà a l’ànode? (R = 0,082 atm·L·mol⁻¹·K⁻¹).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Combinar les lleis de Faraday amb l’equació dels gasos ideals.',
                rule_id: 'QUI-B3-ELECTROQ',
                correct_answer: 'V(Cl₂) = 2,28 L.',
                step_by_step_solution: [
                  '1. t = 3600 s → Q = 5,00 × 3600 = 18 000 C → n(e⁻) = 18 000 / 96 500 = 0,1865 mols.',
                  '2. Semireacció anòdica: 2 Cl⁻ → Cl₂(g) + 2 e⁻ (2 mols e⁻ per 1 mol Cl₂) → n(Cl₂) = 0,1865 / 2 = 0,09326 mols.',
                  '3. V = n·R·T / P = 0,09326 × 0,082 × 298 / 1 = 2,28 L.',
                ],
                rubric: ['Semireacció 2 Cl⁻ → Cl₂ + 2 e⁻ (0,4 p).', 'Mols de Cl₂ i càlcul V = 2,28 L (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.4-04',
                title: 'Dues cel·les en sèrie: càrrega d’un ió desconegut (2.5.4 · #4)',
                statement:
                  'Dues cel·les electrolítiques connectades en sèrie contenen AgNO₃ i una sal d’un metall M (M(M) = 52,0 g·mol⁻¹). Quan s’han dipositat 2,16 g d’Ag (M = 107,9 g·mol⁻¹) a la primera cel·la, s’han dipositat 0,347 g de M a la segona. Quina és la càrrega +z del catió M^z⁺?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Aplicar la segona llei de Faraday (mateixa càrrega en sèrie).',
                rule_id: 'QUI-B3-ELECTROQ',
                correct_answer: 'z = 3 (catió M³⁺).',
                step_by_step_solution: [
                  '1. En sèrie circula exactament la mateixa càrrega → els mateixos mols d’electrons n(e⁻).',
                  '2. n(e⁻) = n(Ag) = 2,16 / 107,9 = 0,0200 mols.',
                  '3. n(M) = 0,347 / 52,0 = 0,00667 mols → z = n(e⁻) / n(M) = 0,0200 / 0,00667 = 3.',
                ],
                rubric: ['Mateix n(e⁻) en sèrie (0,4 p).', 'Càlcul z = 3 (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-254-01',
              'CARD-QUI-254-02',
              'CARD-QUI-254-03',
              'CARD-QUI-254-04',
              'CARD-QUI-254-05',
            ],
            prerequisites: ['QUI-2.5.2'],
            related_subtopics: ['QUI-2.5.5', 'QUI-PRAC-2.6'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-2.5.5',
            topic_id: 'QUI-T2.5',
            block_id: 'QUI-B3',
            subject: 'QUIMICA',
            code: '2.5.5',
            title: 'Piles galvàniques, bateries, piles de combustible i corrosió',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B3-ELECTROQ'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 2.5.5, p. 9 i Pràctica 2.6 p. 15',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Identificar ànode, càtode, sentit de circulació d’electrons i paper del pont salí en piles, bateries i piles de combustible.',
              'Explicar la corrosió de metalls i els mecanismes bàsics de prevenció (protecció catòdica).',
            ],
            key_concepts: ['Pila galvànica i pont salí', 'Pila de combustible', 'Corrosió i ànode de sacrifici'],
            theory_summary:
              'En tota cel·la electroquímica (tant pila com electròlisi), l’oxidació sempre ocorre a l’ànode i la reducció al càtode. En una pila el procés és espontani i els electrons circulen de l’ànode (negatiu) cap al càtode (positiu).',
            theory_sections: [
              {
                title: '1. Pila galvànica (pila Daniell) i funció del pont salí',
                body: 'Una pila galvànica obté corrent elèctric d’una reacció redox espontània separant les dues semireaccions en dues semicel·les:\n• Ànode (pol negatiu −): s’hi produeix l’OXIDACIÓ (p. ex. Zn(s) → Zn²⁺(aq) + 2 e⁻). La barra es va desgastant i la seva massa disminueix.\n• Càtode (pol positiu +): s’hi produeix la REDUCCIÓ (p. ex. Cu²⁺(aq) + 2 e⁻ → Cu(s)). S’hi diposita metall i la seva massa augmenta.\n• Circuit extern: els electrons circulen sempre de l’ÀNODE (−) cap al CÀTODE (+).\n• Pont salí (tub en U amb electròlit inert com KNO₃ o KCl): tanca el circuit intern i manté l’electroneutralitat de totes dues semicel·les permetent la migració d’ions (anions cap a l’ànode, cations cap al càtode).\n• Notació abreujada: Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s) (ànode a l’esquerra, || = pont salí, càtode a la dreta).',
              },
              {
                title: '2. Bateries i piles de combustible (H₂/O₂)',
                body: '• Bateries (cel·les secundàries o recarregables, com les d’ió liti o plom-àcid): en descarregar-se actuen com a piles galvàniques espontànies; en recarregar-se actuen com a cel·les electrolítiques invertint les reaccions amb energia elèctrica externa.\n• Piles de combustible (p. ex. pila d’hidrogen-oxigen): reben combustible (H₂) i oxidant (O₂) de manera contínua des de l’exterior:\n  – Ànode (oxidació): H₂ → 2 H⁺ + 2 e⁻ (o en medi bàsic: H₂ + 2 OH⁻ → 2 H₂O + 2 e⁻)\n  – Càtode (reducció): ½ O₂ + 2 H⁺ + 2 e⁻ → H₂O\n  – Global: H₂ + ½ O₂ → H₂O (únic residu: aigua, alta eficiència energètica).',
              },
              {
                title: '3. Corrosió metàl·lica i protecció catòdica (ànode de sacrifici)',
                body: 'La corrosió del ferro (rovellat) és un procés electroquímic espontani en presència d’aigua i oxigen on zones del ferro actuen com a ànode (Fe → Fe²⁺ + 2 e⁻) i l’O₂ es redueix al càtode formant òxids hidratats.\n\nMecanisme de prevenció per protecció catòdica (ànode de sacrifici): es connecta el ferro (canonada, casc d’un vaixell) a un metall amb potencial de reducció E° més negatiu (com Mg o Zn). Així, el Mg o Zn actua com a ÀNODE de sacrifici (s’oxida ell preferentment), forçant que el ferro actuï com a CÀTODE i quedi protegit de l’oxidació.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-2.5.5-PILA',
                title: 'Anatomia d’una pila galvànica (exemple Daniell: Zn | Zn²⁺ || Cu²⁺ | Cu)',
                kind: 'schema',
                description: 'Moviment d’electrons i ions.',
                didactic_purpose: 'Moviment d’electrons i ions.',
                alt_text: 'Esquema visual: Anatomia d’una pila galvànica (exemple Daniell: Zn | Zn²⁺ || Cu²⁺ | Cu).',
                summary_points: [
                  'Ànode (−, esquerra): Zn(s) → Zn²⁺ + 2 e⁻ (oxidació, elèctrode perd massa).',
                  'Fil conductor extern: els e⁻ viatgen de l’ànode (Zn) cap al càtode (Cu).',
                  'Pont salí (KNO₃): NO₃⁻ migra cap a l’ànode; K⁺ migra cap al càtode (manté neutralitat elèctrica).',
                  'Càtode (+, dreta): Cu²⁺ + 2 e⁻ → Cu(s) (reducció, elèctrode guanya massa).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.5.5, p. 9 i p. 15',
              },
              {
                resource_id: 'VIS-QUI-2.5.5-CORR',
                title: 'Comparativa: pila convencional vs. pila de combustible vs. ànode de sacrifici',
                kind: 'table',
                description: 'Aplicacions electroquímiques del bloc 2.5.5.',
                didactic_purpose: 'Diferenciar els tres dispositius i les seves reaccions.',
                alt_text: 'Taula comparativa de pila galvànica, bateria recarregable, pila de combustible i protecció catòdica.',
                table_headers: ['Sistema', 'Subministrament de reactius', 'Tret distintiu'],
                table_rows: [
                  ['Pila galvànica primària', 'Reactius tancats a l’interior', 'S’esgota en consumir-se els reactius (no recarregable)'],
                  ['Bateria (secundària)', 'Reactius tancats reutilitzables', 'Recarregable fent electròlisi inversa'],
                  ['Pila de combustible (H₂/O₂)', 'Alimentació contínua externa d’H₂ i O₂', 'Genera electricitat contínuament amb aigua com a únic producte'],
                  ['Ànode de sacrifici', 'Metall més reductor (Zn o Mg) unit al Fe', 'El metall sacrificat s’oxida protegint catòdicament el ferro'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 2.5.5, p. 9',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-2.5.5-01',
                title: 'Descripció completa d’una pila Fe–Ag (2.5.5 · #1)',
                statement:
                  'Construïm una pila amb un elèctrode de Fe en Fe(NO₃)₂ 1 M (E° = −0,44 V) i un elèctrode d’Ag en AgNO₃ 1 M (E° = +0,80 V), units per un pont salí de KNO₃.\na) Indica quin metall és l’ànode i quin el càtode, la polaritat (+/−) i el sentit dels electrons.\nb) Quina funció té el pont salí i cap on migren els ions K⁺ i NO₃⁻?\nc) Escriu la notació abreujada de la pila i calcula E°_pila.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Identificar ànode, càtode, sentit d’electrons i paper del pont salí.',
                rule_id: 'QUI-B3-ELECTROQ',
                correct_answer:
                  'a) Ànode (−): Fe (s’oxida); Càtode (+): Ag (es redueix); electrons de Fe cap a Ag. b) Manté la neutralitat elèctrica tancant el circuit: NO₃⁻ cap a la semicel·la d’Fe (ànode) i K⁺ cap a la d’Ag (càtode). c) Fe(s) | Fe²⁺(aq, 1 M) || Ag⁺(aq, 1 M) | Ag(s); E° = +1,24 V.',
                step_by_step_solution: [
                  '1. E°(Ag⁺/Ag) = +0,80 V > E°(Fe²⁺/Fe) = −0,44 V → Ag és càtode (+) i Fe és ànode (−).',
                  '2. Els electrons surten de l’ànode (Fe) cap al càtode (Ag).',
                  '3. A l’ànode s’acumula càrrega + (Fe²⁺) → hi migren anions NO₃⁻; al càtode es consumeix Ag⁺ → hi migren cations K⁺.',
                  '4. E° = 0,80 − (−0,44) = +1,24 V.',
                ],
                rubric: ['Ànode/càtode i sentit d’electrons (0,35 p).', 'Funció i migració del pont salí (0,35 p).', 'Notació i E° = +1,24 V (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.5-02',
                title: 'Protecció catòdica amb ànode de sacrifici (2.5.5 · #2)',
                statement:
                  'Per evitar que una canonada subterrània de ferro (E°(Fe²⁺/Fe) = −0,44 V) s’oxidi, se li connecta un bloc de magnesi (E°(Mg²⁺/Mg) = −2,37 V) o de coure (E°(Cu²⁺/Cu) = +0,34 V). Quin dels dos metalls protegeix el ferro i per què?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Explicar la corrosió i la protecció catòdica.',
                rule_id: 'QUI-B3-ELECTROQ',
                correct_answer:
                  'El magnesi (Mg), perquè té un potencial de reducció molt més negatiu (−2,37 V < −0,44 V): s’oxida ell actuant com a ànode de sacrifici i converteix el ferro en càtode protegit. El coure (+0,34 V) faria el contrari i acceleraria la corrosió del ferro.',
                step_by_step_solution: [
                  '1. Per protegir el ferro, el metall connectat ha de tenir més tendència a oxidar-se (E° més negatiu).',
                  '2. Mg (−2,37 V) < Fe (−0,44 V) < Cu (+0,34 V).',
                ],
                rubric: ['Tria el Mg (0,4 p).', 'Justifica per E° més negatiu i paper d’ànode de sacrifici (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.5-03',
                title: 'Pila de combustible d’hidrogen-oxigen (2.5.5 · #3)',
                statement:
                  'Explica com funciona una pila de combustible d’H₂/O₂ (en medi àcid), escriu-ne les semireaccions a l’ànode i al càtode i indica un avantatge ambiental respecte a un motor de combustió fòssil.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Comprendre el funcionament de les piles de combustible.',
                rule_id: 'QUI-B3-ELECTROQ',
                correct_answer:
                  'Ànode (oxidació): H₂ → 2 H⁺ + 2 e⁻; Càtode (reducció): ½ O₂ + 2 H⁺ + 2 e⁻ → H₂O; Global: H₂ + ½ O₂ → H₂O. Avantatge: genera electricitat contínuament mentre s’alimentin els gasos i l’únic producte d’escapament és aigua (sense emissions de CO₂).',
                step_by_step_solution: [
                  '1. A l’ànode s’oxida l’H₂; al càtode es redueix l’O₂.',
                  '2. Producte net: només aigua pura.',
                ],
                rubric: ['Semireaccions i equació global (0,6 p).', 'Avantatge ambiental sense CO₂ (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-2.5.5-04',
                title: 'Variació de massa dels elèctrodes en una pila (2.5.5 · #4)',
                statement:
                  'Després de fer funcionar durant unes hores la pila Daniell Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s), què haurà passat amb la massa de la làmina de zinc, la massa de la làmina de coure i la intensitat del color blau (degut a Cu²⁺) de la semicel·la catòdica?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Relacionar les semireaccions d’una pila amb canvis observables.',
                rule_id: 'QUI-B3-ELECTROQ',
                correct_answer:
                  'La massa de la làmina de Zn disminueix (Zn(s) s’oxida passant a Zn²⁺ en dissolució), la massa de la làmina de Cu augmenta (Cu²⁺ es redueix dipositant-se com a Cu(s)) i el color blau s’atenua en disminuir [Cu²⁺].',
                step_by_step_solution: [
                  '1. Ànode: Zn(s) → Zn²⁺ + 2 e⁻ → pèrdua de massa.',
                  '2. Càtode: Cu²⁺ + 2 e⁻ → Cu(s) → guany de massa i reducció de [Cu²⁺].',
                ],
                rubric: ['Disminució massa Zn (0,35 p).', 'Augment massa Cu (0,35 p).', 'Atenuació del color blau (0,3 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-255-01',
              'CARD-QUI-255-02',
              'CARD-QUI-255-03',
              'CARD-QUI-255-04',
              'CARD-QUI-255-05',
            ],
            prerequisites: ['QUI-2.5.3', 'QUI-2.5.4'],
            related_subtopics: ['QUI-PRAC-2.6'],
            content_status: 'complete',
          },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // APARTAT 3. QUÍMICA ORGÀNICA (3.1 – 3.3)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    block_id: 'QUI-B4',
    subject: 'QUIMICA',
    order: 4,
    code: 'Apartat 3',
    title: 'Química orgànica: Isomeria, Reactivitat i Polímers',
    description:
      'Apartat oficial 3 (subapartats 3.1 a 3.3): grups funcionals i isomeria estructural/espacial, reconeixement de tipus de reaccions orgàniques i polímers.',
    verification_status: 'CONFIRMED_2027',
    section_kind: 'official_part',
    topics: [
      {
        topic_id: 'QUI-T3.1',
        block_id: 'QUI-B4',
        subject: 'QUIMICA',
        code: '3.1',
        title: 'Isomeria',
        description: 'Fórmules desenvolupades amb parells solitaris, grups funcionals, isomeria constitucional i estereoisomeria.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-3.1.1',
            topic_id: 'QUI-T3.1',
            block_id: 'QUI-B4',
            subject: 'QUIMICA',
            code: '3.1.1',
            title: 'Grups funcionals, fórmules desenvolupades i isomeria constitucional',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B4-GF-IDENT', 'QUI-B4-ISOM-ESTRUCT'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 3.1.1, p. 10 i Precisions p. 12',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Identificar els grups funcionals orgànics en molècules donades (incloent multifuncionals i biomolècules).',
              'Situar els parells solitaris als heteroàtoms (O, N, halògens) en les fórmules desenvolupades.',
              'Distingir i formular isòmers constitucionals de cadena, posició i funció.',
            ],
            key_concepts: [
              'Grups funcionals orgànics',
              'Parells no compartits en heteroàtoms',
              'Isomeria de cadena, posició i funció',
            ],
            theory_summary:
              'Els isòmers constitucionals (o estructurals) tenen la mateixa fórmula molecular però diferent connectivitat entre àtoms: poden variar en l’esquelet carbonat (cadena), en la ubicació del grup/insaturació (posició) o en el grup funcional (funció).',
            theory_sections: [
              {
                title: '1. Grups funcionals i parells no compartits en heteroàtoms (precisió p. 12)',
                body: 'Un grup funcional és un àtom o conjunt d’àtoms que confereix a la molècula orgànica la seva reactivitat característica. A les PAU 2027 és habitual identificar grups funcionals en molècules complexes o biomolècules (aminoàcids, sucres, fàrmacs):\n• Hidrocarburs insaturats: alquè (C=C), alquí (C≡C), aromàtic/fenil (anell benzènic).\n• Oxigenats: hidroxil/alcohol (–OH), èter (–O–), aldehid (–CHO), cetona (–CO–), àcid carboxílic (–COOH), èster (–COO–).\n• Nitrogenats i halogenats: amina (–NH₂, –NH–, –N<), amida (–CONH₂, –CONH–), nitril (–C≡N), halogenur (–F, –Cl, –Br, –I).\n\n⚠️ Requisit obligatori PAU 2027 (p. 12): En dibuixar fórmules desenvolupades (o de Lewis) de compostos orgànics, cal situar explícitament els parells d’electrons no compartits (solitaris) dels heteroàtoms:\n• Oxigen (2 enllaços): 2 parells solitaris.\n• Nitrogen (3 enllaços): 1 parell solitari.\n• Halògens F, Cl, Br, I (1 enllaç): 3 parells solitaris.',
              },
              {
                title: '2. Isomeria constitucional (o estructural)',
                body: 'Dos compostos són isòmers quan tenen la mateixa fórmula molecular però són substàncies diferents. En la isomeria constitucional difereixen en l’ordre d’enllaç (connectivitat) dels àtoms:\n1. Isomeria de cadena: varia la forma de l’esquelet carbonat (lineal vs. ramificat). Exemple (C₄H₁₀): butà (CH₃CH₂CH₂CH₃) i metilpropà (CH₃CH(CH₃)CH₃).\n2. Isomeria de posició: mateix esquelet i mateix grup funcional (o insaturació), però situats en un carboni diferent. Exemple (C₃H₈O): propan-1-ol (CH₃CH₂CH₂OH) i propan-2-ol (CH₃CH(OH)CH₃); o but-1-è i but-2-è.\n3. Isomeria de funció: mateixa fórmula molecular però grups funcionals diferents. Parelles clàssiques:\n   • Alcohol ↔ Èter (C₂H₆O): etanol (CH₃CH₂OH) i metoximetà (CH₃OCH₃).\n   • Aldehid ↔ Cetona (C₃H₆O): propanal (CH₃CH₂CHO) i propanona (CH₃COCH₃).\n   • Àcid carboxílic ↔ Èster (C₃H₆O₂): àcid propanoic (CH₃CH₂COOH) i etanoat de metil (CH₃COOCH₃).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-3.1.1-ISOM',
                title: 'Tipus d’isomeria constitucional amb exemples de referència',
                kind: 'table',
                description: 'Comparació de cadena, posició i funció.',
                didactic_purpose: 'Classificar sense dubtes qualsevol parella d’isòmers estructurals.',
                alt_text: 'Taula amb els tres tipus d’isomeria constitucional (cadena, posició, funció), què canvia i exemples amb fórmula molecular.',
                table_headers: ['Tipus d’isomeria', 'Què canvia?', 'Parella d’exemple', 'Fórmula comuna'],
                table_rows: [
                  ['De cadena', 'Estructura de la cadena carbonada (ramificació)', 'Butà vs. Metilpropà', 'C₄H₁₀'],
                  ['De posició', 'Posició del grup funcional o doble/triple enllaç', 'Propan-1-ol vs. Propan-2-ol', 'C₃H₈O'],
                  ['De funció', 'Grup funcional diferent', 'Propanal vs. Propanona / Etanol vs. Dimetilèter', 'C₃H₆O / C₂H₆O'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 3.1.1, p. 10',
              },
              {
                resource_id: 'VIS-QUI-3.1.1-HET',
                title: 'Parells solitaris obligatoris en heteroàtoms orgànics',
                kind: 'schema',
                description: 'Regla ràpida per completar estructures desenvolupades.',
                didactic_purpose: 'Regla ràpida per completar estructures desenvolupades.',
                alt_text: 'Esquema visual: Parells solitaris obligatoris en heteroàtoms orgànics.',
                summary_points: [
                  'Carboni (C): 4 enllaços, 0 parells solitaris. Hidrogen (H): 1 enllaç, 0 parells solitaris.',
                  'Nitrogen (N): 3 enllaços + 1 parell solitari (ex: –NH₂, –C≡N).',
                  'Oxigen (O): 2 enllaços + 2 parells solitaris (ex: –OH, –O–, =O).',
                  'Halògens (F, Cl, Br, I): 1 enllaç + 3 parells solitaris.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 3.1.1, p. 12',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-3.1.1-01',
                title: 'Identificació de grups funcionals en una molècula multifuncional (3.1.1 · #1)',
                statement:
                  'L’aspartam té l’estructura següent: HOOC–CH₂–CH(NH₂)–CO–NH–CH(CH₂–C₆H₅)–COOCH₃.\nIdentifica tots els grups funcionals presents en aquesta molècula (recorda diferenciar amina d’amida i àcid carboxílic d’èster).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Identificar grups funcionals en molècules multifuncionals.',
                rule_id: 'QUI-B4-GF-IDENT',
                correct_answer:
                  'Àcid carboxílic (–COOH), amina primària (–NH₂), amida (–CONH–), anell aromàtic / fenil (–C₆H₅) i èster (–COOCH₃).',
                step_by_step_solution: [
                  '1. HOOC– a l’esquerra: àcid carboxílic.',
                  '2. –NH₂ unit a un CH: amina.',
                  '3. –CO–NH– al mig: enllaç amida (no és cetona + amina per separat!).',
                  '4. –C₆H₅: grup fenil (aromàtic); –COOCH₃ a la dreta: èster.',
                ],
                rubric: ['0,2 punts per cada grup funcional identificat sense confondre amida amb cetona/amina.'],
              },
              {
                exercise_id: 'EX-QUI-3.1.1-02',
                title: 'Classificació de parelles d’isòmers constitucionals (3.1.1 · #2)',
                statement:
                  'Classifica el tipus d’isomeria que presenten les parelles següents:\na) CH₃–CH₂–CH₂–CHO i CH₃–CO–CH₂–CH₃\nb) CH₃–CH₂–CH₂–CH₂–OH i CH₃–CH(CH₃)–CH₂–OH\nc) CH₃–CH₂–CH₂–Cl i CH₃–CHCl–CH₃',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Distingir isomeria de cadena, posició i funció.',
                rule_id: 'QUI-B4-ISOM-ESTRUCT',
                correct_answer:
                  'a) Isomeria de funció (butanal és aldehid i butanona és cetona; C₄H₈O). b) Isomeria de cadena (butan-1-ol lineal vs. 2-metilpropan-1-ol ramificat; C₄H₁₀O). c) Isomeria de posició (1-cloropropà vs. 2-cloropropà; C₃H₇Cl).',
                step_by_step_solution: [
                  '1. a) Canvia el grup funcional (–CHO vs. –CO–) → funció.',
                  '2. b) Mateix –OH al C1, canvia l’esquelet (lineal vs. ramificat) → cadena.',
                  '3. c) Mateix esquelet de 3 C, canvia la posició del Cl (C1 vs. C2) → posició.',
                ],
                rubric: ['0,33 p per cada parella classificada i justificada.'],
              },
              {
                exercise_id: 'EX-QUI-3.1.1-03',
                title: 'Formulació d’isòmers de C₄H₈O₂ (3.1.1 · #3)',
                statement:
                  'Escriu la fórmula semidesenvolupada i el nom IUPAC de:\na) Un àcid carboxílic de fórmula C₄H₈O₂.\nb) Dos èsters isòmers seus de fórmula C₄H₈O₂.\nc) Quin tipus d’isomeria hi ha entre els dos èsters i entre un èster i l’àcid?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Formular isòmers de posició/cadena i de funció.',
                rule_id: 'QUI-B4-ISOM-ESTRUCT',
                correct_answer:
                  'a) Àcid butanoic (CH₃CH₂CH₂COOH). b) Etanoat d’etil (CH₃COOCH₂CH₃) i propanoat de metil (CH₃CH₂COOCH₃). c) Entre els dos èsters hi ha isomeria de posició/cadena (distribució de C a cada banda del grup –COO–); entre l’àcid i l’èster hi ha isomeria de funció.',
                step_by_step_solution: [
                  '1. Àcid de 4 C: CH₃CH₂CH₂COOH.',
                  '2. Èsters de 4 C: CH₃COOCH₂CH₃, CH₃CH₂COOCH₃ (o HCOOCH₂CH₂CH₃).',
                  '3. Àcid vs. èster → grups diferents → funció.',
                ],
                rubric: ['Àcid correcte (0,3 p).', 'Dos èsters correctes (0,4 p).', 'Tipus d’isomeria (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-3.1.1-04',
                title: 'Fórmula desenvolupada amb parells solitaris (3.1.1 · #4)',
                statement:
                  'Descriu o dibuixa la fórmula desenvolupada completa de l’etanamida (CH₃–CO–NH₂), indicant tots els enllaços i el nombre exacte de parells d’electrons no compartits a cada heteroàtom.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Situar els parells solitaris als heteroàtoms en fórmules desenvolupades.',
                rule_id: 'QUI-B4-GF-IDENT',
                correct_answer:
                  'El C del metil unit a 3 H i al C carbonílic; el C carbonílic unit per doble enllaç a l’O (que té 2 parells solitaris) i per enllaç simple al N; el N unit a 2 H i té 1 parell solitari.',
                step_by_step_solution: [
                  '1. O del grup C=O forma 2 enllaços → 2 parells no compartits.',
                  '2. N del grup –NH₂ forma 3 enllaços → 1 parell no compartit.',
                ],
                rubric: ['Tots els enllaços correctes (0,4 p).', '2 parells a l’O i 1 parell al N (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-311-01',
              'CARD-QUI-311-02',
              'CARD-QUI-311-03',
              'CARD-QUI-311-04',
              'CARD-QUI-311-05',
            ],
            prerequisites: ['QUI-1.4.3', 'QUI-F.2.1'],
            related_subtopics: ['QUI-3.1.2'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-3.1.2',
            topic_id: 'QUI-T3.1',
            block_id: 'QUI-B4',
            subject: 'QUIMICA',
            code: '3.1.2',
            title: 'Estereoisomeria geomètrica (cis/trans) i òptica (centres quirals)',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B4-ISOM-GEOM', 'QUI-B4-ISOM-OPT'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 3.1.2, p. 10 i Precisions pp. 12–13',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Identificar i dibuixar isòmers geomètrics cis/trans en alquens.',
              'Identificar carbonis asimètrics (estereocentres) i explicar les propietats dels enantiòmers (activitat òptica i reactivitat en entorns quirals).',
              'Recordar que no es demanarà dibuixar en perspectiva R/S ni usar models 3D avaluables.',
            ],
            key_concepts: [
              'Isomeria geomètrica cis/trans (C=C amb substituents diferents a cada C)',
              'Centre quiral / carboni asimètric (4 substituents diferents)',
              'Enantiòmers i activitat òptica',
            ],
            theory_summary:
              'Els estereoisòmers tenen la mateixa connectivitat però diferent orientació espacial. En alquens apareix isomeria cis/trans quan cada carboni del doble enllaç té dos substituents diferents. La quiralitat apareix en carbonis tetraèdrics amb quatre substituents diferents.',
            theory_sections: [
              {
                title: '1. Isomeria geomètrica (cis / trans) en alquens',
                body: 'A diferència d’un enllaç simple C–C (que gira lliurement), el doble enllaç C=C és rígid i impedeix la rotació. Això origina isòmers geomètrics si i només si CADA UN dels dos carbonis del doble enllaç està unit a dos grups diferents (A ≠ B i D ≠ E en A(B)C=C(D)E):\n• Isòmer cis: els dos substituents iguals (o les dues cadenes principals / dos H) estan al MATEIX costat del pla del doble enllaç.\n• Isòmer trans: estan a COSTATS OPOSATS del doble enllaç.\n\n⚠️ Si un dels dos carbonis del doble enllaç té dos substituents idèntics (p. ex. CH₂=CH–CH₃ o (CH₃)₂C=CH–CH₃), NO hi ha isomeria geomètrica!',
              },
              {
                title: '2. Isomeria òptica: carboni asimètric (centre quiral) i enantiòmers',
                body: 'Una molècula és quiral quan no és superposable amb la seva imatge especular (com la mà dreta i la mà esquerra). En química orgànica, això ocorre quan un carboni sp³ (tetraèdric, 4 enllaços simples) està unit a QUATRE àtoms o grups d’àtoms DIFERENTS: s’anomena carboni asimètric o centre quiral (C*).\n\n• Enantiòmers: parella d’estereoisòmers que són imatges especulars no superposables l’un de l’altre.\n• Propietats dels enantiòmers:\n  – Tenen idèntiques propietats físiques aquirals (punt de fusió, d’ebullició, solubilitat en aigua, densitat).\n  – Difereixen en l’activitat òptica: desvien el pla de la llum polaritzada el mateix angle però en sentits oposats (dextrogir + vs. levogir −). Una mescla equimolar (50:50) de tots dos s’anomena mescla racèmica i és òpticament inactiva.\n  – Difereixen en la seva interacció/reactivitat en entorns quirals (com els receptors i enzims biològics, fet crucial en farmacologia!).',
              },
              {
                title: '3. Precisions oficials PAU 2027 (SRC-QUI-01, pp. 12–13)',
                body: 'No es demanarà nomenclatura R/S (Cahn-Ingold-Prelog), ni dibuixar estructures en perspectiva 3D amb falques i línies discontínues, ni usar models 3D avaluables.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-3.1.2-COMP',
                title: 'Estereoisomeria geomètrica vs. òptica',
                kind: 'table',
                description: 'Requisits estructurals i propietats diferencials.',
                didactic_purpose: 'Comprovar ràpidament si una molècula té isòmers cis/trans o enantiòmers.',
                alt_text: 'Taula comparativa entre isomeria geomètrica cis/trans i isomeria òptica (enantiòmers).',
                table_headers: ['Tipus', 'Requisit estructural', 'Exemple sense isomeria', 'Exemple amb isomeria'],
                table_rows: [
                  ['Geomètrica (cis/trans)', 'Doble enllaç C=C amb 2 grups diferents a cada C', 'But-1-è (CH₂=CH–CH₂CH₃)', 'But-2-è (CH₃–CH=CH–CH₃)'],
                  ['Òptica (enantiòmers)', 'Carboni tetraèdric (C*) amb 4 grups diferents', 'Propan-2-ol (dos –CH₃ iguals)', 'Butan-2-ol (H, OH, CH₃, CH₂CH₃)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 3.1.2, p. 10 i pp. 12–13',
              },
              {
                resource_id: 'VIS-QUI-3.1.2-ENAN',
                title: 'Propietats dels enantiòmers',
                kind: 'schema',
                description: 'Quan són idèntics i quan es distingeixen.',
                didactic_purpose: 'Quan són idèntics i quan es distingeixen.',
                alt_text: 'Esquema visual: Propietats dels enantiòmers.',
                summary_points: [
                  'Idèntics en: punt d’ebullició, punt de fusió, massa molar, solubilitat en dissolvents aquirals.',
                  'Diferents en: sentit de gir del pla de la llum polaritzada (+ / −) i activitat biològica/farmacològica (interacció amb enzims o receptors quirals).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 3.1.2, p. 10',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-3.1.2-01',
                title: 'Detecció d’isomeria cis/trans en alquens (3.1.2 · #1)',
                statement:
                  'Indica quins dels alquens següents presenten isomeria geomètrica (cis/trans) i dibuixa (o descriu) els dos isòmers per a aquells que en tinguin:\na) Pent-1-è\nb) Pent-2-è\nc) 2-metilbut-2-è',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar isòmers geomètrics cis/trans en alquens.',
                rule_id: 'QUI-B4-ISOM-GEOM',
                correct_answer:
                  'Només b) pent-2-è (CH₃–CH=CH–CH₂CH₃): el C2 té H i CH₃, i el C3 té H i CH₂CH₃. Cis-pent-2-è: tots dos H al mateix costat; trans-pent-2-è: els H a costats oposats. En a) el C1 té dos H; en c) el C2 té dos grups –CH₃.',
                step_by_step_solution: [
                  '1. Pent-1-è (CH₂=CH–...): C1 té dos H iguals → NO.',
                  '2. Pent-2-è (CH₃CH=CHCH₂CH₃): ambdós C del C=C tenen grups diferents → SÍ (cis i trans).',
                  '3. 2-metilbut-2-è ((CH₃)₂C=CHCH₃): C2 té dos metils iguals → NO.',
                ],
                rubric: ['Descarta a) i c) justificant grups iguals (0,5 p).', 'Identifica i formula cis/trans-pent-2-è (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-3.1.2-02',
                title: 'Localització de centres quirals en compostos i biomolècules (3.1.2 · #2)',
                statement:
                  'Assenyala quin o quins àtoms de carboni són asimètrics (centres quirals) en les molècules següents:\na) Àcid làctic: CH₃–CH(OH)–COOH\nb) Glicina: H₂N–CH₂–COOH\nc) Alanina: CH₃–CH(NH₂)–COOH',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar carbonis asimètrics (estereocentres).',
                rule_id: 'QUI-B4-ISOM-OPT',
                correct_answer:
                  'a) El C2 de l’àcid làctic (unit a –H, –OH, –CH₃ i –COOH). b) La glicina NO té cap carboni asimètric (el C2 té dos H iguals). c) El C2 de l’alanina (unit a –H, –NH₂, –CH₃ i –COOH).',
                step_by_step_solution: [
                  '1. Un C* ha de tenir 4 enllaços simples (sp³) a 4 grups diferents.',
                  '2. Els grups –CH₃, –CH₂– i –COOH (doble enllaç) mai poden ser centres quirals.',
                ],
                rubric: ['Identifica C2 a làctic i alanina (0,6 p).', 'Justifica absència en glicina (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-3.1.2-03',
                title: 'Propietats dels enantiòmers en farmacologia (3.1.2 · #3)',
                statement:
                  'Dos enantiòmers d’un fàrmac tenen exactament el mateix punt de fusió i la mateixa solubilitat en aigua, però només un d’ells té efecte terapèutic mentre que l’altre és inactiu. Explica per què tenen idèntiques propietats físiques però diferent activitat biològica, i indica com es poden distingir al laboratori.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Explicar les propietats dels enantiòmers (activitat òptica i entorns quirals).',
                rule_id: 'QUI-B4-ISOM-OPT',
                correct_answer:
                  'Les propietats físiques en medis aquirals són idèntiques perquè tenen les mateixes distàncies i forces intermoleculars. En l’organisme, els receptors i enzims estan formats per L-aminoàcids quirals, de manera que només un enantiòmer encaixa correctament. Al laboratori es distingeixen amb un polarímetre perquè desvien la llum polaritzada en sentits oposats.',
                step_by_step_solution: [
                  '1. Propietats aquirals idèntiques.',
                  '2. Interacció quiral receptor-fàrmac (analogia mà-guant).',
                  '3. Distinció instrumental per activitat òptica (llum polaritzada).',
                ],
                rubric: ['Propietats aquirals iguals (0,3 p).', 'Receptors quirals biològics (0,4 p).', 'Llum polaritzada (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-3.1.2-04',
                title: 'Butan-1-ol vs. butan-2-ol: isomeria constitucional i òptica (3.1.2 · #4)',
                statement:
                  'Comparant el butan-1-ol (CH₃CH₂CH₂CH₂OH) i el butan-2-ol (CH₃CH(OH)CH₂CH₃):\na) Quin tipus d’isomeria hi ha entre tots dos compostos?\nb) Quin dels dos presenta isomeria òptica (enantiòmers) i per què?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Combinar isomeria constitucional i estereoisomeria.',
                rule_id: 'QUI-B4-ISOM-OPT',
                correct_answer:
                  'a) Isomeria constitucional de posició (el grup –OH canvia de C1 a C2). b) El butan-2-ol presenta isomeria òptica perquè el seu C2 és un carboni asimètric unit a quatre grups diferents (–H, –OH, –CH₃ i –CH₂CH₃).',
                step_by_step_solution: [
                  '1. Mateixa fórmula C₄H₁₀O, diferent posició d’–OH → posició.',
                  '2. Al butan-1-ol tots els carbonis tenen com a mínim 2 H iguals; al butan-2-ol el C2 té 4 substituents diferents.',
                ],
                rubric: ['Isomeria de posició (0,4 p).', 'Butan-2-ol amb 4 substituents del C2 (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-312-01',
              'CARD-QUI-312-02',
              'CARD-QUI-312-03',
              'CARD-QUI-312-04',
              'CARD-QUI-312-05',
            ],
            prerequisites: ['QUI-3.1.1'],
            related_subtopics: ['QUI-3.2.2'],
            content_status: 'complete',
          },
        ],
      },
      {
        topic_id: 'QUI-T3.2',
        block_id: 'QUI-B4',
        subject: 'QUIMICA',
        code: '3.2',
        title: 'Reactivitat orgànica',
        description: 'Reconeixement de tipus de reaccions orgàniques a partir d’una equació donada (predicció de productes exclosa).',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-3.2.1',
            topic_id: 'QUI-T3.2',
            block_id: 'QUI-B4',
            subject: 'QUIMICA',
            code: '3.2.1',
            title: 'Propietats químiques específiques de les funcions orgàniques',
            verification_status: 'EXCLUDED_2027',
            is_excluded: true,
            exclusion_note: 'Apartat situat explícitament a la columna NO AVALUABLES en les PAU-2027 (SRC-QUI-01, p. 10).',
            rule_ids: ['QUI-B4-REACT-PRODUCTOS-EXCL'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 3.2.1 (columna NO AVALUABLES), p. 10',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: ['Contingut NO AVALUABLE a les PAU 2027.'],
            key_concepts: [],
            theory_summary: 'Apartat marcat com a NO AVALUABLE en les PAU 2027.',
            theory_sections: [],
            visual_resources: [],
            practice_exercises: [],
            flashcard_ids: [],
            prerequisites: [],
            related_subtopics: [],
            content_status: 'structured',
          },
          {
            subtopic_id: 'QUI-3.2.2',
            topic_id: 'QUI-T3.2',
            block_id: 'QUI-B4',
            subject: 'QUIMICA',
            code: '3.2.2',
            title: 'Reconeixement dels principals tipus de reaccions orgàniques',
            verification_status: 'CONFIRMED_2027',
            scope_condition: 'depth_unspecified',
            rule_ids: ['QUI-B4-REACT-TIPO'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 3.2.2, p. 10 i Precisions p. 13',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Reconèixer a partir d’una reacció donada si és de substitució, addició, eliminació, condensació (esterificació/amida), hidròlisi (èsters/amides) o àcid-base orgànica.',
              'Recordar que NO es demana predir productes (ni regles de Markovnikov o Zaitsev).',
            ],
            key_concepts: [
              'Substitució (p. ex. halogenació d’alcans)',
              'Addició (sense regla de Markovnikov)',
              'Eliminació (sense regla de Zaitsev)',
              'Condensació i hidròlisi d’èsters i amides',
              'Àcid-base (àcids carboxílics, fenols i amines)',
            ],
            theory_summary:
              'A les PAU 2027 només s’exigeix identificar el tipus de reacció a partir d’una equació química proporcionada (no predir productes). Les sis famílies oficials són: substitució, addició, eliminació, condensació, hidròlisi i àcid-base (carboxílics, fenols, amines).',
            theory_sections: [
              {
                title: '1. Abast oficial PAU 2027: reconèixer tipus, NO predir productes (p. 10 i p. 13)',
                body: 'A les PAU 2027 NO es demana predir el producte majoritari d’una reacció orgànica ni aplicar les regles de Markovnikov o Zaitsev. L’objectiu és reconèixer i classificar una reacció orgànica a partir de l’equació química donada.',
              },
              {
                title: '2. Els sis tipus oficials de reaccions orgàniques',
                body: '1. Substitució: un àtom o grup (com –H o –Cl) se substitueix per un altre sense canviar el nombre d’enllaços múltiples (p. ex. CH₄ + Cl₂ → CH₃Cl + HCl; o CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻).\n2. Addició: dues molècules s’uneixen trencant un enllaç múltiple (C=C o C≡C) per donar un sol producte més saturat (p. ex. CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br; o hidrogenació amb H₂).\n3. Eliminació: d’una molècula saturada se n’extreuen dos àtoms o grups veïns formant un enllaç múltiple (C=C) i una molècula petita com H₂O o HBr (p. ex. CH₃CH₂OH → CH₂=CH₂ + H₂O).\n4. Condensació: dues molècules orgàniques s’uneixen formant un enllaç nou amb alliberament d’una molècula petita (habitualment H₂O). Exemples clau: esterificació (àcid carboxílic + alcohol → èster + H₂O) i formació d’amides (àcid + amina → amida + H₂O).\n5. Hidròlisi: és la reacció inversa a la condensació! Trencament d’un enllaç (èster o amida) per acció de l’aigua (en medi àcid o bàsic/saponificació) regenerant l’àcid (o sal) i l’alcohol/amina.\n6. Àcid-base orgànica: transferència de protons en compostos orgànics: àcids carboxílics (R–COOH) i fenols (Ar–OH) cedeixen H⁺ a bases (NaOH → R–COO⁻ Na⁺ + H₂O); les amines (R–NH₂) accepten H⁺ d’àcids (HCl → R–NH₃⁺ Cl⁻).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-3.2.2-TIPUS',
                title: 'Clau visual per reconèixer els 6 tipus de reaccions orgàniques',
                kind: 'table',
                description: 'Patró estructural i exemple representatiu de cada família.',
                didactic_purpose: 'Classificar qualsevol equació donada a l’examen d’un cop d’ull.',
                alt_text: 'Taula amb les sis famílies de reaccions orgàniques (substitució, addició, eliminació, condensació, hidròlisi, àcid-base), patró i exemple.',
                table_headers: ['Tipus de reacció', 'Com es reconeix a l’equació?', 'Exemple'],
                table_rows: [
                  ['Substitució', 'Un grup entra al lloc d’un altre; mateix grau d’insaturació', 'CH₃CH₃ + Cl₂ → CH₃CH₂Cl + HCl'],
                  ['Addició', 'Desapareix un doble/triple enllaç (2 reactius → 1 producte)', 'CH₂=CH₂ + H₂ → CH₃–CH₃'],
                  ['Eliminació', 'Apareix un doble enllaç i surt H₂O o HX', 'CH₃CH₂OH → CH₂=CH₂ + H₂O'],
                  ['Condensació', 'Dues molècules s’uneixen alliberant H₂O (èster o amida)', 'CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O'],
                  ['Hidròlisi', 'L’aigua (o NaOH aquós) trenca un èster o una amida', 'CH₃COOCH₃ + H₂O → CH₃COOH + CH₃OH'],
                  ['Àcid-base', 'Transferència de H⁺ amb –COOH, fenol o –NH₂', 'CH₃NH₂ + HCl → CH₃NH₃⁺ Cl⁻'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 3.2.2, p. 10 i p. 13',
              },
              {
                resource_id: 'VIS-QUI-3.2.2-REV',
                title: 'Parelles inverses a recordar',
                kind: 'schema',
                description: 'Simetria entre addició/eliminació i condensació/hidròlisi.',
                didactic_purpose: 'Simetria entre addició/eliminació i condensació/hidròlisi.',
                alt_text: 'Esquema visual: Parelles inverses a recordar.',
                summary_points: [
                  'Addició (C=C → C–C)  ↔  Eliminació (C–C → C=C).',
                  'Condensació / Esterificació (Àcid + Alcohol → Èster + H₂O)  ↔  Hidròlisi (Èster + H₂O → Àcid + Alcohol).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 3.2.2, p. 10',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-3.2.2-01',
                title: 'Classificació de quatre equacions orgàniques (3.2.2 · #1)',
                statement:
                  'Classifica les reaccions següents en substitució, addició, eliminació, condensació, hidròlisi o àcid-base:\na) CH₃–CH=CH₂ + Br₂ → CH₃–CHBr–CH₂Br\nb) CH₃–CH₂–Br + NaOH(aq) → CH₃–CH₂–OH + NaBr\nc) CH₃–COOH + CH₃–CH₂–OH ⇌ CH₃–COO–CH₂–CH₃ + H₂O\nd) CH₃–CH₂–CH₂–OH → CH₃–CH=CH₂ + H₂O',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Reconèixer el tipus de reacció a partir d’una equació donada.',
                rule_id: 'QUI-B4-REACT-TIPO',
                correct_answer:
                  'a) Addició (desapareix el doble enllaç C=C en incorporar Br₂). b) Substitució (–OH substitueix –Br). c) Condensació / esterificació (es forma un èster alliberant H₂O). d) Eliminació (s’elimina H₂O formant un doble enllaç C=C).',
                step_by_step_solution: [
                  '1. a) C=C → C–C amb incorporació de Br₂ → addició.',
                  '2. b) –Br reemplaçat per –OH → substitució.',
                  '3. c) Àcid + alcohol → èster + H₂O → condensació.',
                  '4. d) Alcohol → alquè + H₂O → eliminació.',
                ],
                rubric: ['0,25 punts per cada reacció classificada correctament.'],
              },
              {
                exercise_id: 'EX-QUI-3.2.2-02',
                title: 'Reaccions àcid-base en amines i àcids carboxílics (3.2.2 · #2)',
                statement:
                  'Explica el caràcter àcid o bàsic de Brønsted-Lowry de les espècies orgàniques implicades en:\na) CH₃CH₂COOH(aq) + NaOH(aq) → CH₃CH₂COO⁻Na⁺(aq) + H₂O(l)\nb) CH₃CH₂NH₂(aq) + HCl(aq) → CH₃CH₂NH₃⁺Cl⁻(aq)',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Reconèixer reaccions àcid-base orgàniques.',
                rule_id: 'QUI-B4-REACT-TIPO',
                correct_answer:
                  'a) L’àcid propanoic (–COOH) actua com a àcid cedint el protó de l’OH a l’OH⁻. b) L’etilamina (–NH₂) actua com a base acceptant un protó H⁺ de l’HCl gràcies al parell solitari del nitrogen.',
                step_by_step_solution: [
                  '1. Grup –COOH: allibera H⁺ formant l’anió carboxilat –COO⁻.',
                  '2. Grup –NH₂: capta H⁺ formant el catió amoni substituït –NH₃⁺.',
                ],
                rubric: ['Explica comportament àcid de –COOH (0,5 p).', 'Explica comportament bàsic d’–NH₂ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-3.2.2-03',
                title: 'Hidròlisi d’una amida i d’un èster (3.2.2 · #3)',
                statement:
                  'Donada la reacció: CH₃–CO–NH–CH₃ + H₂O → CH₃–COOH + CH₃–NH₂.\nQuin tipus de reacció és i quins grups funcionals s’han trencat i format?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Reconèixer reaccions d’hidròlisi d’amides i èsters.',
                rule_id: 'QUI-B4-REACT-TIPO',
                correct_answer:
                  'És una reacció d’hidròlisi. S’ha trencat el grup funcional amida (–CONH–) per acció de l’aigua, formant un àcid carboxílic (àcid etanoic) i una amina (metilamina).',
                step_by_step_solution: [
                  '1. L’aigua trenca l’enllaç amida → hidròlisi.',
                  '2. Productes: –COOH i –NH₂.',
                ],
                rubric: ['Identifica hidròlisi (0,5 p).', 'Identifica amida → àcid carboxílic + amina (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-3.2.2-04',
                title: 'Substitució vs. addició en compostos halogenats (3.2.2 · #4)',
                statement:
                  'Compara les dues equacions següents i explica per què una és de substitució i l’altra d’addició:\n(1) CH₄ + Cl₂ → CH₃Cl + HCl\n(2) CH₂=CH₂ + Cl₂ → CH₂Cl–CH₂Cl',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Diferenciar substitució d’addició.',
                rule_id: 'QUI-B4-REACT-TIPO',
                correct_answer:
                  '(1) És substitució perquè un àtom de Cl reemplaça un H del metà i apareix HCl com a subproducte, mantenint-se tots els enllaços simples. (2) És addició perquè els dos àtoms de Cl s’incorporen als carbonis trencant el doble enllaç C=C sense cap subproducte.',
                step_by_step_solution: [
                  '1. (1) Un àtom entra, un altre surt (HCl) → substitució.',
                  '2. (2) Trencament de C=C per incorporar tots dos àtoms de Cl₂ → addició.',
                ],
                rubric: ['Justifica (1) com a substitució (0,5 p).', 'Justifica (2) com a addició (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-322-01',
              'CARD-QUI-322-02',
              'CARD-QUI-322-03',
              'CARD-QUI-322-04',
              'CARD-QUI-322-05',
            ],
            prerequisites: ['QUI-3.1.1'],
            related_subtopics: ['QUI-3.3.1'],
            content_status: 'complete',
          },
        ],
      },
      {
        topic_id: 'QUI-T3.3',
        block_id: 'QUI-B4',
        subject: 'QUIMICA',
        code: '3.3',
        title: 'Polímers',
        description: 'Formació de polímers per addició i condensació, unitat repetitiva i classificació.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-3.3.1',
            topic_id: 'QUI-T3.3',
            block_id: 'QUI-B4',
            subject: 'QUIMICA',
            code: '3.3.1',
            title: 'Polimerització per addició i condensació; unitat repetitiva i propietats',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B4-POLIM-TIPO'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 3.3.1, p. 10 i Precisions p. 13',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Representar un polímer mitjançant la seva unitat repetitiva i deduir el monòmer a partir del polímer (i viceversa).',
              'Distingir polimerització per addició (sense subproducte) de condensació (amb subproducte, p. ex. H₂O, niló / polièsters).',
              'Diferenciar termoplàstics, termoestables i elastòmers (reticulació vs. no reticulació).',
            ],
            key_concepts: [
              'Unitat repetitiva i monòmers',
              'Addició vs. condensació',
              'Niló i poliamides (exemple confirmat de condensació entre diàcid i diamina)',
              'Termoplàstics, termoestables i elastòmers',
            ],
            theory_summary:
              'Un polímer és una macromolècula formada per repetició d’unitats petites (monòmers). En la polimerització per addició els monòmers (sovint amb doble enllaç C=C) s’uneixen sense perdre àtoms; en la condensació s’allibera una molècula petita (com H₂O) en formar èsters o amides (p. ex. el niló per condensació entre un diàcid carboxílic i una diamina, p. 13).',
            theory_sections: [
              {
                title: '1. Monòmers, unitat repetitiva i els dos tipus de polimerització',
                body: 'Un polímer és una macromolècula formada per la unió covalent de centenars o milers d’unitats petites anomenades monòmers. La unitat repetitiva (escrita entre claudàtors amb subíndex n, –[ ... ]_n–) mostra el fragment mínim que es repeteix al llarg de la cadena.\n\nDistingim dos grans mecanismes:\n• Polimerització per addició: els monòmers contenen un doble enllaç C=C (alquens o derivats vinílics CH₂=CH–X). En obrir-se el doble enllaç s’uneixen en cadena SENSE perdre cap àtom ni generar cap subproducte.\n  Exemple: n CH₂=CH₂ (etè) → –[CH₂–CH₂]_n– (polietilè, PE); n CH₂=CHCl → –[CH₂–CHCl]_n– (PVC).\n  Truc per trobar el monòmer des del polímer d’addició: agafa dos carbonis consecutius de la cadena principal i restaura el doble enllaç C=C!\n• Polimerització per condensació: els monòmers tenen almenys dos grups funcionals reactius (diàcids, diols, diamines) i s’uneixen eliminant una molècula petita (habitualment H₂O).\n  – Polièsters: diàcid carboxílic + diol → enllaç èster (–COO–) + H₂O.\n  – Poliamides (niló, exemple confirmat a SRC-QUI-01 p. 13): diàcid carboxílic (HOOC–R–COOH) + diamina (H₂N–R’–NH₂) → enllaç amida (–CO–NH–) + H₂O.',
              },
              {
                title: '2. Termoplàstics, termoestables i elastòmers (reticulació)',
                body: 'Les propietats tèrmiques i mecàniques d’un polímer depenen de si les cadenes estan soltes o unides entre si per enllaços covalents transversals (reticulació):\n• Termoplàstics (p. ex. polietilè, PVC, niló): cadenes lineals o ramificades SENSE reticulació covalent, unides només per forces intermoleculars. En escalfar-se s’estoven i es poden fondre i remodelar repetidament.\n• Termoestables (p. ex. baquelita, resines epoxi): cadenes fortament reticulades formando una xarxa tridimensional rígida d’enllaços covalents. Un cop modelats, NO es fonen en escalfar-se (si s’escalfen massa es carbonitzen).\n• Elastòmers (p. ex. cautxú vulcanitzat): cadenes llargues amb un grau baix i controlat de reticulació covalent que actua com a «molles», permetent estirar el material i recuperar la forma original en deixar d’estirar.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-3.3.1-POL',
                title: 'Addició vs. Condensació en polimerització',
                kind: 'table',
                description: 'Comparació de monòmers, subproductes i exemples PAU.',
                didactic_purpose: 'Identificar el mecanisme de polimerització i deduir monòmers o unitats repetitives.',
                alt_text: 'Taula comparativa entre polimerització per addició i per condensació.',
                table_headers: ['Característica', 'Polimerització per addició', 'Polimerització per condensació'],
                table_rows: [
                  ['Requisit del monòmer', 'Doble enllaç C=C', 'Dos grups funcionals reactius (–COOH, –OH, –NH₂)'],
                  ['Subproducte (p. ex. H₂O)', 'Cap (tots els àtoms queden al polímer)', 'Sí (normalment H₂O)'],
                  ['Enllaç format a la cadena', 'C–C simple', 'Èster (–COO–) o Amida (–CO–NH–)'],
                  ['Exemples clau', 'Polietilè, polipropilè, PVC, poliestirè', 'Polièsters (PET), Poliamides (niló)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 3.3.1, p. 10 i p. 13',
              },
              {
                resource_id: 'VIS-QUI-3.3.1-TERM',
                title: 'Comportament tèrmic i mecànic segons la reticulació',
                kind: 'schema',
                description: 'Relació estructura–propietats en polímers.',
                didactic_purpose: 'Relació estructura–propietats en polímers.',
                alt_text: 'Esquema visual: Comportament tèrmic i mecànic segons la reticulació.',
                summary_points: [
                  'Sense reticulació (només forces intermoleculars) → Termoplàstic (fonible i reciclable tèrmicament).',
                  'Reticulació covalent lleugera (pocs ponts entre cadenes) → Elastòmer (elàstic i reversible).',
                  'Reticulació covalent molt densa (xarxa 3D rígida) → Termoestable (no fonible, rígid).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 3.3.1, p. 10',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-3.3.1-01',
                title: 'Deducció del monòmer a partir de la unitat repetitiva (3.3.1 · #1)',
                statement:
                  'Donades les unitats repetitives següents:\na) –[CH₂–CH(CH₃)]_n– (polipropilè)\nb) –[CO–(CH₂)₄–CO–NH–(CH₂)₆–NH]_n– (un niló)\nIndica el tipus de polimerització (addició o condensació) en cada cas i escriu els monòmers de partida.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Deduir el monòmer a partir del polímer i distingir addició de condensació.',
                rule_id: 'QUI-B4-POLIM-TIPO',
                correct_answer:
                  'a) Addició; monòmer: propè (CH₂=CH–CH₃). b) Condensació (poliamida); monòmers: àcid hexandioic (HOOC–(CH₂)₄–COOH) i hexà-1,6-diamina (H₂N–(CH₂)₆–NH₂), amb alliberament d’H₂O.',
                step_by_step_solution: [
                  '1. a) Només hi ha carbonis a la cadena principal → addició → restaurem C=C: CH₂=CH–CH₃.',
                  '2. b) Hi ha el grup amida –CO–NH– a la cadena → condensació → trenquem l’enllaç amida afegint –OH al CO i –H al NH.',
                ],
                rubric: ['Identifica addició i propè (0,5 p).', 'Identifica condensació i els dos monòmers del niló (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-3.3.1-02',
                title: 'Formació d’un polièster per condensació (3.3.1 · #2)',
                statement:
                  'Escriu la unitat repetitiva del polièster format per la reacció entre l’àcid tereftàlic (HOOC–C₆H₄–COOH) i l’età-1,2-diol (HO–CH₂–CH₂–OH), i indica quina molècula petita s’allibera en el procés.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Representar un polímer de condensació mitjançant la seva unitat repetitiva.',
                rule_id: 'QUI-B4-POLIM-TIPO',
                correct_answer:
                  'Unitat repetitiva: –[CO–C₆H₄–CO–O–CH₂–CH₂–O]_n– (enllaç èster –COO–). S’allibera aigua (H₂O).',
                step_by_step_solution: [
                  '1. Cada grup –COOH reacciona amb un –OH perdent un H₂O (OH de l’àcid + H de l’alcohol).',
                  '2. Queda la unitat –[CO–C₆H₄–CO–O–CH₂–CH₂–O]_n–.',
                ],
                rubric: ['Unitat repetitiva correcta amb enllaços èster (0,7 p).', 'Alliberament d’H₂O (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-3.3.1-03',
                title: 'Termoplàstic vs. termoestable (3.3.1 · #3)',
                statement:
                  'Per què els envasos de polietilè (termoplàstic) es poden fondre i reciclar per calor, mentre que el mànec d’una paella de baquelita (termoestable) es carbonitza sense fondre’s si s’escalfa massa?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Diferenciar termoplàstics, termoestables i elastòmers segons la reticulació.',
                rule_id: 'QUI-B4-POLIM-TIPO',
                correct_answer:
                  'El polietilè té cadenes sense reticulació covalent unides només per febles forces de London, que la calor venç permetent el flux del líquid. La baquelita té una xarxa 3D fortament reticulada per enllaços covalents; abans de trencar-los tots per fondre, es descompon tèrmicament.',
                step_by_step_solution: [
                  '1. Termoplàstic: absència d’enllaços covalents entre cadenes → fonible.',
                  '2. Termoestable: alta reticulació covalent → no fonible.',
                ],
                rubric: ['Explica forces intermoleculars sense reticulació en termoplàstic (0,5 p).', 'Explica reticulació covalent 3D en termoestable (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-3.3.1-04',
                title: 'Polimerització del clorur de vinil (PVC) (3.3.1 · #4)',
                statement:
                  'El PVC s’obté a partir del cloroetè (CH₂=CHCl). Escriu l’equació de polimerització mostrant la unitat repetitiva del PVC i indica per què no es genera cap subproducte.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Formular polimerització per addició.',
                rule_id: 'QUI-B4-POLIM-TIPO',
                correct_answer:
                  'n CH₂=CHCl → –[CH₂–CHCl]_n–. No es genera cap subproducte perquè és una polimerització per addició on s’obre l’enllaç π del doble enllaç C=C i tots els àtoms del monòmer s’incorporen al polímer.',
                step_by_step_solution: [
                  '1. Obrim C=C per formar nous enllaços simples C–C.',
                  '2. Tots els àtoms de C, H i Cl es conserven dins de la unitat repetitiva.',
                ],
                rubric: ['Equació i unitat repetitiva –[CH₂–CHCl]_n– (0,6 p).', 'Justificació de polimerització per addició (0,4 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-331-01',
              'CARD-QUI-331-02',
              'CARD-QUI-331-03',
              'CARD-QUI-331-04',
              'CARD-QUI-331-05',
            ],
            prerequisites: ['QUI-3.2.2'],
            related_subtopics: ['QUI-3.3.2'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-3.3.2',
            topic_id: 'QUI-T3.3',
            block_id: 'QUI-B4',
            subject: 'QUIMICA',
            code: '3.3.2',
            title: 'Classificació de polímers per naturalesa, estructura i composició',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-B4-POLIM-CLASIF'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 3.3.2, p. 10 i Precisions pp. 13–14',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Classificar polímers en naturals vs. sintètics, lineals vs. ramificats, reticulats vs. no reticulats, i homopolímers vs. copolímers.',
              'Recordar que aplicacions i riscos mediambientals dels polímers no són avaluables (p. 10).',
            ],
            key_concepts: [
              'Naturals vs. sintètics',
              'Lineals, ramificats i reticulats',
              'Homopolímer vs. copolímer',
              'Poliolefines, polièsters, poliamides, polièters',
            ],
            theory_summary:
              'Els polímers es classifiquen pel seu origen (naturals o sintètics), per l’arquitectura de les cadenes (lineals, ramificats o reticulats) i per la composició (homopolímers d’un sol tipus de monòmer o copolímers de dos o més).',
            theory_sections: [
              {
                title: '1. Criteris de classificació dels polímers',
                body: 'Podem classificar qualsevol polímer segons quatre criteris complementaris:\n• Segons el seu origen (naturalesa):\n  – Naturals (biopolímers): presents als éssers vius (cel·lulosa, midó, proteïnes, DNA, cautxú natural).\n  – Sintètics: fabricats industrialment per l’ésser humà (polietilè, PVC, niló, PET).\n• Segons la composició química (monòmers):\n  – Homopolímers: formats per la repetició d’UN ÚNIC tipus de monòmer (–A–A–A–A–, p. ex. polietilè, PVC, midó).\n  – Copolímers: formats per DOS o més tipus de monòmers diferents (–A–B–A–B– o en blocs, p. ex. niló, PET, cautxú estireno-butadiè).\n• Segons l’arquitectura de la cadena:\n  – Lineals: cadenes llargues sense ramificacions laterals (s’empaqueten millor, més densos i cristal·lins, com el HDPE).\n  – Ramificats: cadenes amb branques laterals que dificulten l’empaquetament (menor densitat, com el LDPE).\n  – Reticulats (entrecreuats): cadenes unides lateralment per enllaços covalents en una xarxa 3D (elastòmers i termoestables).',
              },
              {
                title: '2. Famílies químiques principals i exclusió PAU 2027 (pp. 10 i 13–14)',
                body: 'Segons el grup funcional que uneix els monòmers, reconeixem quatre famílies principals:\n• Poliolefines: obtingudes per addició d’alquens (polietilè, polipropilè).\n• Polièsters: units per grups èster –COO– (p. ex. PET).\n• Poliamides: unides per grups amida –CONH– (p. ex. niló, i les proteïnes en biologia).\n• Polièters: units per grups èter –C–O–C– (p. ex. polietilenglicol, PEG).\n\n⚠️ Exclusió oficial PAU 2027 (p. 10): No són avaluables les aplicacions concretes ni els riscos mediambientals dels polímers.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-3.3.2-CLAS',
                title: 'Mapa de classificació dels polímers',
                kind: 'table',
                description: 'Els quatre criteris de classificació i les quatre famílies químiques.',
                didactic_purpose: 'Classificar qualsevol polímer donat a l’examen sota tots els criteris.',
                alt_text: 'Taula de classificació de polímers per origen, composició, estructura i família química.',
                table_headers: ['Criteri', 'Categories', 'Exemples'],
                table_rows: [
                  ['Origen', 'Naturals vs. Sintètics', 'Cel·lulosa, proteïnes vs. PVC, niló'],
                  ['Composició', 'Homopolímer (1 monòmer) vs. Copolímer (≥ 2)', 'Polietilè vs. Niló (diàcid + diamina)'],
                  ['Estructura', 'Lineal vs. Ramificat vs. Reticulat', 'HDPE vs. LDPE vs. Baquelita / cautxú'],
                  ['Família química', 'Poliolefina, Polièster, Poliamida, Polièter', 'PP, PET, Niló, PEG'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 3.3.2, p. 10 i pp. 13–14',
              },
              {
                resource_id: 'VIS-QUI-3.3.2-FAM',
                title: 'Reconeixement ràpid de famílies per l’enllaç de la cadena',
                kind: 'schema',
                description: 'Com identificar la família mirant la unitat repetitiva.',
                didactic_purpose: 'Com identificar la família mirant la unitat repetitiva.',
                alt_text: 'Esquema visual: Reconeixement ràpid de famílies per l’enllaç de la cadena.',
                summary_points: [
                  'Només C–C (procedent de C=C) → Poliolefina.',
                  'Grup –CO–O– dins la cadena → Polièster.',
                  'Grup –CO–NH– dins la cadena → Poliamida.',
                  'Grup –O– entre carbonis (–CH₂–CH₂–O–) → Polièter.',
                ],
                source_ref: 'SRC-QUI-01, Apartat 3.3.2, pp. 13–14',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-3.3.2-01',
                title: 'Classificació completa de polímers (3.3.2 · #1)',
                statement:
                  'Classifica cadascun dels polímers següents segons el seu origen (natural/sintètic) i la seva composició (homopolímer/copolímer):\na) Cel·lulosa (formada només per β-D-glucosa)\nb) Niló (format per un diàcid i una diamina)\nc) Poliestirè (format només per estirè, C₆H₅–CH=CH₂)',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Classificar polímers en naturals/sintètics i homopolímers/copolímers.',
                rule_id: 'QUI-B4-POLIM-CLASIF',
                correct_answer:
                  'a) Cel·lulosa: natural, homopolímer. b) Niló: sintètic, copolímer (dos monòmers diferents). c) Poliestirè: sintètic, homopolímer.',
                step_by_step_solution: [
                  '1. Origen: cel·lulosa és vegetal (natural); niló i poliestirè són industrials (sintètics).',
                  '2. Composició: 1 sol monòmer → homopolímer; 2 monòmers diferents → copolímer.',
                ],
                rubric: ['~0,33 punts per cada polímer classificat correctament en tots dos criteris.'],
              },
              {
                exercise_id: 'EX-QUI-3.3.2-02',
                title: 'Identificació de famílies químiques per unitat repetitiva (3.3.2 · #2)',
                statement:
                  'Associa cada unitat repetitiva a la seva família química (poliolefina, polièster, poliamida o polièter):\na) –[CH₂–CH₂–O]_n–\nb) –[NH–(CH₂)₅–CO]_n–\nc) –[CH₂–CH₂]_n–\nd) –[O–CH₂–CH₂–O–CO–C₆H₄–CO]_n–',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Reconèixer poliolefines, polièsters, poliamides i polièters.',
                rule_id: 'QUI-B4-POLIM-CLASIF',
                correct_answer:
                  'a) Polièter (enllaç èter –O–); b) Poliamida (enllaç amida –NH–CO–); c) Poliolefina (cadena només de C–C); d) Polièster (enllaç èster –O–CO–).',
                step_by_step_solution: [
                  '1. Buscar el grup funcional que uneix la cadena principal.',
                  '2. –O– (èter), –NH–CO– (amida), C–C (olefina), –O–CO– (èster).',
                ],
                rubric: ['0,25 punts per cada identificació correcta.'],
              },
              {
                exercise_id: 'EX-QUI-3.3.2-03',
                title: 'Polietilè d’alta densitat (lineal) vs. baixa densitat (ramificat) (3.3.2 · #3)',
                statement:
                  'El polietilè lineal (HDPE) té major densitat i punt de fusió que el polietilè ramificat (LDPE), tot i tenir la mateixa composició química. Explica aquesta diferència en funció de l’estructura de les cadenes i les forces intermoleculars.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar l’arquitectura lineal/ramificada amb les propietats físiques.',
                rule_id: 'QUI-B4-POLIM-CLASIF',
                correct_answer:
                  'Les cadenes lineals s’empaqueten molt juntes i ordenades, augmentant la superfície de contacte i fent molt més intenses les forces de dispersió de London (major densitat i T_f). Les ramificacions impedeixen aquest acostament compacte.',
                step_by_step_solution: [
                  '1. Lineal → millor empaquetament → menor distància entre cadenes.',
                  '2. Forces de London més fortes → més dens i resistent a la fusió.',
                ],
                rubric: ['Empaquetament lineal vs. ramificat (0,5 p).', 'Intensitat de forces de London (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-3.3.2-04',
                title: 'Proteïnes com a poliamides naturals (3.3.2 · #4)',
                statement:
                  'Les proteïnes es formen per condensació de α-aminoàcids mitjançant enllaços peptídics (–CO–NH–). Com les classificaries segons l’origen, la composició (tenint en compte que hi ha 20 aminoàcids diferents) i la família química?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar la classificació de polímers a biopolímers.',
                rule_id: 'QUI-B4-POLIM-CLASIF',
                correct_answer:
                  'Són polímers naturals (biopolímers), copolímers (formats per diversos monòmers diferents) i pertanyen químicament a la família de les poliamides (enllaç amida/peptídic –CO–NH–).',
                step_by_step_solution: [
                  '1. Origen biològic → natural.',
                  '2. Més d’un tipus de monòmer → copolímer.',
                  '3. Enllaç –CO–NH– → poliamida.',
                ],
                rubric: ['Natural (0,3 p).', 'Copolímer (0,35 p).', 'Poliamida (0,35 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-332-01',
              'CARD-QUI-332-02',
              'CARD-QUI-332-03',
              'CARD-QUI-332-04',
              'CARD-QUI-332-05',
            ],
            prerequisites: ['QUI-3.3.1'],
            related_subtopics: [],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-3.3.P',
            topic_id: 'QUI-T3.3',
            block_id: 'QUI-B4',
            subject: 'QUIMICA',
            code: '3.3.P',
            title: 'Variants específiques en calibratge: Niló-6 i PHA',
            verification_status: 'PENDING_VERIFICATION',
            rule_ids: ['QUI-B4-POLIM-NL6-PHA'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'El niló genèric consta a p. 13; Niló-6 i PHA només en calibratge/exemples',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Distingir el niló general i les poliamides (confirmats a QUI-3.3.1) de variants concretes sense exigència de memorització.',
              'Mantenir PHA com a pendent de verificació atès que només procedeix d’un examen anterior.',
            ],
            key_concepts: ['Niló-6 (variant específica no exigida com a memorització)', 'PHA (només calibratge 2026)'],
            theory_summary:
              'SRC-QUI-01 (p. 13) confirma el niló genèric (diàcid + diamina) i les poliamides com a exemple de condensació (coberts a QUI-3.3.1). En canvi, el detall específic de Niló-6 i els PHA procedeixen de calibratge/exemples anteriors sense confirmació com a exigència oficial per a 2027.',
            theory_sections: [],
            visual_resources: [],
            practice_exercises: [],
            flashcard_ids: [],
            prerequisites: ['QUI-3.3.1'],
            related_subtopics: [],
            content_status: 'structured',
          },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // BLOC 5. FORMULACIÓ I NOMENCLATURA INORGÀNICA I ORGÀNICA (SRC-QUI-03)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    block_id: 'QUI-FORM',
    subject: 'QUIMICA',
    order: 5,
    code: 'Formulació (Compl.)',
    title: 'Formulació i nomenclatura inorgànica i orgànica (PAU 2027)',
    description:
      'Mòdul complementari transversal basat en les indicacions oficials PAU 2027 (SRC-QUI-03): llista tancada d’anions i cations inorgànics, compostos orgànics amb un sol grup funcional i recomanació IUPAC 2021.',
    verification_status: 'CONFIRMED_2027',
    section_kind: 'complementary',
    topics: [
      {
        topic_id: 'QUI-TF.1',
        block_id: 'QUI-FORM',
        subject: 'QUIMICA',
        code: 'F.1',
        title: 'Formulació i nomenclatura inorgànica',
        description: 'Anions oficials, cations amb estat d’oxidació fix o indicat, substàncies simples i famílies de compostos.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-F.1.1',
            topic_id: 'QUI-TF.1',
            block_id: 'QUI-FORM',
            subject: 'QUIMICA',
            code: 'F.1.1',
            title: 'Llista oficial d’anions, cations, substàncies simples i famílies inorgàniques',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-FORM-INORG'],
            official_references: [
              {
                source_id: 'SRC-QUI-03',
                title: 'Indicacions sobre formulació inorgànica i orgànica',
                locator: 'Química Inorgànica, p. 1',
                url: QUI_03_URL,
              },
            ],
            learning_objectives: [
              'Formular i anomenar tots els compostos formats a partir de la llista oficial d’anions i cations.',
              'Recordar els límits oficials: en peròxids només H₂O₂; en bases només hidròxids i NH₃.',
            ],
            key_concepts: [
              '24 anions oficials + anàlegs de Br i I (hipo-it, -it, -at, per-at)',
              'Cations fixos: alcalins (+1), alcalinoterris (+2), Zn²⁺, Cd²⁺, Ag⁺, Al³⁺, NH₄⁺',
              'Cations multivalents: l’enunciat sempre indica l’estat d’oxidació (p. ex. clorur de ferro(III))',
              'Substàncies simples: H₂, O₂, N₂, F₂, Cl₂, Br₂, I₂, gasos nobles, metalls, C, Si',
            ],
            theory_summary:
              'La prova PAU 2027 defineix un repertori tancat i clar d’anions i cations per a la química inorgànica. En cations amb més d’un estat d’oxidació, el nom de la prova sempre explicita l’estat entre parèntesis (p. ex. sulfat de coure(II)).',
            theory_sections: [
              {
                title: '1. Regla d’or per formular compostos iònics i binaris',
                body: 'Tots els compostos neutres s’escriuen posant primer el catió (o element menys electronegatiu) i després l’anió (o element més electronegatiu), intercanviant les valències en valor absolut i simplificant els subíndexs sempre que sigui possible (excepte en peròxids).\n• Exemples: Al³⁺ i SO₄²⁻ → Al₂(SO₄)₃ (sulfat d’alumini); Ca²⁺ i CO₃²⁻ → CaCO₃ (carbonat de calci, simplificat 2:2 → 1:1).\n• En anomenar (de dreta a esquerra): «[nom de l’anió] de [nom del catió]». Si el catió té estat d’oxidació fix (alcalins +1, alcalinoterris +2, Ag⁺, Zn²⁺, Cd²⁺, Al³⁺, NH₄⁺), NO s’escriu cap nombre romà entre parèntesis (p. ex. clorur de calci, NO clorur de calci(II)). Si té més d’un estat d’oxidació (Fe, Cu, Cr, Mn, Pb, Sn...), s’indica entre parèntesis en nombres romans sense espai (p. ex. òxid de ferro(III), Fe₂O₃).',
              },
              {
                title: '2. Repertori oficial d’anions, oxoàcids i límits PAU 2027 (SRC-QUI-03, p. 1)',
                body: '• Anions monoatòmics i pseudohalurs: H⁻ (hidrur), F⁻ (fluorur), Cl⁻ (clorur), Br⁻ (bromur), I⁻ (iodur), O²⁻ (òxid), S²⁻ (sulfur), OH⁻ (hidròxid), CN⁻ (cianur), O₂²⁻ (peròxid: únicament exigible H₂O₂, peròxid d’hidrogen).\n• Oxoanions i oxoàcids corresponents (substituint els H⁺ necessaris per neutralitzar la càrrega):\n  – CO₃²⁻ (carbonat) ↔ H₂CO₃ (àcid carbònic); HCO₃⁻ (hidrogencarbonat).\n  – NO₂⁻ (nitrit) ↔ HNO₂ (àcid nitrós); NO₃⁻ (nitrat) ↔ HNO₃ (àcid nítric).\n  – SO₃²⁻ (sulfit) ↔ H₂SO₃ (àcid sulfurós); SO₄²⁻ (sulfat) ↔ H₂SO₄ (àcid sulfúric).\n  – PO₄³⁻ (fosfat) ↔ H₃PO₄ (àcid fosfòric).\n  – MnO₄⁻ (permanganat), CrO₄²⁻ (cromat), Cr₂O₇²⁻ (dicromat).\n  – Halògens (Cl, Br, I): ClO⁻ (hipoclorit / HClO àcid hipoclorós), ClO₂⁻ (clorit / HClO₂), ClO₃⁻ (clorat / HClO₃), ClO₄⁻ (perclorat / HClO₄), i anàlegs de Br i I.\n• Hidràcids: HF, HCl, HBr, HI, H₂S (en dissolució aquosa: àcid fluorhídric, clorhídric...; en gas: fluorur d’hidrogen, clorur d’hidrogen...).\n• Bases oficials: hidròxids metàl·lics (NaOH, Ca(OH)₂, Fe(OH)₃) i amoníac (NH₃).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-ANIONS',
                title: 'Taula oficial d’anions (SRC-QUI-03 p. 1)',
                kind: 'table',
                description: 'Llista oficial íntegra d’anions exigibles a les PAU 2027.',
                didactic_purpose: 'Dominar el repertori tancat d’anions i les seves càrregues.',
                alt_text: 'Taula dels anions oficials inorgànics classificats per càrrega i família.',
                table_headers: ['Família', 'Fórmules i noms oficials'],
                table_rows: [
                  ['Monoatòmics i pseudohalurs', 'H⁻ (hidrur), F⁻, Cl⁻, Br⁻, I⁻, O²⁻ (òxid), O₂²⁻ (només H₂O₂), OH⁻ (hidròxid), CN⁻ (cianur), S²⁻ (sulfur)'],
                  ['C, N, S, P', 'CO₃²⁻ (carbonat), HCO₃⁻ (hidrogencarbonat), NO₂⁻ (nitrit), NO₃⁻ (nitrat), SO₃²⁻ (sulfit), SO₄²⁻ (sulfat), PO₄³⁻ (fosfat)'],
                  ['Mn i Cr', 'MnO₄⁻ (permanganat), CrO₄²⁻ (cromat), Cr₂O₇²⁻ (dicromat)'],
                  ['Halògens (Cl, Br, I)', 'XO⁻ (hipo-it), XO₂⁻ (-it), XO₃⁻ (-at), XO₄⁻ (per-at)'],
                ],
                source_ref: 'SRC-QUI-03 p. 1',
              },
              {
                resource_id: 'VIS-QUI-F11-CAT',
                title: 'Cations fixos vs. cations amb estat d’oxidació variable',
                kind: 'schema',
                description: 'Quan cal posar nombre romà entre parèntesis i quan no.',
                didactic_purpose: 'Quan cal posar nombre romà entre parèntesis i quan no.',
                alt_text: 'Esquema visual: Cations fixos vs. cations amb estat d’oxidació variable.',
                summary_points: [
                  'Estat d’oxidació FIX (SENSE parèntesi): Grup 1 (+1), Grup 2 (+2), Ag⁺ (+1), Zn²⁺ (+2), Cd²⁺ (+2), Al³⁺ (+3), NH₄⁺ (+1).',
                  'Estat d’oxidació VARIABLE (AMB parèntesi): Fe(II)/Fe(III), Cu(I)/Cu(II), Pb(II)/Pb(IV), Sn(II)/Sn(IV), etc.',
                  'Exemples correctes: nitrat d’argent (AgNO₃), sulfat de coure(II) (CuSO₄), clorur d’amoni (NH₄Cl).',
                ],
                source_ref: 'SRC-QUI-03 p. 1',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-F.1.1-01',
                title: 'Formulació directa a partir del nom (F.1.1 · #1)',
                statement:
                  'Escriu la fórmula química dels compostos següents:\na) Sulfat de ferro(III)\nb) Hidrogencarbonat de sodi\nc) Dicromat de potassi\nd) Hidròxid d’alumini\ne) Peròxid d’hidrogen',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Formular compostos a partir de la llista oficial d’anions i cations.',
                rule_id: 'QUI-FORM-INORG',
                correct_answer:
                  'a) Fe₂(SO₄)₃; b) NaHCO₃; c) K₂Cr₂O₇; d) Al(OH)₃; e) H₂O₂.',
                step_by_step_solution: [
                  '1. Fe³⁺ + SO₄²⁻ → Fe₂(SO₄)₃.',
                  '2. Na⁺ + HCO₃⁻ → NaHCO₃.',
                  '3. K⁺ + Cr₂O₇²⁻ → K₂Cr₂O₇.',
                  '4. Al³⁺ + OH⁻ → Al(OH)₃.',
                  '5. Peròxid oficial → H₂O₂.',
                ],
                rubric: ['0,2 punts per cada fórmula correcta.'],
              },
              {
                exercise_id: 'EX-QUI-F.1.1-02',
                title: 'Nomenclatura a partir de la fórmula (F.1.1 · #2)',
                statement:
                  'Anomena els compostos inorgànics següents seguint les indicacions PAU 2027:\na) Cu(NO₃)₂\nb) NH₄Cl\nc) KMnO₄\nd) NaClO\ne) Ca₃(PO₄)₂',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Anomenar compostos inorgànics indicant estat d’oxidació només quan calgui.',
                rule_id: 'QUI-FORM-INORG',
                correct_answer:
                  'a) Nitrat de coure(II); b) Clorur d’amoni; c) Permanganat de potassi; d) Hipoclorit de sodi; e) Fosfat de calci.',
                step_by_step_solution: [
                  '1. Cu(NO₃)₂: NO₃⁻ té càrrega −1 → Cu és +2 (variable) → nitrat de coure(II).',
                  '2. NH₄Cl: NH₄⁺ és fix → clorur d’amoni.',
                  '3. KMnO₄: K⁺ és fix → permanganat de potassi.',
                  '4. NaClO: ClO⁻ és hipoclorit → hipoclorit de sodi.',
                  '5. Ca₃(PO₄)₂: Ca²⁺ és fix → fosfat de calci.',
                ],
                rubric: ['0,2 punts per cada nom correcte (sense parèntesis innecessaris).'],
              },
              {
                exercise_id: 'EX-QUI-F.1.1-03',
                title: 'Oxoàcids i oxosals relacionats (F.1.1 · #3)',
                statement:
                  'Escriu la fórmula de l’àcid nítric, l’àcid sulfúric, l’àcid perclòric i l’àcid bromós, i indica la fórmula de la sal que forma cadascun amb el catió magnesi (Mg²⁺).',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Relacionar oxoàcids i oxoanions oficials.',
                rule_id: 'QUI-FORM-INORG',
                correct_answer:
                  'HNO₃ → Mg(NO₃)₂; H₂SO₄ → MgSO₄; HClO₄ → Mg(ClO₄)₂; HBrO₂ → Mg(BrO₂)₂.',
                step_by_step_solution: [
                  '1. Nitrat NO₃⁻ → HNO₃ i Mg(NO₃)₂.',
                  '2. Sulfat SO₄²⁻ → H₂SO₄ i MgSO₄ (simplificat).',
                  '3. Perclorat ClO₄⁻ → HClO₄ i Mg(ClO₄)₂.',
                  '4. Bromit BrO₂⁻ → HBrO₂ i Mg(BrO₂)₂.',
                ],
                rubric: ['0,25 punts per cada parella àcid + sal correcta.'],
              },
              {
                exercise_id: 'EX-QUI-F.1.1-04',
                title: 'Substàncies simples, hidrurs i cianurs (F.1.1 · #4)',
                statement:
                  'Formula: a) iodur de plom(II); b) hidrur de liti; c) cianur de potassi; d) fluor gasós; e) sulfur de zinc.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Formular halurs, hidrurs, cianurs, sulfurs i substàncies simples.',
                rule_id: 'QUI-FORM-INORG',
                correct_answer: 'a) PbI₂; b) LiH; c) KCN; d) F₂; e) ZnS.',
                step_by_step_solution: [
                  '1. Pb²⁺ + I⁻ → PbI₂.',
                  '2. Li⁺ + H⁻ → LiH.',
                  '3. K⁺ + CN⁻ → KCN.',
                  '4. Substància simple halògen → F₂.',
                  '5. Zn²⁺ + S²⁻ → ZnS.',
                ],
                rubric: ['0,2 punts per cada fórmula correcta.'],
              },
              {
                exercise_id: 'EX-QUI-F.1.1-05',
                title: 'Detecció d’errors en nomenclatura inorgànica (F.1.1 · #5)',
                statement:
                  'Corregeix els errors en els noms o fórmules següents: a) «òxid de magnesi(II)»; b) «Clorur de ferro» per a FeCl₃; c) «Na₂(SO₄)»; d) «H₂S(aq) anomenat àcid sulfúric».',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Evitar errors habituals de formulació inorgànica.',
                rule_id: 'QUI-FORM-INORG',
                correct_answer:
                  'a) Òxid de magnesi (Mg té valència fixa +2, no es posa (II)). b) Clorur de ferro(III) (Fe té valències +2 i +3). c) Na₂SO₄ (sense parèntesis si només hi ha 1 grup SO₄²⁻). d) H₂S(aq) és àcid sulfhídric (l’àcid sulfúric és H₂SO₄).',
                step_by_step_solution: [
                  '1. Revisar valències fixes vs. variables.',
                  '2. Parèntesis només quan un ió poliatòmic té subíndex > 1.',
                  '3. Diferenciar terminació -hídric (hidràcid) d’-ic (oxoàcid).',
                ],
                rubric: ['0,25 punts per cada correcció ben justificada.'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-F11-01',
              'CARD-QUI-F11-02',
              'CARD-QUI-F11-03',
              'CARD-QUI-F11-04',
              'CARD-QUI-F11-05',
            ],
            prerequisites: [],
            related_subtopics: ['QUI-2.5.1'],
            content_status: 'complete',
          },
        ],
      },
      {
        topic_id: 'QUI-TF.2',
        block_id: 'QUI-FORM',
        subject: 'QUIMICA',
        code: 'F.2',
        title: 'Formulació i nomenclatura orgànica (IUPAC 2021)',
        description: 'Hidrocarburs, benzè, compostos amb un sol grup funcional i criteris de nomenclatura IUPAC 2021/1993/1979.',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-F.2.1',
            topic_id: 'QUI-TF.2',
            block_id: 'QUI-FORM',
            subject: 'QUIMICA',
            code: 'F.2.1',
            title: 'Hidrocarburs, compostos monofuncionals i recomanació IUPAC 2021',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-FORM-ORG'],
            official_references: [
              {
                source_id: 'SRC-QUI-03',
                title: 'Indicacions sobre formulació inorgànica i orgànica',
                locator: 'Química Orgànica, pp. 2–3',
                url: QUI_03_URL,
              },
            ],
            learning_objectives: [
              'Formular i anomenar alcans, alquens, alquins, benzè i derivats amb un sol grup funcional de la taula oficial.',
              'Aplicar preferentment la nomenclatura IUPAC 2021 (cadena principal amb més àtoms per davant de més enllaços múltiples), sabent que 1993 i 1979 també s’accepten.',
            ],
            key_concepts: [
              'Aromàtics (per formular/anomenar): només benzè',
              'Un sol grup funcional (pot tenir múltiples enllaços C=C / C≡C)',
              'IUPAC 2021 recomanada (p. ex. 4-etenilheptà, 3-metilenpent-1-è)',
              'Matís: identificar grups en molècules multifuncionals donades sí és avaluable',
            ],
            theory_summary:
              'A les PAU 2027 es recomana la nomenclatura IUPAC 2021 (on la cadena principal es tria pel nombre més gran d’àtoms de carboni abans que pel nombre d’insaturacions), tot i que s’accepten les normes de 1993 i 1979. Per formular/anomenar només entren compostos amb un sol grup funcional de la taula oficial.',
            theory_sections: [
              {
                title: '1. Criteris generals de cadena principal i numeració (IUPAC 2021)',
                body: '1. Prefixos de longitud: met- (1C), et- (2C), prop- (3C), but- (4C), pent- (5C), hex- (6C), hept- (7C), oct- (8C), non- (9C), dec- (10C).\n2. Elecció de la cadena principal (novetat clau IUPAC 2021 recomanada a SRC-QUI-03):\n   • Si hi ha un grup funcional principal (–OH, –CHO, –CO–, –COOH, –NH₂...), la cadena principal l’ha de contenir i es numera donant-li el localitzador més baix possible.\n   • En hidrocarburs insaturats ramificats (sense altres grups funcionals), IUPAC 2021 tria primer la cadena AMB MÉS ÀTOMS DE CARBONI, abans que la que tingui més enllaços múltiples (p. ex. 4-etenilheptà en lloc de 3-propilhex-1-è; 3-metilidenpent-1-è / 3-metilenpent-1-è). Tanmateix, SRC-QUI-03 indica que les regles de 1993 i 1979 també es donen per bones.\n3. Localitzadors: en IUPAC 1993/2021 es posen just davant del sufix (propan-2-ol, but-2-è, pentan-2-ona), tot i que 2-propanol també s’accepta (1979).\n4. Substituents en ordre alfabètic (sense comptar prefixos multiplicadors di-, tri-, tetra-).',
              },
              {
                title: '2. Els 9 grups funcionals oficials i el benzè (SRC-QUI-03, p. 2)',
                body: 'Per formular i anomenar només entren hidrocarburs (alcans, alquens, alquins, cicloalcans i benzè mono/polisubstituït) i compostos amb UN SOL grup funcional (tot i que poden combinar-se amb dobles/triples enllaços C=C / C≡C):\n• Derivats halogenats: fluoro-, cloro-, bromo-, iodo- (tractats com a substituents alfabètics).\n• Alcohols (–OH): sufix -ol (p. ex. butan-2-ol).\n• Èters (R–O–R’): IUPAC recomana alcoxialcà (metoxietà) o èter tradicional (etil metil èter).\n• Aldehids (–CHO, sempre en carboni terminal C1): sufix -al (propanal).\n• Cetones (–CO–, en carboni intern): sufix -ona (butanona, pentan-2-ona).\n• Àcids carboxílics (–COOH, sempre C1): «àcid ...-oic» (àcid propanoic).\n• Èsters (R–COO–R’): «...-oat de ...-il» (etanoat de metil).\n• Amines (–NH₂, –NH–, –N<): -amina (propan-1-amina; N-metiletanamina).\n• Amides (–CONH₂): -amida (butanamida).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-ORG-GROUPS',
                title: 'Taula oficial de grups funcionals (SRC-QUI-03 p. 2)',
                kind: 'table',
                description: 'Els 9 grups funcionals admesos per formular i anomenar a les PAU 2027.',
                didactic_purpose: 'Consultar ràpidament el sufix o prefix i un exemple de cada família orgànica.',
                alt_text: 'Taula amb les 9 famílies orgàniques oficials, el grup funcional, la terminació i un exemple.',
                table_headers: ['Família', 'Grup funcional', 'Prefix / Sufix', 'Exemple oficial'],
                table_rows: [
                  ['Halogenurs', '–F, –Cl, –Br, –I', 'fluoro-, cloro-, bromo-, iodo-', '2-clorobutà'],
                  ['Alcohols', '–OH', '-ol', 'propan-2-ol'],
                  ['Èters', '–O–', '-oxi- (alcoxialcà)', 'metoxietà'],
                  ['Aldehids', '–CHO', '-al', 'butanal'],
                  ['Cetones', '–CO–', '-ona', 'pentan-2-ona'],
                  ['Àcids carboxílics', '–COOH', 'àcid ...-oic', 'àcid etanoic'],
                  ['Èsters', '–COO–R’', '-oat de -il', 'etanoat d’etil'],
                  ['Amines', '–NH₂, –NH–, –N<', '-amina', 'metanamina / N-metiletanamina'],
                  ['Amides', '–CONH₂', '-amida', 'propanamida'],
                ],
                source_ref: 'SRC-QUI-03 p. 2',
              },
              {
                resource_id: 'VIS-QUI-F21-IUPAC21',
                title: 'Exemples clau de IUPAC 2021 vs. 1993',
                kind: 'schema',
                description: 'Criteri de cadena més llarga abans que més insaturacions.',
                didactic_purpose: 'Criteri de cadena més llarga abans que més insaturacions.',
                alt_text: 'Esquema visual: Exemples clau de IUPAC 2021 vs. 1993.',
                summary_points: [
                  'CH₃–CH₂–CH₂–CH(CH=CH₂)–CH₂–CH₂–CH₃ → IUPAC 2021: 4-etenilheptà (7 C); 1993: 3-propilhex-1-è.',
                  'Localitzador davant el sufix: hex-2-è, pentan-3-ol, but-3-en-1-ol (el grup funcional mana sobre C=C en la numeració!).',
                  'Aromàtics: només benzè i benzens substituïts (p. ex. metilbenzè / toluè, 1,3-diclorobenzè).',
                ],
                source_ref: 'SRC-QUI-03 pp. 2–3',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-F.2.1-01',
                title: 'Nomenclatura de compostos monofuncionals (F.2.1 · #1)',
                statement:
                  'Anomena els compostos orgànics següents seguint la nomenclatura IUPAC:\na) CH₃–CH(CH₃)–CH₂–CHO\nb) CH₃–CH₂–CO–CH₃\nc) CH₃–COO–CH₂–CH₃\nd) CH₃–CH=CH–CH₂–OH\ne) CH₃–CH₂–NH–CH₃',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Anomenar compostos amb un sol grup funcional.',
                rule_id: 'QUI-FORM-ORG',
                correct_answer:
                  'a) 3-metilbutanal; b) butanona (o butan-2-ona); c) etanoat d’etil; d) but-2-en-1-ol; e) N-metiletanamina (o etilmetilamina).',
                step_by_step_solution: [
                  '1. a) C1 al –CHO → metil al C3 → 3-metilbutanal.',
                  '2. b) Cetona de 4 C → butanona.',
                  '3. c) Àcid de 2 C (etanoat) + alcohol de 2 C (etil) → etanoat d’etil.',
                  '4. d) Mana –OH (C1), doble enllaç al C2 → but-2-en-1-ol.',
                  '5. e) Amina secundària: cadena principal de 2 C (etanamina) + N-metil.',
                ],
                rubric: ['0,2 punts per cada nom correcte.'],
              },
              {
                exercise_id: 'EX-QUI-F.2.1-02',
                title: 'Formulació inversa des del nom (F.2.1 · #2)',
                statement:
                  'Escriu la fórmula semidesenvolupada dels compostos següents:\na) Àcid 3-metilbutanoic\nb) 2-cloropropan-1-ol\nc) Propanoat de metil\nd) Metoxipropà\ne) 1,4-dibromobenzè',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Formular compostos orgànics a partir del nom IUPAC.',
                rule_id: 'QUI-FORM-ORG',
                correct_answer:
                  'a) CH₃–CH(CH₃)–CH₂–COOH; b) CH₂(OH)–CH(Cl)–CH₃; c) CH₃–CH₂–COO–CH₃; d) CH₃–O–CH₂–CH₂–CH₃; e) Anell de benzè amb Br als carbonis 1 i 4 (C₆H₄Br₂, para-dibromobenzè).',
                step_by_step_solution: [
                  '1. Dibuixar la cadena base, numerar des del grup funcional principal i situar substituents.',
                ],
                rubric: ['0,2 punts per cada fórmula correcta.'],
              },
              {
                exercise_id: 'EX-QUI-F.2.1-03',
                title: 'Hidrocarburs ramificats i IUPAC 2021 (F.2.1 · #3)',
                statement:
                  'Anomena segons IUPAC 2021 (i indica’n l’alternativa 1993 si escau):\na) CH₃–CH₂–CH(CH₂CH₃)–CH=CH₂\nb) CH₃–C≡C–CH(CH₃)–CH₃\nc) CH₃–CH₂–CH₂–CH(CH=CH₂)–CH₂–CH₂–CH₃',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Aplicar la regla de cadena més llarga de IUPAC 2021.',
                rule_id: 'QUI-FORM-ORG',
                correct_answer:
                  'a) 3-etilpent-1-è; b) 4-metilpent-2-í; c) 4-etenilheptà (IUPAC 2021, cadena de 7 C; en IUPAC 1993: 3-propilhex-1-è).',
                step_by_step_solution: [
                  '1. a) Cadena de 5 C conté el doble enllaç (C1) i etil al C3 → 3-etilpent-1-è.',
                  '2. b) Triple enllaç al C2 (menor que C3), metil al C4 → 4-metilpent-2-í.',
                  '3. c) Cadena més llarga té 7 C (heptà) amb substituent etenil (vinil) al C4 → 4-etenilheptà.',
                ],
                rubric: ['0,33 punts per cada hidrocarbur correcte.'],
              },
              {
                exercise_id: 'EX-QUI-F.2.1-04',
                title: 'Amides i alcohols cíclics o insaturats (F.2.1 · #4)',
                statement:
                  'Escriu la fórmula semidesenvolupada de: a) butanamida; b) ciclohexà; c) prop-2-en-1-ol; d) 2-metilpropan-2-amina.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Formular amides, cicloalcans, alcohols insaturats i amines.',
                rule_id: 'QUI-FORM-ORG',
                correct_answer:
                  'a) CH₃–CH₂–CH₂–CONH₂; b) C₆H₁₂ (hexàgon cíclic de 6 CH₂); c) CH₂=CH–CH₂–OH; d) (CH₃)₃C–NH₂.',
                step_by_step_solution: [
                  '1. Butanamida: 4 C incloent el C del –CONH₂.',
                  '2. Prop-2-en-1-ol: –OH al C1, C=C entre C2 i C3.',
                  '3. 2-metilpropan-2-amina: cadena de 3 C amb –NH₂ i –CH₃ al C2.',
                ],
                rubric: ['0,25 punts per cada fórmula correcta.'],
              },
              {
                exercise_id: 'EX-QUI-F.2.1-05',
                title: 'Detecció d’errors en nomenclatura orgànica (F.2.1 · #5)',
                statement:
                  'Explica per què són incorrectes aquests noms i escriu el nom correcte:\na) «3-butanol»\nb) «2-etilbutà»\nc) «pentan-1-ona»',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar correctament les regles de numeració i cadena principal.',
                rule_id: 'QUI-FORM-ORG',
                correct_answer:
                  'a) Numeració al revés: és butan-2-ol (el localitzador més baix possible per a –OH és 2). b) La cadena principal té 5 carbonis, no 4: és 3-metilpentà. c) Una cetona no pot estar al carboni 1 (terminal): si el carbonil és al C1 és un aldehid, pentanal.',
                step_by_step_solution: [
                  '1. a) 4 − 3 + 1 = 2 → butan-2-ol.',
                  '2. b) CH₃–CH(CH₂CH₃)–CH₂–CH₃ té cadena més llarga de 5 C → 3-metilpentà.',
                  '3. c) C=O terminal = aldehid (-al).',
                ],
                rubric: ['0,33 punts per cada explicació i nom correcte.'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-003',
              'CARD-QUI-F21-01',
              'CARD-QUI-F21-02',
              'CARD-QUI-F21-03',
              'CARD-QUI-F21-04',
              'CARD-QUI-F21-05',
            ],
            prerequisites: [],
            related_subtopics: ['QUI-3.1.1'],
            content_status: 'complete',
          },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // BLOC 6. PREREQUISITS 1r BATXILLERAT, TREBALLS PRÀCTICS I SEGURETAT CLP
  // ═══════════════════════════════════════════════════════════════════════════
  {
    block_id: 'QUI-PRAC-SEG',
    subject: 'QUIMICA',
    order: 6,
    code: 'Pràctiques i Suport (Compl.)',
    title: 'Prerequisits de 1r de Batxillerat, Treballs pràctics i Seguretat CLP',
    description:
      'Mòdul complementari transversal: sabers instrumentals de 1r de Batxillerat (suport), treballs pràctics avaluables de 2n de Batxillerat (SRC-QUI-01 pp. 14–15) i els 9 pictogrames de perillositat CLP (pp. 15–16).',
    verification_status: 'CONFIRMED_2027',
    section_kind: 'complementary',
    topics: [
      {
        topic_id: 'QUI-TP.1',
        block_id: 'QUI-PRAC-SEG',
        subject: 'QUIMICA',
        code: 'Suport 1r',
        title: 'Sabers de 1r de Batxillerat necessaris (Material de suport)',
        description:
          'Conceptes transversals de 1r de Batxillerat imprescindibles com a base per als problemes de 2n (no són temari independent de 2n, sinó suport necessari).',
        verification_status: 'SUPPORT_ONLY',
        subtopics: [
          {
            subtopic_id: 'QUI-PRAC-1.1',
            topic_id: 'QUI-TP.1',
            block_id: 'QUI-PRAC-SEG',
            subject: 'QUIMICA',
            code: 'S.1',
            title: 'Concepte de mol, ajust de reaccions i estequiometria',
            verification_status: 'SUPPORT_ONLY',
            is_support_content: true,
            rule_ids: ['QUI-SUPPORT-1BAT'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Altres precisions, p. 14',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Convertir massa, mols i nombre de partícules (N_A).',
              'Ajustar reaccions químiques i fer càlculs estequiomètrics (reactiu limitant, rendiment i puresa).',
              'Recordar que no s’exigirà calcular fórmules empíriques (p. 14).',
            ],
            key_concepts: ['Mol i massa molar', 'Ajust estequiomètric', 'Reactiu limitant i rendiment'],
            theory_summary:
              'Contingut de suport (1r de Batxillerat): el domini del mol i de l’estequiometria pot aparèixer integrat en qualsevol problema d’entalpia, equilibri, àcid-base o electroquímica. No es demanarà determinar fórmules empíriques.',
            theory_sections: [
              {
                title: '1. Mol, massa molar i nombre d’Avogadro (N_A)',
                body: 'El mol és la unitat de quantitat de substància del SI i conté exactament N_A = 6,022×10²³ entitats elementals (àtoms, molècules o ions).\n• Mols a partir de la massa: n = m / M   (on m en grams i M és la massa molar en g·mol⁻¹).\n• Nombre de partícules: N = n · N_A.\n• Conversions habituals: 1 kg = 10³ g; 1 mg = 10⁻³ g.',
              },
              {
                title: '2. Estequiometria: reactiu limitant, puresa i rendiment',
                body: 'Una equació química ajustada indica la proporció en MOLS (mai en grams!) entre reactius i productes:\n• Reactiu limitant: quan donen quantitats de dos o més reactius, divideix els mols de cada reactiu pel seu coeficient estequiomètric; el que doni el quocient més petit és el reactiu limitant i fixa la màxima quantitat de producte teòric.\n• Puresa (riquesa, %): només la massa pura reacciona: m_pura = m_mostra · (% puresa / 100).\n• Rendiment (% η): η = (quantitat real obtinguda / quantitat teòrica màxima) · 100.\n\nPrecisió oficial PAU 2027 (p. 14): NO s’exigirà calcular fórmules empíriques a partir de composicions percentuals.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-PRAC11-MAPA',
                title: 'Mapa de conversions estequiomètriques',
                kind: 'schema',
                description: 'Ruta central passant sempre pels mols.',
                didactic_purpose: 'Ruta central passant sempre pels mols.',
                alt_text: 'Esquema visual: Mapa de conversions estequiomètriques.',
                summary_points: [
                  'Massa mostra × (% puresa) → Massa pura (÷ M) → Mols de reactiu A.',
                  'Mols de A × (coeficient B / coeficient A) → Mols teòrics de producte B.',
                  'Mols teòrics de B × (% rendiment / 100) → Mols reals de B → Massa (× M) o Volum.',
                ],
                source_ref: 'SRC-QUI-01, p. 14',
              },
              {
                resource_id: 'VIS-QUI-PRAC11-FORM',
                title: 'Fórmules instrumentals bàsiques d’estequiometria',
                kind: 'table',
                description: 'Resum d’equacions de suport de 1r de Batxillerat.',
                didactic_purpose: 'Evitar errors de puresa, rendiment i reactiu limitant.',
                alt_text: 'Taula amb les fórmules de mols, nombre de partícules, puresa, reactiu limitant i rendiment.',
                table_headers: ['Concepte', 'Fórmula', 'Unitats'],
                table_rows: [
                  ['Mols', 'n = m / M', 'm (g), M (g·mol⁻¹), n (mol)'],
                  ['Partícules', 'N = n · 6,022×10²³', 'Entitats (àtoms, molècules)'],
                  ['Puresa', 'm_pura = m_bruta · (% / 100)', 'Aplicar abans de passar a mols'],
                  ['Rendiment', 'n_real = n_teòric · (η / 100)', 'Aplicar al producte obtingut'],
                ],
                source_ref: 'SRC-QUI-01, p. 14',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-PRAC-1.1-01',
                title: 'Reactiu limitant i rendiment en síntesi d’NH₃ (S.1 · #1)',
                statement:
                  'Fem reaccionar 28,0 g de N₂ (M = 28,0 g·mol⁻¹) amb 12,0 g d’H₂ (M = 2,0 g·mol⁻¹) segons N₂(g) + 3 H₂(g) → 2 NH₃(g). Si el rendiment de la reacció és del 75 %, quants grams d’NH₃ (M = 17,0 g·mol⁻¹) s’obtindran?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Determinar reactiu limitant i aplicar el rendiment.',
                rule_id: 'QUI-SUPPORT-1BAT',
                correct_answer: '25,5 g d’NH₃ (reactiu limitant: N₂).',
                step_by_step_solution: [
                  '1. n(N₂) = 28,0 / 28,0 = 1,00 mol; n(H₂) = 12,0 / 2,0 = 6,00 mols.',
                  '2. Quocients: N₂: 1,00/1 = 1,00; H₂: 6,00/3 = 2,00 → limitant: N₂.',
                  '3. n_teòric(NH₃) = 2 × 1,00 = 2,00 mols → n_real = 2,00 × 0,75 = 1,50 mols → m = 1,50 × 17,0 = 25,5 g.',
                ],
                rubric: ['Identificació de N₂ limitant (0,4 p).', 'Aplicació estequiomètrica i rendiment 75 % (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-1.1-02',
                title: 'Puresa d’una mostra de carbonat de calci (S.1 · #2)',
                statement:
                  'En escalfar 50,0 g de pedra calcària impura (CaCO₃, M = 100,1 g·mol⁻¹) s’obtenen 17,6 g de CO₂ (M = 44,0 g·mol⁻¹) segons CaCO₃(s) → CaO(s) + CO₂(g). Calcula el percentatge de puresa en CaCO₃ de la pedra.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Calcular la puresa d’una mostra sòlida.',
                rule_id: 'QUI-SUPPORT-1BAT',
                correct_answer: '80,1 % de puresa (40,04 g de CaCO₃ pur).',
                step_by_step_solution: [
                  '1. n(CO₂) = 17,6 / 44,0 = 0,400 mols.',
                  '2. Relació 1:1 → n(CaCO₃ pur) = 0,400 mols → m = 0,400 × 100,1 = 40,04 g.',
                  '3. % puresa = (40,04 / 50,0) × 100 = 80,1 %.',
                ],
                rubric: ['Mols de CO₂ i massa de CaCO₃ pur (0,6 p).', 'Percentatge 80,1 % (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-1.1-03',
                title: 'Nombre de molècules i àtoms en una mostra (S.1 · #3)',
                statement:
                  'Calcula quantes molècules de metà (CH₄, M = 16,0 g·mol⁻¹) i quants àtoms d’hidrogen hi ha en 8,00 g de metà.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Convertir massa, mols i nombre de partícules.',
                rule_id: 'QUI-SUPPORT-1BAT',
                correct_answer: '3,01×10²³ molècules de CH₄ i 1,20×10²⁴ àtoms d’H.',
                step_by_step_solution: [
                  '1. n(CH₄) = 8,00 / 16,0 = 0,500 mols.',
                  '2. Molècules = 0,500 × 6,022×10²³ = 3,01×10²³.',
                  '3. Àtoms d’H = 4 × 3,01×10²³ = 1,20×10²⁴.',
                ],
                rubric: ['Mols i molècules (0,5 p).', 'Multiplicació per 4 àtoms d’H (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-1.1-04',
                title: 'Ajust estequiomètric i massa de reactiu necessari (S.1 · #4)',
                statement:
                  'Ajusta la reacció de combustió del butà (C₄H₁₀ + O₂ → CO₂ + H₂O) i calcula la massa d’oxigen (M = 32,0 g·mol⁻¹) necessària per cremar completament 29,0 g de butà (M = 58,0 g·mol⁻¹).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Ajustar equacions i resoldre estequiometria massa-massa.',
                rule_id: 'QUI-SUPPORT-1BAT',
                correct_answer: '2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O; calen 104 g d’O₂.',
                step_by_step_solution: [
                  '1. n(C₄H₁₀) = 29,0 / 58,0 = 0,500 mols.',
                  '2. Relació 2 : 13 (1 : 6,5) → n(O₂) = 0,500 × 6,5 = 3,25 mols → m(O₂) = 3,25 × 32,0 = 104 g.',
                ],
                rubric: ['Equació ajustada (0,4 p).', 'Càlcul 104 g d’O₂ (0,6 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-P11-01',
              'CARD-QUI-P11-02',
              'CARD-QUI-P11-03',
              'CARD-QUI-P11-04',
              'CARD-QUI-P11-05',
            ],
            prerequisites: [],
            related_subtopics: ['QUI-2.1.2', 'QUI-2.5.2'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-PRAC-1.2',
            topic_id: 'QUI-TP.1',
            block_id: 'QUI-PRAC-SEG',
            subject: 'QUIMICA',
            code: 'S.2',
            title: 'Llei dels gasos ideals i concentració de dissolucions',
            verification_status: 'SUPPORT_ONLY',
            is_support_content: true,
            rule_ids: ['QUI-SUPPORT-1BAT'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Altres precisions, p. 14',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Aplicar P·V = n·R·T en càlculs estequiomètrics i d’equilibri.',
              'Expressar i calcular concentracions (molaritat M, % en massa, g·L⁻¹, fracció molar).',
              'Exclusions explícites (p. 14): llei de Graham, gasos reals, liquació, relació T–Ec mitjana.',
            ],
            key_concepts: ['P·V = n·R·T (R = 0,082 atm·L·mol⁻¹·K⁻¹)', 'Molaritat i % en massa'],
            theory_summary:
              'Contingut de suport (1r de Batxillerat): imprescindible per calcular pressions parcials o mols de gasos i concentracions inicials de dissolucions. S’exclouen explícitament la llei de Graham, els gasos reals i la liquació.',
            theory_sections: [
              {
                title: '1. Equació dels gasos ideals, pressions parcials i conversions d’unitats',
                body: 'Un gas ideal compleix:\n  P · V = n · R · T\n• Unitats recomanades: P en atm, V en litres (L), T en kelvins (T(K) = t(°C) + 273,15) i R = 0,082 atm·L·mol⁻¹·K⁻¹ (o en bar amb R = 0,0831 bar·L·mol⁻¹·K⁻¹).\n• Conversions de pressió i volum: 1 atm = 1,013 bar = 760 mmHg = 101 325 Pa; 1 L = 1 dm³ = 1000 mL (cm³); 1 m³ = 1000 L.\n• Mescla de gasos (Dalton): P_total = Σ P_i, i la pressió parcial és P_i = χ_i · P_total (on χ_i = n_i / n_total és la fracció molar).\n\nExclusions PAU 2027 (p. 14): NO entren la llei de Graham, els gasos reals (Van der Waals), la liquació ni la relació T–energia cinètica mitjana.',
              },
              {
                title: '2. Expressió de la concentració de dissolucions i dilucions',
                body: '• Molaritat (M, mol·L⁻¹): M = n_solut / V_dissolució(L).\n• Concentració en massa (g·L⁻¹): c = m_solut(g) / V_dissolució(L) = M · M_solut.\n• Percentatge en massa (%): % = (m_solut / m_dissolució) · 100. Per passar de % en massa i densitat ρ (en g·mL⁻¹ = kg·L⁻¹) a molaritat: pren 1 L (1000 mL), calcula m_dissolució = 1000 · ρ, aplica el % per trobar m_solut i divideix per M_solut!\n• Dilució (en afegir dissolvent es conserven els mols de solut): M₁ · V₁ = M₂ · V₂.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-PRAC12-CONC',
                title: 'Conversions entre unitats i expressions de concentració',
                kind: 'table',
                description: 'Taula ràpida de suport per a càlculs de gasos i dissolucions.',
                didactic_purpose: 'Dominar el pas de reactius comercials (% massa + densitat) a molaritat.',
                alt_text: 'Taula amb les fórmules de gasos ideals, molaritat, percentatge en massa, g/L, fracció molar i dilució.',
                table_headers: ['Magnitud', 'Fórmula', 'Unitats i precaució'],
                table_rows: [
                  ['Gasos ideals', 'P · V = n · R · T', 'T en K = °C + 273,15; R = 0,082 (atm·L) o 0,0831 (bar·L)'],
                  ['Molaritat (M)', 'M = n_solut / V_dissolució', 'V en litres (L) de dissolució total'],
                  ['% en massa + ρ → M', 'M = (10 · ρ(g/mL) · %) / M_solut', 'Passa primer per 1 L (1000 mL) per no memoritzar'],
                  ['Dilució', 'M₁ · V₁ = M₂ · V₂', 'Només vàlida quan s’afegeix dissolvent pur'],
                ],
                source_ref: 'SRC-QUI-01, p. 14',
              },
              {
                resource_id: 'VIS-QUI-PRAC12-CONV',
                title: 'Conversions d’unitats imprescindibles',
                kind: 'schema',
                description: 'Factors de conversió freqüents als problemes PAU.',
                didactic_purpose: 'Factors de conversió freqüents als problemes PAU.',
                alt_text: 'Esquema visual: Conversions d’unitats imprescindibles.',
                summary_points: [
                  'Pressió: 1 atm = 760 mmHg = 1,013 bar = 101 325 Pa.',
                  'Volum: 1 L = 1 dm³ = 1000 mL = 1000 cm³.',
                  'Temperatura: T(K) = t(°C) + 273,15.',
                ],
                source_ref: 'SRC-QUI-01, p. 14',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-PRAC-1.2-01',
                title: 'Molaritat d’un àcid comercial a partir de % i densitat (S.2 · #1)',
                statement:
                  'Una ampolla d’àcid clorhídric concentrat (HCl, M = 36,46 g·mol⁻¹) indica una riquesa del 37 % en massa i una densitat d’1,19 g·mL⁻¹.\na) Calcula la molaritat de l’HCl concentrat.\nb) Quin volum d’aquest àcid concentrat cal prendre per preparar 500 mL d’HCl 0,50 M?',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Convertir % en massa i densitat a molaritat i calcular dilucions.',
                rule_id: 'QUI-SUPPORT-1BAT',
                correct_answer: 'a) 12,1 M; b) 20,7 mL.',
                step_by_step_solution: [
                  '1. En 1 L (1000 mL): m_dissolució = 1000 × 1,19 = 1190 g.',
                  '2. m(HCl) = 1190 × 0,37 = 440,3 g → n = 440,3 / 36,46 = 12,08 mols → M = 12,1 M.',
                  '3. Dilució: 12,08 · V₁ = 0,50 × 500 mL → V₁ = 250 / 12,08 = 20,7 mL.',
                ],
                rubric: ['Molaritat 12,1 M (0,6 p).', 'Volum de dilució 20,7 mL (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-1.2-02',
                title: 'Càlcul de massa molar amb la llei dels gasos ideals (S.2 · #2)',
                statement:
                  'Una mostra de 2,20 g d’un gas desconegut ocupa un volum d’1,23 L a 27 °C i 760 mmHg. Calcula la massa molar del gas. (R = 0,082 atm·L·mol⁻¹·K⁻¹).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar P·V = n·R·T i convertir mmHg i °C.',
                rule_id: 'QUI-SUPPORT-1BAT',
                correct_answer: '44,0 g·mol⁻¹.',
                step_by_step_solution: [
                  '1. P = 760 mmHg = 1,00 atm; T = 27 + 273 = 300 K.',
                  '2. n = P·V / (R·T) = (1,00 × 1,23) / (0,082 × 300) = 0,0500 mols.',
                  '3. M = m / n = 2,20 / 0,0500 = 44,0 g·mol⁻¹.',
                ],
                rubric: ['Conversions atm i K (0,4 p).', 'M = 44,0 g·mol⁻¹ (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-1.2-03',
                title: 'Pressions parcials en una mescla gasosa (S.2 · #3)',
                statement:
                  'Un recipient de 10,0 L a 300 K conté 0,30 mols d’N₂ i 0,20 mols d’O₂. Calcula la pressió total i la pressió parcial de cada gas.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Calcular pressions parcials i fraccions molars.',
                rule_id: 'QUI-SUPPORT-1BAT',
                correct_answer: 'P_total = 1,23 atm; P(N₂) = 0,738 atm; P(O₂) = 0,492 atm.',
                step_by_step_solution: [
                  '1. n_total = 0,30 + 0,20 = 0,50 mols → P_total = (0,50 × 0,082 × 300) / 10,0 = 1,23 atm.',
                  '2. χ(N₂) = 0,30/0,50 = 0,60 → P(N₂) = 0,60 × 1,23 = 0,738 atm; P(O₂) = 0,40 × 1,23 = 0,492 atm.',
                ],
                rubric: ['P_total = 1,23 atm (0,5 p).', 'Pressions parcials correctes (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-1.2-04',
                title: 'Conversió de g·L⁻¹ a molaritat i fracció molar (S.2 · #4)',
                statement:
                  'Dissolem 18,0 g de glucosa (C₆H₁₂O₆, M = 180 g·mol⁻¹) en 180 g d’aigua (M = 18,0 g·mol⁻¹), obtenint 190 mL de dissolució. Calcula la concentració en g·L⁻¹, la molaritat i la fracció molar de glucosa.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Calcular g·L⁻¹, molaritat i fracció molar.',
                rule_id: 'QUI-SUPPORT-1BAT',
                correct_answer: '94,7 g·L⁻¹; 0,526 M; χ(glucosa) = 9,90×10⁻³.',
                step_by_step_solution: [
                  '1. c = 18,0 g / 0,190 L = 94,7 g·L⁻¹.',
                  '2. n(glucosa) = 18,0 / 180 = 0,100 mols → M = 0,100 / 0,190 = 0,526 M.',
                  '3. n(H₂O) = 180 / 18,0 = 10,0 mols → χ = 0,100 / (10,0 + 0,100) = 9,90×10⁻³.',
                ],
                rubric: ['g·L⁻¹ i M (0,5 p).', 'Fracció molar (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-P12-01',
              'CARD-QUI-P12-02',
              'CARD-QUI-P12-03',
              'CARD-QUI-P12-04',
              'CARD-QUI-P12-05',
            ],
            prerequisites: ['QUI-PRAC-1.1'],
            related_subtopics: ['QUI-2.3.2', 'QUI-2.4.5'],
            content_status: 'complete',
          },
        ],
      },
      {
        topic_id: 'QUI-TP.2',
        block_id: 'QUI-PRAC-SEG',
        subject: 'QUIMICA',
        code: 'Pràctiques',
        title: 'Treballs pràctics avaluables de 2n de Batxillerat',
        description:
          'Pràctiques 2.1, 2.2, 2.3, 2.4 i 2.6 avaluables per interpretació/anàlisi; 2.4 i 2.6 també per descripció de procediments. (Excloses 2.5 i 2.7.)',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-PRAC-2.1',
            topic_id: 'QUI-TP.2',
            block_id: 'QUI-PRAC-SEG',
            subject: 'QUIMICA',
            code: '2.1–2.2',
            title: 'Pràctiques de calor de reacció (2.1) i cinètica química (2.2)',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-PRAC-INTERP'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 4. Treballs pràctics, p. 15',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Interpretar i analitzar dades experimentals de calorimetria (determinació de ΔH) i de velocitat de reacció.',
            ],
            key_concepts: ['Calorimetria (Q = m·c·ΔT)', 'Mesura de velocitats experimentals'],
            theory_summary:
              'Avaluables a les PAU 2027 dins la tipologia «Interpretació i anàlisi de treballs experimentals».',
            theory_sections: [
              {
                title: '1. Pràctica 2.1: Calorimetria a pressió constant (calor de reacció)',
                body: 'En un calorímetre o vas aïllat (a pressió constant), la calor alliberada per una reacció exotèrmica en dissolució aquosa escalfa el medi:\n  Q_absorbit = m · c_e · (T_final − T_inicial)\n(on c_e(aigua) ≈ 4,18 J·g⁻¹·K⁻¹ i m és la massa total de dissolució).\nPer conservació de l’energia (en un calorímetre ideal sense pèrdues): Q_reacció = −Q_absorbit. Dividint pels mols de reactiu limitant s’obté ΔH en kJ·mol⁻¹ (signe negatiu si T puja).',
              },
              {
                title: '2. Pràctica 2.2: Anàlisi experimental de cinètica química',
                body: 'S’avalua la interpretació de dades de velocitat (temps de desaparició d’un reactiu, volum de gas recollit amb el temps, o aparició de terbolesa com en la reacció tiosulfat + HCl). Si disminueix el temps Δt per assolir una mateixa fita, la velocitat mitjana (∝ 1/Δt) és més gran. Cal saber identificar la variable independent (T, concentració, mida de partícula) i interpretar les gràfiques experimentals.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-PRAC21-CAL',
                title: 'Balanç calorimètric en dissolució aquosa',
                kind: 'schema',
                description: 'Pas de ΔT mesurada a ΔH molar.',
                didactic_purpose: 'Pas de ΔT mesurada a ΔH molar.',
                alt_text: 'Esquema visual: Balanç calorimètric en dissolució aquosa.',
                summary_points: [
                  '1. Q_dissolució = m_total · c_e · ΔT (en J).',
                  '2. Q_reacció = −Q_dissolució (si ΔT > 0, reacció exotèrmica ΔH < 0).',
                  '3. ΔH_molar = Q_reacció / n_limitant (expressat en kJ·mol⁻¹).',
                ],
                source_ref: 'SRC-QUI-01, p. 15',
              },
              {
                resource_id: 'VIS-QUI-PRAC21-TIP',
                title: 'Tipologia d’avaluació oficial (p. 15)',
                kind: 'table',
                description: 'Què es pot preguntar de les pràctiques 2.1 i 2.2.',
                didactic_purpose: 'Distingir interpretació d’anàlisi de descripció de procediments.',
                alt_text: 'Taula que mostra que 2.1 i 2.2 s’avaluen per interpretació i anàlisi de dades, no per memorització de protocol.',
                table_headers: ['Pràctica', 'Tipologia avaluable PAU 2027', 'Focus principal'],
                table_rows: [
                  ['2.1 Calor de reacció', 'Interpretació i anàlisi de dades', 'Càlcul de ΔH des de m·c·ΔT i fonts d’error (pèrdues tèrmiques)'],
                  ['2.2 Cinètica química', 'Interpretació i anàlisi de dades', 'Comparar temps de reacció i justificar per teoria de col·lisions'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 4, p. 15',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-PRAC-2.1-01',
                title: 'Determinació calorimètrica d’entalpia de neutralització (2.1 · #1)',
                statement:
                  'En un calorímetre ideal es barregen 50,0 mL d’HCl 1,0 M i 50,0 mL de NaOH 1,0 M, tots dos a 20,0 °C. La temperatura màxima assolida és 26,8 °C. Suposant massa total 100 g i c_e = 4,18 J·g⁻¹·K⁻¹, calcula ΔH_neut en kJ·mol⁻¹.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Interpretar dades de calorimetria per determinar ΔH.',
                rule_id: 'QUI-PRAC-INTERP',
                correct_answer: 'ΔH_neut = −56,8 kJ·mol⁻¹.',
                step_by_step_solution: [
                  '1. Q_diss = 100 g × 4,18 J·g⁻¹·K⁻¹ × (26,8 − 20,0) K = 2842,4 J → Q_reacció = −2,842 kJ.',
                  '2. Mols d’aigua formats = 0,050 L × 1,0 M = 0,050 mols.',
                  '3. ΔH_neut = −2,842 kJ / 0,050 mols = −56,8 kJ·mol⁻¹.',
                ],
                rubric: ['Càlcul de Q i signe negatiu (0,5 p).', 'Divisió per 0,050 mols → −56,8 kJ·mol⁻¹ (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.1-02',
                title: 'Fonts d’error experimental en calorimetria (2.1 · #2)',
                statement:
                  'Per què el valor experimental de |ΔH| obtingut amb un vas de precipitats senzill sense tapa sol ser lleugerament inferior al valor teòric de taules?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Analitzar fonts d’error en experiments de calorimetria.',
                rule_id: 'QUI-PRAC-INTERP',
                correct_answer:
                  'Perquè part de la calor alliberada es perd cap a l’aire i les parets del recipient (el sistema no és perfectament adiabàtic), de manera que l’augment de temperatura mesurat ΔT és menor que el teòric.',
                step_by_step_solution: [
                  '1. Pèrdua de calor a l’entorn / capacitat calorífica del recipient no comptabilitzada.',
                  '2. Menor ΔT → menor |ΔH| calculat.',
                ],
                rubric: ['Identifica pèrdues de calor a l’entorn (0,6 p).', 'Relaciona amb menor ΔT (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.1-03',
                title: 'Interpretació d’un experiment cinètic de terbolesa (2.2 · #3)',
                statement:
                  'En mesurar el temps t que triga a ocultar-se una creu sota un matràs quan reaccionen Na₂S₂O₃ i HCl (formació de S col·loïdal) s’obté: a 20 °C, t = 80 s; a 40 °C, t = 22 s; i a 20 °C diluint a la meitat el Na₂S₂O₃, t = 160 s.\na) Quina relació té la velocitat amb el temps t?\nb) Interpreta les diferències observades.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Interpretar dades experimentals de cinètica química.',
                rule_id: 'QUI-PRAC-INTERP',
                correct_answer:
                  'a) La velocitat és inversament proporcional al temps (v ∝ 1/t). b) A 40 °C la velocitat gairebé es quadruplica perquè més col·lisions superen E_a; en reduir la concentració a la meitat es duplica el temps (la velocitat es redueix a la meitat, ordre 1 en tiosulfat).',
                step_by_step_solution: [
                  '1. Mateixa quantitat de sofre format en menys temps → major velocitat.',
                  '2. Comparar 20 °C vs. 40 °C i concentració ×½.',
                ],
                rubric: ['Relació v ∝ 1/t (0,4 p).', 'Interpretació de T i concentració (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.1-04',
                title: 'Mesura experimental de gas desprès en cinètica (2.2 · #4)',
                statement:
                  'Un muntatge recull en una xeringa de gasos el volum de CO₂ alliberat cada 10 s en reaccionar CaCO₃ amb HCl. Com s’identifica a la gràfica V(CO₂) vs. temps el moment en què la velocitat és màxima i el moment en què la reacció s’acaba?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Interpretar corbes cinètiques experimentals.',
                rule_id: 'QUI-PRAC-INTERP',
                correct_answer:
                  'La velocitat és màxima al principi (t = 0), on el pendent de la corba ΔV/Δt és més pronunciat (concentració màxima de reactius). La reacció s’acaba quan la corba es torna horitzontal (pendent = 0, volum constant).',
                step_by_step_solution: [
                  '1. Pendent de V vs. t = velocitat.',
                  '2. Màxim pendent a t = 0; pendent nul al final.',
                ],
                rubric: ['Pendent màxim inicial (0,5 p).', 'Línia horitzontal final (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-P21-01',
              'CARD-QUI-P21-02',
              'CARD-QUI-P21-03',
              'CARD-QUI-P21-04',
              'CARD-QUI-P21-05',
            ],
            prerequisites: ['QUI-2.1.2', 'QUI-2.2.3'],
            related_subtopics: [],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-PRAC-2.3',
            topic_id: 'QUI-TP.2',
            block_id: 'QUI-PRAC-SEG',
            subject: 'QUIMICA',
            code: '2.3',
            title: 'Pràctica d’observació del desplaçament de l’equilibri (2.3)',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-PRAC-INTERP'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 4. Treballs pràctics, p. 15',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Interpretar observacions experimentals (canvis de color, precipitació) en variar concentració, pressió o temperatura.',
            ],
            key_concepts: ['Desplaçament experimental', 'Le Châtelier al laboratori'],
            theory_summary:
              'Avaluable dins «Interpretació i anàlisi de treballs experimentals» (SRC-QUI-01, p. 15).',
            theory_sections: [
              {
                title: '1. Equilibris cromàtics clàssics al laboratori',
                body: 'Al laboratori de Química, el principi de Le Châtelier s’observa directament mitjançant canvis de color o aparició/desaparició de precipitats:\n• Equilibri cromat–dicromat: 2 CrO₄²⁻(aq, groc) + 2 H⁺(aq) ⇌ Cr₂O₇²⁻(aq, taronja) + H₂O(l).\n  – Afegir un àcid (H⁺ ↑) → vira a TARONJA; afegir NaOH (consumeix H⁺) → vira a GROC.\n• Equilibri del tiocianat de ferro(III): Fe³⁺(aq, groc pàl·lid) + SCN⁻(aq, incolor) ⇌ [Fe(SCN)]²⁺(aq, vermell sang).\n  – Afegir FeCl₃ o KSCN → s’intensifica el vermell sang; afegir NaF o PO₄³⁻ (segresten Fe³⁺) → es decolora.\n• Equilibri gasós NO₂/N₂O₄: 2 NO₂(g, marró vermellós) ⇌ N₂O₄(g, incolor), ΔH < 0.\n  – Escalfar en bany calent → s’enfosqueix (cap a NO₂, endotèrmic); refredar amb gel → s’aclareix (cap a N₂O₄, exotèrmic).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-PRAC23-COL',
                title: 'Observacions experimentals de Le Châtelier',
                kind: 'table',
                description: 'Canvis macroscòpics observats en pertorbar equilibris de laboratori.',
                didactic_purpose: 'Interpretar el sentit del desplaçament i el signe de ΔH a partir del color.',
                alt_text: 'Taula amb els tres equilibris visuals clàssics (cromat/dicromat, FeSCN2+, NO2/N2O4) i el canvi de color davant pertorbacions.',
                table_headers: ['Sistema en equilibri', 'Pertorbació aplicada', 'Observació visual i conclusió'],
                table_rows: [
                  ['CrO₄²⁻ (groc) + H⁺ ⇌ Cr₂O₇²⁻ (taronja)', 'Addició d’HCl / NaOH', 'HCl → taronja (dreta); NaOH → groc (esquerra)'],
                  ['Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺ (vermell)', 'Addició de KSCN', 'Vermell més intens (desplaçament cap als productes)'],
                  ['2 NO₂ (marró) ⇌ N₂O₄ (incolor)', 'Augment de T / Compressió', 'Més T → més marró (inversa endotèrmica); menys V → més clar (menys mols)'],
                ],
                source_ref: 'SRC-QUI-01, Apartat 4, p. 15',
              },
              {
                resource_id: 'VIS-QUI-PRAC23-CON',
                title: 'Com deduir si una reacció és exo o endotèrmica des d’un experiment',
                kind: 'schema',
                description: 'Regla directa a partir del bany tèrmic.',
                didactic_purpose: 'Regla directa a partir del bany tèrmic.',
                alt_text: 'Esquema visual: Com deduir si una reacció és exo o endotèrmica des d’un experiment.',
                summary_points: [
                  'Si en escalfar augmenta el color dels productes → la reacció directa és ENDOTÈRMICA (ΔH > 0).',
                  'Si en refredar augmenta el color dels productes → la reacció directa és EXOTÈRMICA (ΔH < 0).',
                ],
                source_ref: 'SRC-QUI-01, Apartat 4, p. 15',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-PRAC-2.3-01',
                title: 'Equilibri cromat–dicromat al tub d’assaig (2.3 · #1)',
                statement:
                  'En un tub amb K₂CrO₄ (groc) s’hi afegeixen unes gotes d’H₂SO₄ diluït i la dissolució es torna taronja. Després s’hi afegeix NaOH fins a recuperar el color groc. Escriu l’equació d’equilibri i explica tots dos canvis.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Interpretar desplaçaments cromàtics per canvi de concentració.',
                rule_id: 'QUI-PRAC-INTERP',
                correct_answer:
                  '2 CrO₄²⁻(groc) + 2 H⁺ ⇌ Cr₂O₇²⁻(taronja) + H₂O. L’H₂SO₄ aporta H⁺ i desplaça cap a Cr₂O₇²⁻ (taronja); la NaOH aporta OH⁻ que neutralitzen els H⁺ (H⁺ + OH⁻ → H₂O) i desplacen cap a CrO₄²⁻ (groc).',
                step_by_step_solution: [
                  '1. H⁺ augmenta → dreta (taronja).',
                  '2. OH⁻ elimina H⁺ → esquerra (groc).',
                ],
                rubric: ['Equació correcta (0,4 p).', 'Explicació dels dos viratges (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.3-02',
                title: 'Deducció del signe de ΔH en l’equilibri NO₂/N₂O₄ (2.3 · #2)',
                statement:
                  'Una ampolla tancada amb la mescla 2 NO₂(g, marró) ⇌ N₂O₄(g, incolor) es torna pràcticament incolora en submergir-la en gel (0 °C) i marró fosc en posar-la en aigua a 80 °C. Dedueix si la dimerització del NO₂ cap a N₂O₄ és exotèrmica o endotèrmica.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Dedur el signe de ΔH a partir d’observacions experimentals de temperatura.',
                rule_id: 'QUI-PRAC-INTERP',
                correct_answer:
                  'És exotèrmica (ΔH < 0), perquè en refredar es desplaça cap a la formació de N₂O₄ (incolor) i en escalfar es desplaça en sentit invers cap a NO₂ (marró, sentit endotèrmic).',
                step_by_step_solution: [
                  '1. T ↓ afavoreix el sentit exotèrmic → cap a N₂O₄ → directa exotèrmica.',
                ],
                rubric: ['Conclusió exotèrmica (0,4 p).', 'Justificació correcta per Le Châtelier (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.3-03',
                title: 'Efecte de la pressió en una xeringa amb NO₂/N₂O₄ (2.3 · #3)',
                statement:
                  'Si comprimim bruscament l’èmbol d’una xeringa tancada amb 2 NO₂(g, marró) ⇌ N₂O₄(g, incolor), primer s’enfosqueix un instant i després s’aclareix respecte a l’instant de màxima compressió. Explica tots dos fets.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Interpretar canvis experimentals de volum/pressió.',
                rule_id: 'QUI-PRAC-INTERP',
                correct_answer:
                  'En reduir el volum, inicialment augmenta la concentració de tots dos gasos (enfosquiment instantani). Tot seguit, l’augment de pressió desplaça l’equilibri cap on hi ha menys mols de gas (2 mols NO₂ → 1 mol N₂O₄ incolor), aclarint parcialment el color.',
                step_by_step_solution: [
                  '1. Primer: [NO₂] = n/V puja bruscament.',
                  '2. Després: Le Châtelier desplaça cap a N₂O₄ (menys mols de gas).',
                ],
                rubric: ['Augment inicial de concentració (0,4 p).', 'Desplaçament cap a N₂O₄ per menys mols de gas (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.3-04',
                title: 'Equilibri [Fe(SCN)]²⁺ i addició d’aigua o reactius (2.3 · #4)',
                statement:
                  'En l’equilibri Fe³⁺(aq) + SCN⁻(aq) ⇌ [Fe(SCN)]²⁺(aq, vermell), què observarem si afegim uns cristalls de FeCl₃ sòlid? I si afegim un reactiu que precipita el Fe³⁺ com a Fe(OH)₃?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Predir canvis experimentals per Le Châtelier.',
                rule_id: 'QUI-PRAC-INTERP',
                correct_answer:
                  'En afegir FeCl₃ augmenta [Fe³⁺] i el color vermell s’intensifica (desplaçament cap a la dreta). En precipitar Fe³⁺ disminueix [Fe³⁺] i el color vermell s’atenua (desplaçament cap a l’esquerra).',
                step_by_step_solution: [
                  '1. FeCl₃ aporta Fe³⁺ → dreta.',
                  '2. Precipitació retira Fe³⁺ → esquerra.',
                ],
                rubric: ['Intensificació amb FeCl₃ (0,5 p).', 'Atenuació en retirar Fe³⁺ (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-P23-01',
              'CARD-QUI-P23-02',
              'CARD-QUI-P23-03',
              'CARD-QUI-P23-04',
              'CARD-QUI-P23-05',
            ],
            prerequisites: ['QUI-2.3.3'],
            related_subtopics: [],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-PRAC-2.4',
            topic_id: 'QUI-TP.2',
            block_id: 'QUI-PRAC-SEG',
            subject: 'QUIMICA',
            code: '2.4',
            title: 'Pràctica de volumetries àcid-base i preparació de dissolucions (2.4)',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-PRAC-PROC', 'QUI-B3-AB-VALORACIONES'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 4. Treballs pràctics (2.4), p. 15',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Descriure procediments i material per preparar dissolucions (des de sòlid o dissolució concentrada) i fer volumetries àcid-base.',
              'Interpretar corbes de valoració, variació de pH en diluir i intervals de viratge d’indicadors.',
            ],
            key_concepts: [
              'Matràs aforat, pipeta aforada, bureta, Erlenmeyer',
              'Corba de valoració àcid fort / base forta',
              'Elecció d’indicador',
            ],
            theory_summary:
              'És una de les dues pràctiques avaluables tant en «Descripció de procediments experimentals (amb material i estris)» com en «Interpretació i anàlisi» (SRC-QUI-01, p. 15).',
            theory_sections: [
              {
                title: '1. Procediment de preparació d’una dissolució al laboratori',
                body: '• A partir d’un solut sòlid (p. ex. 250 mL de NaOH 0,10 M):\n  1. Calcular la massa necessària i pesar-la en un vidre de rellotge o vas de precipitats amb balança.\n  2. Dissoldre-la amb una mica d’aigua destil·lada al vas de precipitats agitant amb vareta de vidre.\n  3. Transferir quantitativament al matràs aforat de 250 mL mitjançant un embut i esbandir el vas diverses vegades amb aigua destil·lada abocant-la al matràs.\n  4. Enrasar amb aigua destil·lada fins a la marca d’aforament (fent coincidir la base del menisc amb la línia, els darrers mL amb comptagotes), tapar i homogeneïtzar invertint.\n• A partir d’un líquid concentrat (p. ex. HCl): calcular el volum amb M₁V₁ = M₂V₂, mesurar-lo amb pipeta aforada (amb prepipeta) i abocar-lo dins el matràs aforat amb una mica d’aigua prèvia (sobretot en àcids concentrats com H₂SO₄: «àcid sobre aigua, mai aigua sobre àcid»!) abans d’enrasar.',
              },
              {
                title: '2. Material específic i corba de valoració àcid-base',
                body: '• Material volumètric de precisió: matràs aforat (preparar dissolucions), pipeta aforada (mesurar alíquota exacta), bureta (afegir i mesurar el volum de valorant). El vas de precipitats i l’Erlenmeyer NO són material volumètric de precisió!\n• Corba de valoració (pH vs. V_valorant): presenta una zona inicial suau, un salt molt vertical al voltant del punt d’equivalència i una zona final suau. L’indicador triat ha de tenir el seu interval de viratge dins del tram vertical de la corba.',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-PRAC24-MAT',
                title: 'Funció de cada estri de laboratori en la Pràctica 2.4',
                kind: 'table',
                description: 'Material imprescindible en descripcions de procediment PAU.',
                didactic_purpose: 'No confondre matràs aforat, Erlenmeyer, pipeta i bureta.',
                alt_text: 'Taula dels estris de preparació de dissolucions i valoracions (balança, vas de precipitats, matràs aforat, pipeta aforada, bureta, Erlenmeyer).',
                table_headers: ['Instrument', 'Precisió', 'Funció concreta'],
                table_rows: [
                  ['Matràs aforat', 'Alta (un sol volum)', 'Preparar i enrasar dissolucions de volum exacte'],
                  ['Pipeta aforada (+ prepipeta)', 'Alta', 'Mesurar un volum exacte d’alíquota per transferir-lo'],
                  ['Bureta (+ suport i pinça)', 'Alta (graduada)', 'Afegir gota a gota i mesurar el volum de valorant consumit'],
                  ['Matràs Erlenmeyer', 'Baixa (només orientativa)', 'Contenir la mostra + indicador i agitar sense esquitxar'],
                ],
                source_ref: 'SRC-QUI-01, Pràctica 2.4, p. 15',
              },
              {
                resource_id: 'VIS-QUI-PRAC24-ENRAS',
                title: 'Bona pràctica d’enrasament i seguretat en diluir àcids',
                kind: 'schema',
                description: 'Normes experimentals clau.',
                didactic_purpose: 'Normes experimentals clau.',
                alt_text: 'Esquema visual: Bona pràctica d’enrasament i seguretat en diluir àcids.',
                summary_points: [
                  'Enrasar amb la base del menisc tangent a la línia d’aforament, mirant perpendicularment a l’altura dels ulls.',
                  'En diluir àcids concentrats (p. ex. H₂SO₄): afegir sempre l’àcid lentament sobre l’aigua (mai aigua sobre àcid) per dissipar la calor exotèrmica.',
                ],
                source_ref: 'SRC-QUI-01, Pràctica 2.4, p. 15',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-PRAC-2.4-01',
                title: 'Descripció de la preparació de 250 mL de NaOH 0,10 M (2.4 · #1)',
                statement:
                  'Descriu pas a pas el procediment experimental i el material necessari per preparar 250 mL d’una dissolució aquosa de NaOH 0,10 M a partir de NaOH sòlid (M = 40,0 g·mol⁻¹).',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Descriure procediments i material per preparar dissolucions des de sòlid.',
                rule_id: 'QUI-PRAC-PROC',
                correct_answer:
                  'Es pesen 1,00 g de NaOH en un vas de precipitats amb balança, es dissolen en poca aigua destil·lada amb vareta de vidre, es transfereixen amb embut a un matràs aforat de 250 mL esbandint el vas, s’enrasa amb aigua destil·lada (comptagotes al final) fins al menisc, es tapa i s’homogeneïtza.',
                step_by_step_solution: [
                  '1. Càlcul: m = 0,10 M × 0,250 L × 40,0 g·mol⁻¹ = 1,00 g.',
                  '2. Pesada, dissolució prèvia al vas, transferència amb rentats, enrasament al matràs aforat i homogeneïtzació.',
                ],
                rubric: ['Càlcul d’1,00 g (0,25 p).', 'Material correcte (0,35 p).', 'Seqüència correcta sense dissoldre directament al matràs ni oblidar enrasar (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.4-02',
                title: 'Preparació d’una dissolució diluïda d’HCl des de concentrat (2.4 · #2)',
                statement:
                  'Com prepararies 100 mL d’HCl 0,50 M a partir d’un HCl 5,0 M ja disponible? Indica el volum a prendre, el material i les precaucions.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Descriure preparació de dissolucions des de dissolució concentrada.',
                rule_id: 'QUI-PRAC-PROC',
                correct_answer:
                  'Cal prendre 10,0 mL d’HCl 5,0 M amb una pipeta aforada (usant prepipeta, mai amb la boca) i abocar-los en un matràs aforat de 100 mL que contingui una mica d’aigua destil·lada prèvia. Després s’enrasa fins a 100 mL amb aigua destil·lada, es tapa i s’homogeneïtza.',
                step_by_step_solution: [
                  '1. 5,0 · V₁ = 0,50 × 100 → V₁ = 10,0 mL.',
                  '2. Pipeta aforada + matràs aforat de 100 mL + aigua prèvia + enrasar.',
                ],
                rubric: ['Càlcul 10,0 mL (0,3 p).', 'Pipeta aforada i matràs aforat de 100 mL (0,4 p).', 'Prepipeta i aigua prèvia (0,3 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.4-03',
                title: 'Elecció de material adequat vs. inadequat (2.4 · #3)',
                statement:
                  'Per fer una volumetria àcid-base, un alumne mesura 25 mL de mostra amb un vas de precipitats i afegeix el valorant amb una proveta. Indica per què és incorrecte i quin material ha d’utilitzar en el seu lloc.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Seleccionar el material volumètric adequat.',
                rule_id: 'QUI-PRAC-PROC',
                correct_answer:
                  'El vas de precipitats i la proveta no tenen prou precisió volumètrica per a una anàlisi quantitativa (i la proveta no permet dosificar gota a gota). Ha d’utilitzar una pipeta aforada per mesurar els 25 mL de mostra (abocant-los en un Erlenmeyer) i una bureta per dosificar i mesurar el valorant.',
                step_by_step_solution: [
                  '1. Mostra → pipeta aforada + Erlenmeyer.',
                  '2. Valorant → bureta.',
                ],
                rubric: ['Critica la manca de precisió/dosificació (0,4 p).', 'Substitueix per pipeta aforada, Erlenmeyer i bureta (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.4-04',
                title: 'Interpretació d’una corba de valoració (2.4 · #4)',
                statement:
                  'En valorar 25,0 mL d’HCl amb NaOH 0,10 M s’obté un salt brusc de pH entre 3,5 i 10,5 als 20,0 mL de NaOH afegits. Quin pH hi ha al punt d’equivalència, quina concentració tenia l’HCl i si servirien tant el blau de bromotimol (6,0–7,6) com la fenolftaleïna (8,2–10,0)?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Interpretar corbes de valoració i intervals de viratge.',
                rule_id: 'QUI-B3-AB-VALORACIONES',
                correct_answer:
                  'pH_eq = 7,0 (àcid fort + base forta); [HCl] = (0,10 × 20,0) / 25,0 = 0,080 M; sí, tots dos indicadors serveixen perquè els seus intervals de viratge cauen dins el salt vertical (3,5–10,5).',
                step_by_step_solution: [
                  '1. Àcid fort + base forta → pH_eq = 7,0.',
                  '2. 0,10 × 20,0 = [HCl] × 25,0 → [HCl] = 0,080 M.',
                  '3. Tots dos intervals estan inclosos entre 3,5 i 10,5.',
                ],
                rubric: ['pH = 7,0 (0,3 p).', '[HCl] = 0,080 M (0,4 p).', 'Validesa d’ambdós indicadors (0,3 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-P24-01',
              'CARD-QUI-P24-02',
              'CARD-QUI-P24-03',
              'CARD-QUI-P24-04',
              'CARD-QUI-P24-05',
            ],
            prerequisites: ['QUI-2.4.5', 'QUI-PRAC-1.2'],
            related_subtopics: ['QUI-PRAC-2.6'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-PRAC-2.6',
            topic_id: 'QUI-TP.2',
            block_id: 'QUI-PRAC-SEG',
            subject: 'QUIMICA',
            code: '2.6',
            title: 'Pràctica de determinació de la FEM d’una pila i electròlisi (2.6)',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-PRAC-PROC', 'QUI-B3-ELECTROQ'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 4. Treballs pràctics (2.6), p. 15',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Descriure el muntatge experimental per mesurar la FEM d’una pila galvànica (elèctrodes, dissolucions, pont salí, voltímetre).',
              'Descriure i analitzar la realització experimental d’una electròlisi (font de corrent continu, cuba electrolítica, elèctrodes).',
            ],
            key_concepts: ['Muntatge de pila i voltímetre', 'Cuba electrolítica i font de corrent continu'],
            theory_summary:
              'Juntament amb la 2.4, és avaluable tant per «Descripció de procediments experimentals» com per «Interpretació i anàlisi» (SRC-QUI-01, p. 15).',
            theory_sections: [
              {
                title: '1. Muntatge experimental per mesurar la FEM d’una pila galvànica',
                body: 'Per construir i mesurar la força electromotriu (FEM) d’una pila (p. ex. Zn/Cu):\n1. Preparar dos vasos de precipitats: un amb la làmina de Zn (prèviament polida amb paper de vidre per treure òxids) submergida en ZnSO₄(aq) 1 M, i l’altre amb la làmina de Cu en CuSO₄(aq) 1 M.\n2. Connectar totes dues dissolucions mitjançant un pont salí (tub en U ple d’una dissolució concentrada de KNO₃ o KCl amb taps de cotó o agar-agar als extrems).\n3. Connectar les dues làmines metàl·liques amb cables i pinces de cocodril a un voltímetre (pol negatiu al Zn i pol positiu al Cu) i llegir la diferència de potencial (FEM ≈ 1,10 V).',
              },
              {
                title: '2. Muntatge experimental d’una electròlisi',
                body: '1. En un únic vas o cuba electrolítica s’hi aboca l’electròlit (dissolució aquosa o sal fosa, p. ex. CuSO₄ o KI).\n2. S’hi introdueixen dos elèctrodes (p. ex. de grafit inert o metall) sense que es toquin.\n3. Es connecten a una FONT DE CORRENT CONTINU (pila o transformador DC, mai un voltímetre sol!): el pol positiu (+) s’uneix a l’ànode (on s’observa oxidació, p. ex. bombolles d’O₂ o coloració de I₂) i el pol negatiu (−) al càtode (on es diposita el metall o es desprèn H₂).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-PRAC26-MUNT',
                title: 'Comparació dels muntatges experimentals: Pila vs. Electròlisi',
                kind: 'table',
                description: 'Material específic de cada pràctica electroquímica.',
                didactic_purpose: 'No confondre els dos recipients amb pont salí i voltímetre (pila) amb la cuba única i font DC (electròlisi).',
                alt_text: 'Taula comparativa dels components del muntatge d’una pila galvànica i d’una cuba electrolítica.',
                table_headers: ['Component', 'Muntatge de pila galvànica', 'Muntatge d’electròlisi'],
                table_rows: [
                  ['Recipients', '2 vasos separats', '1 sola cuba electrolítica'],
                  ['Pont salí', 'Sí (imprescindible per tancar circuit)', 'No cal'],
                  ['Aparell connectat', 'Voltímetre (mesura la FEM generada)', 'Font de corrent continu + amperímetre/rellotge'],
                ],
                source_ref: 'SRC-QUI-01, Pràctica 2.6, p. 15',
              },
              {
                resource_id: 'VIS-QUI-PRAC26-PASSOS',
                title: 'Bones pràctiques abans de mesurar la FEM',
                kind: 'schema',
                description: 'Detalls experimentals valorats a les PAU.',
                didactic_purpose: 'Detalls experimentals valorats a les PAU.',
                alt_text: 'Esquema visual: Bones pràctiques abans de mesurar la FEM.',
                summary_points: [
                  'Polir les làmines metàl·liques amb paper de vidre per eliminar capes d’òxid superficial.',
                  'Assegurar que el pont salí està ple sense bombolles d’aire que tallin el contacte iònic.',
                ],
                source_ref: 'SRC-QUI-01, Pràctica 2.6, p. 15',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-PRAC-2.6-01',
                title: 'Descripció del muntatge d’una pila Zn–Cu (2.6 · #1)',
                statement:
                  'Descriu el material i els passos per muntar al laboratori una pila galvànica de Zn/Cu i mesurar-ne la força electromotriu.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Descriure el muntatge experimental per mesurar la FEM d’una pila.',
                rule_id: 'QUI-PRAC-PROC',
                correct_answer:
                  'Dos vasos amb ZnSO₄(aq) i CuSO₄(aq) 1 M, làmines polides de Zn i Cu submergides, un pont salí (tub en U amb KNO₃(aq) i taps porosos/cotó) connectant les dues dissolucions, i un voltímetre unit amb cables a les làmines per llegir la FEM.',
                step_by_step_solution: [
                  '1. Dues semicel·les separades + poliment d’elèctrodes.',
                  '2. Pont salí entre dissolucions.',
                  '3. Voltímetre en paral·lel entre elèctrodes.',
                ],
                rubric: ['Cita dos vasos, elèctrodes i dissolucions (0,4 p).', 'Pont salí i voltímetre (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.6-02',
                title: 'Error en treure el pont salí (2.6 · #2)',
                statement:
                  'Un cop muntada la pila Zn–Cu i llegit 1,10 V al voltímetre, traiem el pont salí. Què marcarà el voltímetre i per què?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Analitzar el paper experimental del pont salí.',
                rule_id: 'QUI-B3-ELECTROQ',
                correct_answer:
                  'Marcarà 0,00 V, perquè en treure el pont salí queda obert el circuit intern i no poden migrar ions per compensar l’acumulació de càrrega en les semicel·les.',
                step_by_step_solution: [
                  '1. Sense pont salí no es tanca el circuit.',
                  '2. S’atura la reacció i la FEM cau a zero.',
                ],
                rubric: ['Lectura 0 V (0,4 p).', 'Explicació de circuit obert / migració d’ions (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.6-03',
                title: 'Muntatge d’electròlisi amb font de corrent continu (2.6 · #3)',
                statement:
                  'Descriu el muntatge experimental per realitzar l’electròlisi d’una dissolució aquosa de CuSO₄ amb elèctrodes de grafit, indicant on es connecta el pol positiu i negatiu de la font i què s’observa en cada elèctrode.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Descriure i analitzar la realització experimental d’una electròlisi.',
                rule_id: 'QUI-PRAC-PROC',
                correct_answer:
                  'En un vas amb CuSO₄(aq) s’hi posen dos elèctrodes de grafit connectats a una font de corrent continu: el pol negatiu (−) al càtode (s’hi diposita coure metàl·lic vermellós) i el pol positiu (+) a l’ànode (s’hi desprenen bombolles d’O₂ per oxidació de l’aigua).',
                step_by_step_solution: [
                  '1. Cuba única + font de corrent continu (DC).',
                  '2. Càtode (−): Cu²⁺ + 2 e⁻ → Cu(s); Ànode (+): 2 H₂O → O₂ + 4 H⁺ + 4 e⁻.',
                ],
                rubric: ['Material (cuba, elèctrodes, font DC) (0,4 p).', 'Polaritat i observació al càtode i ànode (0,6 p).'],
              },
              {
                exercise_id: 'EX-QUI-PRAC-2.6-04',
                title: 'Electròlisi d’una dissolució de KI amb fenolftaleïna (2.6 · #4)',
                statement:
                  'En fer l’electròlisi d’una dissolució aquosa de KI amb unes gotes de fenolftaleïna, s’observa coloració groga/marró a l’ànode i coloració rosa + bombolles al càtode. Explica aquestes dues observacions experimentals.',
                is_original_pau_style: true,
                difficulty: 'intermediate',
                learning_objective: 'Interpretar observacions experimentals d’electròlisi.',
                rule_id: 'QUI-B3-ELECTROQ',
                correct_answer:
                  'A l’ànode (+) el I⁻ s’oxida a I₂ (color groc/marró: 2 I⁻ → I₂ + 2 e⁻). Al càtode (−) es redueix l’aigua formant H₂(g) (bombolles) i OH⁻ (2 H₂O + 2 e⁻ → H₂ + 2 OH⁻), fet que torna bàsic el medi i fa virar la fenolftaleïna a rosa.',
                step_by_step_solution: [
                  '1. Ànode: formació de I₂.',
                  '2. Càtode: formació d’H₂ i OH⁻.',
                ],
                rubric: ['Explicació del color groc/marró per I₂ a l’ànode (0,5 p).', 'Explicació de bombolles H₂ i rosa per OH⁻ al càtode (0,5 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-P26-01',
              'CARD-QUI-P26-02',
              'CARD-QUI-P26-03',
              'CARD-QUI-P26-04',
              'CARD-QUI-P26-05',
            ],
            prerequisites: ['QUI-2.5.4', 'QUI-2.5.5'],
            related_subtopics: ['QUI-PRAC-2.4'],
            content_status: 'complete',
          },
          {
            subtopic_id: 'QUI-PRAC-EXCL',
            topic_id: 'QUI-TP.2',
            block_id: 'QUI-PRAC-SEG',
            subject: 'QUIMICA',
            code: '2.5 / 2.7',
            title: 'Treballs pràctics no preguntables directament: Pràctica 2.5 i Models 3D (2.7)',
            verification_status: 'EXCLUDED_2027',
            is_excluded: true,
            exclusion_note:
              'Els treballs experimentals 2.5 (càlculs estequiomètrics i volumetries redox) i 2.7 (models moleculars 3D) queden exclosos com a pregunta directa de treball pràctic de 2n de Batxillerat (SRC-QUI-01, p. 15). ATENCIÓ: això NO exclou les volumetries redox com a saber avaluable del subapartat 2.5.2 (p. 8).',
            rule_ids: ['QUI-PRAC-25-27-EXCL'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 4 (exclusions de pregunta directa 2.5 i 2.7), p. 15',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: ['No avaluables com a pregunta directa de treball experimental a les PAU 2027.'],
            key_concepts: [],
            theory_summary:
              'Els treballs pràctics 2.5 i 2.7 no seran susceptibles de pregunta directa com a pràctica experimental de laboratori (p. 15). Tanmateix, les volumetries redox i els càlculs estequiomètrics continuen sent sabers plenament avaluables a l’apartat 2.5.2 (p. 8).',
            theory_sections: [],
            visual_resources: [],
            practice_exercises: [],
            flashcard_ids: [],
            prerequisites: [],
            related_subtopics: [],
            content_status: 'structured',
          },
        ],
      },
      {
        topic_id: 'QUI-TP.3',
        block_id: 'QUI-PRAC-SEG',
        subject: 'QUIMICA',
        code: 'CLP',
        title: 'Seguretat química i pictogrames CLP',
        description: 'Els 9 pictogrames oficials en forma de rombe i mesures preventives al laboratori (SRC-QUI-01, pp. 15–16).',
        verification_status: 'CONFIRMED_2027',
        subtopics: [
          {
            subtopic_id: 'QUI-CLP-01',
            topic_id: 'QUI-TP.3',
            block_id: 'QUI-PRAC-SEG',
            subject: 'QUIMICA',
            code: 'CLP',
            title: 'Els 9 pictogrames oficials CLP i mesures preventives',
            verification_status: 'CONFIRMED_2027',
            rule_ids: ['QUI-CLP-SEGURETAT'],
            official_references: [
              {
                source_id: 'SRC-QUI-01',
                title: 'Orientacions PAU-2027 Química',
                locator: 'Apartat 4 — IMPORTANT (Pictogrames CLP), pp. 15–16',
                url: QUI_01_URL,
              },
            ],
            learning_objectives: [
              'Identificar el significat dels 9 pictogrames de perillositat en forma de rombe de la normativa vigent.',
              'Associar cada pictograma amb les mesures preventives adients al laboratori.',
            ],
            key_concepts: [
              'Explosiu',
              'Inflamable',
              'Comburent',
              'Gas a pressió',
              'Corrosiu',
              'Toxicitat aguda',
              'Irritació cutània / perill per a la salut',
              'Perillós per aspiració / toxicitat crònica',
              'Perillós per al medi ambient',
            ],
            theory_summary:
              'L’alumnat ha de conèixer per a les PAU 2027 els 9 símbols oficials d’etiquetatge en forma de rombe (normativa CLP) i les mesures preventives corresponents (ulleres, guants, campana extractora, allunyar de fonts d’ignició, gestió de residus).',
            theory_sections: [
              {
                title: '1. Els 9 pictogrames oficials del Reglament CLP (rombe blanc amb vora vermella)',
                body: 'La normativa europea CLP estableix 9 pictogrames universals en forma de rombe:\n1. Explosiu (bomba explotant): substàncies inestables susceptibles d’explotar per xoc, fricció o calor.\n2. Inflamable (flama): líquids, sòlids o gasos que s’encenen fàcilment (etanol, acetona, hexà).\n3. Comburent (flama sobre un cercle): substàncies que aporten oxigen i aviven o provoquen incendis en contacte amb combustibles (KMnO₄, H₂O₂ concentrat, nitrats).\n4. Gas a pressió (bombona de gas): gasos comprimits, liquats o criogènics en recipients a pressió.\n5. Corrosiu (tubs d’assaig abocant sobre mà i metall): destrueix teixits vius (pell/ulls) i corroeix metalls (HCl, H₂SO₄, NaOH concentrats).\n6. Toxicitat aguda (calavera i tíbies encreuades): mortal o molt tòxic fins i tot en petites dosis per ingestió, inhalació o contacte (cianurs, metanol).\n7. Perill / Irritació cutània (signe d’exclamació): irritant cutani/ocular, nociu o sensibilitzant.\n8. Perill greu per a la salut / aspiració (silueta humana amb estrella al pit): cancerigen, mutagen, tòxic per a la reproducció o perillós per aspiració.\n9. Perillós per al medi ambient aquàtic (arbre sec i peix mort): tòxic per a organismes aquàtics (metalls pesants, hidrocarburs).',
              },
              {
                title: '2. Normes bàsiques de seguretat i gestió de residus al laboratori',
                body: '• Equips de protecció individual (EPI): bata cordada, ulleres de seguretat sempre posades i guants adients en manipular productes corrosius o tòxics.\n• Campana extractora de gasos: obligatòria en treballar amb reactius volàtils, tòxics o que desprenen gasos irritants (p. ex. HCl concentrat, Br₂, NH₃).\n• Prevenció d’incendis: allunyar substàncies inflamables (flama) i comburents (flama sobre cercle) de flames, espurnes i plaques calefactores.\n• Gestió de residus: els residus tòxics, inflamables o perillosos per al medi ambient NO s’han d’abocar mai a la pica; cal dipositar-los en bidons degudament etiquetats (àcids/bases neutralitzats o separats, dissolvents orgànics halogenats/no halogenats, metalls pesants).',
              },
            ],
            visual_resources: [
              {
                resource_id: 'VIS-QUI-CLP-9',
                title: 'Els 9 pictogrames oficials CLP (SRC-QUI-01 pp. 15–16)',
                kind: 'pictogram_table',
                description: 'Llista exacta dels 9 pictogrames exigibles a les PAU 2027.',
                didactic_purpose: 'Associar cada símbol gràfic amb el seu nom oficial i mesura preventiva.',
                alt_text: 'Taula dels 9 pictogrames oficials CLP en forma de rombe i el seu significat.',
                summary_points: [
                  '1. Explosiu (bomba explotant)',
                  '2. Inflamable (flama)',
                  '3. Comburent (flama sobre cercle)',
                  '4. Gas a pressió (bombona de gas)',
                  '5. Corrosiu (corrosió sobre mà i superfície)',
                  '6. Toxicitat aguda (calavera i tíbies encreuades)',
                  '7. Irritació cutània / perill menor (signe d’exclamació)',
                  '8. Perillós per aspiració / toxicitat greu (silueta humana amb estrella)',
                  '9. Perillós per al medi ambient (arbre i peix)',
                ],
                source_ref: 'SRC-QUI-01 pp. 15–16',
              },
              {
                resource_id: 'VIS-QUI-CLP-PREC',
                title: 'Mesures preventives associades als pictogrames més freqüents',
                kind: 'table',
                description: 'Què cal fer al laboratori davant de cada etiqueta.',
                didactic_purpose: 'Respondre preguntes pràctiques de seguretat a les PAU.',
                alt_text: 'Taula de mesures preventives per a inflamables, comburents, corrosius, toxicitat aguda i medi ambient.',
                table_headers: ['Pictograma', 'Mesura preventiva / gestió de residus'],
                table_rows: [
                  ['Inflamable / Comburent', 'Allunyar de fonts de calor, flames i espurnes; separar inflamables de comburents'],
                  ['Corrosiu', 'Guants resistents, ulleres de seguretat, bata; diluir àcids afegint àcid sobre aigua'],
                  ['Toxicitat aguda / Salut greu', 'Manipular sota campana extractora; evitar inhalació i contacte; usar guants'],
                  ['Medi ambient aquàtic', 'Prohibit abocar a la pica; recollir en contenidors específics de residus perillosos'],
                ],
                source_ref: 'SRC-QUI-01, pp. 15–16',
              },
            ],
            practice_exercises: [
              {
                exercise_id: 'EX-QUI-CLP-01',
                title: 'Identificació de pictogrames en reactius habituals (CLP · #1)',
                statement:
                  'Una ampolla d’àcid nítric concentrat (HNO₃) porta els pictogrames de «corrosiu» (mà i metall atacats) i «comburent» (flama sobre cercle). Què significa cadascun i quines dues mesures de seguretat bàsiques exigeixen?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar pictogrames CLP i mesures preventives.',
                rule_id: 'QUI-CLP-SEGURETAT',
                correct_answer:
                  'Corrosiu: destrueix teixits vius (pell/ulls) i metalls → cal dur ulleres de seguretat, guants i manipular-lo amb cura (i en campana si desprèn vapors). Comburent: pot provocar o agreujar incendis en contacte amb inflamables → cal mantenir-lo allunyat de substàncies inflamables i fonts de calor.',
                step_by_step_solution: [
                  '1. Corrosiu → protecció ocular/cutània (EPI) i campana.',
                  '2. Comburent → separar de combustibles/inflamables.',
                ],
                rubric: ['Significat de tots dos pictogrames (0,5 p).', 'Dues mesures preventives coherents (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-CLP-02',
                title: 'Inflamable vs. comburent (CLP · #2)',
                statement:
                  'En què es diferencien visualment i químicament els pictogrames d’«inflamable» i de «comburent»? Posa un exemple de reactiu de laboratori per a cadascun.',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Diferenciar flama (inflamable) de flama sobre cercle (comburent).',
                rule_id: 'QUI-CLP-SEGURETAT',
                correct_answer:
                  'Inflamable mostra només una flama (substància que crema fàcilment, p. ex. etanol o acetona). Comburent mostra una flama sobre un cercle (substància oxidant que subministra oxigen i aviva el foc, p. ex. KMnO₄ o H₂O₂ concentrat).',
                step_by_step_solution: [
                  '1. Flama sola = combustible inflamable.',
                  '2. Flama sobre cercle = oxidant/comburent.',
                ],
                rubric: ['Diferència gràfica i química (0,6 p).', 'Exemples correctes (0,4 p).'],
              },
              {
                exercise_id: 'EX-QUI-CLP-03',
                title: 'Gestió correcta de residus de laboratori (CLP · #3)',
                statement:
                  'Després d’una pràctica amb compostos de coure i cromat de potassi (etiquetats amb el pictograma de l’arbre i el peix i el de toxicitat greu per a la salut), un alumne vol llençar la dissolució per la pica obrint molt l’aixeta. Per què és incorrecte i com s’ha de procedir?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Aplicar normes de gestió de residus segons CLP.',
                rule_id: 'QUI-CLP-SEGURETAT',
                correct_answer:
                  'És incorrecte perquè el pictograma de l’arbre i el peix indica toxicitat aquàtica (perillós per al medi ambient) i el cromat és tòxic/cancerigen (silueta amb estrella). S’han de recollir en un bidó específic de residus perillosos de metalls pesants per a la seva gestió autoritzada.',
                step_by_step_solution: [
                  '1. Mai abocar metalls pesants ni tòxics ambientals al desguàs.',
                  '2. Segregar en contenidor etiquetat.',
                ],
                rubric: ['Identifica tots dos perills (0,5 p).', 'Indica recollida en bidó de residus especials (0,5 p).'],
              },
              {
                exercise_id: 'EX-QUI-CLP-04',
                title: 'Toxicitat aguda vs. irritació cutània (CLP · #4)',
                statement:
                  'Quins símbols tenen els pictogrames de «toxicitat aguda» i d’«irritació cutània / perill per a la salut menor», i quin indica un risc més immediat i letal?',
                is_original_pau_style: true,
                difficulty: 'basic',
                learning_objective: 'Identificar el significat dels pictogrames CLP.',
                rule_id: 'QUI-CLP-SEGURETAT',
                correct_answer:
                  'Toxicitat aguda porta una calavera amb dues tíbies encreuades (indica risc greu o mortal immediat per petites dosis); irritació / perill menor porta un signe d’exclamació (!).',
                step_by_step_solution: [
                  '1. Calavera = toxicitat aguda mortal/greu.',
                  '2. Signe d’exclamació = irritació o toxicitat moderada.',
                ],
                rubric: ['Símbols correctes (0,6 p).', 'Identificació de major gravetat en calavera (0,4 p).'],
              },
            ],
            flashcard_ids: [
              'CARD-QUI-CLP-01',
              'CARD-QUI-CLP-02',
              'CARD-QUI-CLP-03',
              'CARD-QUI-CLP-04',
              'CARD-QUI-CLP-05',
            ],
            prerequisites: [],
            related_subtopics: ['QUI-PRAC-2.4', 'QUI-PRAC-2.6'],
            content_status: 'complete',
          },
        ],
      },
    ],
  },
];
