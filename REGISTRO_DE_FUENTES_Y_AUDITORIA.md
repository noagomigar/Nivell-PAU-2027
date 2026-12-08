# Registro de Fuentes y Auditoría Curricular — Nivell PAU 2027

**Versión 3 · última actualización: 2026-11-28**

Documento maestro de trazabilidad documental: inventario de fuentes oficiales, modelo de evidencia, resolución de conflictos y registro de cambios del paquete **Nivell PAU 2027**.

> **Estado de validación:** `verified_literal` indica que se ha inspeccionado directamente la fuente pertinente para la afirmación y que la evidencia puede localizarse en ella. «Contrastado» significa comprobación directa frente al documento o ficha fuente aplicable; no exige una segunda persona ni una revisión por duplicado. Este estado de lectura no certifica que los metadatos estén completos: si falta `accessed_on`, `direct_url` o el localizador de una relación, la fuente no supera V-S1 y la validación/publicación queda bloqueada. Esa carencia no cambia por sí sola la clasificación curricular de la regla. No se inventan fechas para completar el registro.

---

## 1. Modelo de evidencia

### 1.1. Principio: una pregunta, un campo

La versión anterior aplicaba un único enumerado de seis códigos a fuentes y a contenido. Cada código responde a una pregunta distinta, por lo que ahora cada pregunta tiene su propio campo.

| Pregunta | Campo | Se define en |
| :--- | :--- | :--- |
| ¿Qué tipo de documento es y de qué ciclo? | `source_type`, `exam_cycle` | Este documento |
| ¿Hasta dónde se ha podido recuperar y leer? | `evidence_state` | Este documento |
| ¿Es material solo de apoyo o calibración? | `support_only` | Este documento |
| ¿Qué papel juega una fuente para una regla concreta? | `evidence_function` (en cada `EvidenceLink`) | `TECHNICAL_PLAN.md` |
| ¿La regla es nueva o procede de la versión anterior? | `rule_provenance` (en `ScopeRule`, no en `EvidenceLink`) | `TECHNICAL_PLAN.md` y matriz |
| ¿Qué estado curricular tiene un contenido? | `verification_status` de la `ScopeRule` | `TEMARI_OFICIAL.md` y `TECHNICAL_PLAN.md` |
| ¿Qué condiciones o matices tiene? | `scope_condition`, `assessment_modes[]` en `ScopeRule`; `assessment_mode` en cada `ExerciseItem`; `review_notes` | `TEMARI_OFICIAL.md` y `TECHNICAL_PLAN.md` |
| ¿Qué estado tienen la estructura, penalizaciones, convenciones, materiales y calendario del examen? | `ExamRule` | `TEMARI_OFICIAL.md` (§2) y `TECHNICAL_PLAN.md` |

> **Separación gobernanza vs. contenido:** las decisiones internas de gobernanza y las especificaciones técnicas no utilizan ninguno de estos campos curriculares. Se registran en §4.2.

### 1.2. Campos de `SourceDocument`

- `source_id`: identificador `SRC-*`. Inmutable, nunca se reutiliza ni se renumera.
- `official_title`, `organism`, `page_count`, `direct_url`.
- `source_type` y `exam_cycle` (§1.3).
- `evidence_state` (§1.4), de valor único.
- `support_only`: booleano que se registra de forma explícita (no se infiere), con el motivo en `review_notes`.
- `accessed_on`: fecha de la comprobación. `portal_updated_on`: fecha que figura en la ficha o portal, que no es la fecha del PDF.
- `same_document_as`: cuando dos IDs apuntan al mismo documento.
- `scope_notes` y `review_notes`. Los campos obligatorios sin completar se anotan en `review_notes` con el prefijo «CAMPOS PENDIENTES».
- `last_reviewed_on` es opcional a nivel de fuente y no sustituye a `accessed_on`. La fecha en que se revisa una relación concreta se registra en `EvidenceLink.last_checked_on`.

### 1.3. Valores de `source_type`

| Valor | Descripción |
| :--- | :--- |
| `official_guidance` | Orientaciones o indicaciones oficiales de una materia |
| `official_web_fiche` | Ficha oficial de materia en Canal Universitats |
| `official_examples` | Colecciones oficiales de ejemplos de ejercicios |
| `official_prior_exam` | Exámenes y criterios de convocatorias anteriores |
| `official_normative` | Normativa curricular (Decret 171/2022) |
| `coordination_resource` | Recurso o portal de la coordinación de la materia (UB) |

### 1.4. Valores de `evidence_state`

| Valor | Significado |
| :--- | :--- |
| `verified_literal` | La fuente pertinente ha sido inspeccionada directamente para la afirmación que respalda y existe evidencia localizable. «Contrastado» es la comprobación frente a la fuente; no exige una segunda persona. Para que sea utilizable como evidencia definitoria, además debe completar `direct_url`, `accessed_on` y el localizador de cada relación (V-S1). |
| `located_documentarily` | Se sabe que el recurso existe porque una fuente consultada contiene su dirección, pero no se ha recuperado el recurso |
| `located_unread` | Recurso localizado y accesible, aún sin inspeccionar su contenido |
| `not_located` | No localizado |
| `needs_review` | Versión o vigencia dudosa, o fuentes en conflicto |

### 1.5. Funciones de evidencia permitidas por tipo de fuente

La función concreta se elige en cada vínculo fuente–regla; no es un atributo global de la fuente. El vínculo usa `target_ref` para apuntar a una `ScopeRule` o `ExamRule`, `source_id`, `evidence_function`, `source_locator`, `last_checked_on` y, cuando proceda, `exclusion_basis = express_statement`. El origen histórico de una regla se registra en `ScopeRule.rule_provenance`, nunca en `EvidenceLink`.

| `source_type` | Reglas de alcance | Reglas de examen (`ExamRule`) |
| :--- | :--- | :--- |
| `official_guidance` (2027) | `defines_scope`, `illustrates` | `defines_exam_rule` |
| `official_guidance` (2025) | `reference_scope`, `illustrates` | — |
| `official_web_fiche` | `defines_scope`, `frames` | `defines_exam_rule` |
| `official_examples` | `illustrates` | — |
| `official_prior_exam` | `illustrates`, `calibrates` | `calibrates_exam_rule` |
| `official_normative` | `frames` | `frames_exam_rule` |
| `coordination_resource` | `reference_scope`, `illustrates` | — |

### 1.6. Los seis códigos curriculares

Se conservan como vocabulario de lectura, pero cada uno vive en un campo distinto:

| Código | Dónde vive |
| :--- | :--- |
| `CONFIRMED_2027` | `verification_status` de una `ScopeRule` o `ExamRule` |
| `REFERENCE_2025` | `verification_status` de una `ScopeRule` |
| `EXCLUDED_2027` | `verification_status` de una `ScopeRule` |
| `PENDING_VERIFICATION` | `verification_status` de una regla; en una fuente se expresa con `evidence_state` |
| `SUPPORT_ONLY` | Insignia derivada de `support_only = true` (fuente) o de `item_role = calibration` (ejercicio) |
| `REQUIRES_NUANCE` | Insignia derivada de `scope_condition ≠ none` |

Un contenido visto solo en material de calibración es `PENDING_VERIFICATION`, nunca `SUPPORT_ONLY`.

### 1.7. Validaciones sobre fuentes

- **V-S1.** Para ser elegible como evidencia definitoria, una fuente `verified_literal` debe tener `direct_url` y `accessed_on`; cada relación `EvidenceLink` debe tener un `source_locator` tipado y no heredado. La falta de esos metadatos no cambia el hecho de que el contenido haya sido leído, pero bloquea la validación de las reglas que dependan de esa fuente.
- **V-S2.** Los `source_id` son únicos, inmutables y nunca se renumeran.
- **V-S3.** Si `support_only = true`, las funciones de evidencia se limitan a `illustrates` y `calibrates` (y `calibrates_exam_rule`).
- **V-S4.** Cada vínculo debe usar una función permitida por §1.5. Un examen nunca puede definir ni referenciar alcance.
- **V-S5.** `EXCLUDED_2027` exige evidencia de una exclusión expresa (`exclusion_basis: express_statement`), con cita literal y localizador verificable. La ausencia de un concepto en una lista no demuestra su exclusión. Una formulación positiva como «solo se pide…» no se convierte automáticamente en una exclusión: debe comprobarse el contexto y localizarse el texto antes de asignar ese estado.
- **V-S6.** Una fuente `located_documentarily`, `located_unread`, `not_located` o `needs_review` no puede respaldar ningún estado.
- **V-S7.** Si `same_document_as` apunta a otro ID, ambos registros deben coincidir en URL y tipo.
- **V-S8.** `EvidenceLink.last_checked_on` registra la fecha de comprobación de la regla o relación; no se deduce ni se copia automáticamente de `SourceDocument.accessed_on`. Si no se conoce, se conserva como `PENDIENTE`.

### 1.8. Equivalencia con la taxonomía anterior

| Antes (fuente) | Ahora |
| :--- | :--- |
| `CONFIRMED_2027` | `source_type` (`official_guidance` u otro) + `exam_cycle = 2027`; el estado curricular pasa a las reglas |
| `REFERENCE_2025` | `official_guidance` + `exam_cycle = 2025`, con función `reference_scope` |
| `SUPPORT_ONLY` (exámenes 2026) | `official_prior_exam` + `support_only = true` |
| `SUPPORT_ONLY` (Decret) | `official_normative` (función `frames`) |
| `PENDING_VERIFICATION` | `evidence_state` distinto de `verified_literal` |
| `REQUIRES_NUANCE` | `scope_condition` en la regla |

`OFFICIAL_CURRENT` y `NEEDS_REVIEW` aparecían en versiones anteriores del proyecto, pero no figuran en ningún documento del paquete y su retirada no quedó registrada. Equivalencia **provisional**, deducida del nombre y pendiente de contrastar con sus definiciones originales (no se utiliza para asignar estados actuales): `OFFICIAL_CURRENT` ≈ fuente oficial con `evidence_state = verified_literal`; `NEEDS_REVIEW` ≈ `evidence_state = needs_review`.

### 1.9. Consistencia de fechas y procedencia

- `SourceDocument.accessed_on`: fecha en que se abrió o descargó la fuente.
- `EvidenceLink.last_checked_on`: fecha en que se comprobó la afirmación concreta y su localizador.
- `ScopeRule.rule_provenance`: `new` o `inherited_v1`. La matriz puede mostrarlo como «revisada en 2026» o «heredada», pero no se incorpora un campo `origin` a `EvidenceLink`.
- `source_locator`: PDF `{kind: pdf, page, section}`; web `{kind: web, heading, section}`. El localizador es específico de la relación, no un atributo global de la fuente.
- No se fabrican fechas ni localizadores. Mientras falten, se escriben `PENDIENTE` y la validación afectada falla de forma explícita.

---

## 2. Inventario maestro de fuentes (`SRC-*`)

### 2.1. Marco general PAU Cataluña

**`SRC-GEN-01` — Marco general de las Proves d'Accés a la Universitat (PAU) y ponderaciones de acceso**
- Organismo: Generalitat de Catalunya / CIC (Canal Universitats).
- `source_type`: `official_web_fiche` · `exam_cycle`: 2027 · `support_only`: false.
- `evidence_state`: `located_unread`.
- `direct_url`: `https://universitats.gencat.cat/ca/pau/`
- Funciones permitidas: `defines_exam_rule`, `frames`.
- `scope_notes`: marco general y ponderaciones públicas. Origen previsto de las reglas de calendario y de la normativa de convocatoria.
- `review_notes`: calendario, fechas y horarios de la convocatoria 2027 sin verificar. CAMPOS PENDIENTES: `accessed_on` y lectura.

### 2.2. Química

**`SRC-QUI-01` — Orientacions per a l'examen de la matèria Química de les PAU-2027**
- Organismo: Generalitat de Catalunya / CIC (Canal Universitats).
- `source_type`: `official_guidance` · `exam_cycle`: 2027 · `support_only`: false.
- `evidence_state`: `verified_literal` · `page_count`: 16.
- `direct_url`: `https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/quimica/02_PAU27_Quimica_Orientacions.pdf`
- `portal_updated_on`: 2026-11-12 (fecha de la ficha de Química, no del PDF). `accessed_on`: **PENDIENTE**.
- Funciones permitidas: `defines_scope`, `illustrates`.
- `scope_notes`: fuente rectora del alcance de Química PAU 2027. Prevalece sobre `SRC-QUI-05` y sobre los exámenes anteriores. Puntos verificados (localizadores por regla en `TRACEABILITY_MATRIX.md`):
  - RPECV: AB₂, AB₃, AB₄ y las derivadas AB₂E₁, AB₃E₁ y AB₂E₂; predicción desde estructuras de Lewis con uno o varios átomos centrales; excluidos AB₅, AB₆ y Lewis con formas resonantes.
  - Relación energía del fotón–frecuencia–longitud de onda (§1.1.2, p. 11). Espectrometría de masas e IR incluidos; UV y RMN excluidos (p. 11).
  - Teoría de colisiones (§2.2.1). Órdenes 0, 1 y 2 a partir de datos experimentales (p. 11). Excluidos Arrhenius y las justificaciones mediante el modelo de estado de transición.
  - Relación solubilidad–Kps incluida; predicción de precipitados por comparación Qps/Kps al mezclar disoluciones excluida; solubilidad según Le Châtelier incluida (ion común, efecto salino y disolución de precipitados) (p. 12).
  - Reactividad orgánica: solo se pide reconocer el tipo de reacción a partir de una reacción dada; no se piden productos ni la reacción de unos reactivos.
- `review_notes`: una sola lectura (Noa). Un segundo intento de acceso desde otro entorno no pudo recuperar el PDF, por lo que no hay segunda lectura independiente. CAMPOS PENDIENTES: `accessed_on`; localizadores de cada regla en la matriz.

**`SRC-QUI-02` — Ficha oficial de la matèria Química a les PAU**
- Organismo: Generalitat de Catalunya / CIC (Canal Universitats).
- `source_type`: `official_web_fiche` · `exam_cycle`: 2027 · `support_only`: false.
- `evidence_state`: `verified_literal`.
- `direct_url`: `https://universitats.gencat.cat/ca/pau/materies-pau/quimica/`
- `portal_updated_on`: 2026-11-12. `accessed_on`: **PENDIENTE**.
- Funciones permitidas: `defines_scope`, `frames`, `defines_exam_rule`.
- `scope_notes`: punto de distribución de los PDF de Química 2027. Define reglas de examen de Química: cuatro ejercicios obligatorios de 2,5 puntos; en el ejercicio 4 se eligen dos tareas entre cuatro; penalización de 0,5 puntos por una fórmula química incorrecta en la subpregunta correspondiente; uso de unidades en los cálculos de Kp.
- `review_notes`: no consta una tabla general de datos y constantes para 2027 (el modelo de examen de 2025 entrega los datos en los propios ejercicios). Es una cuestión de formato de examen pendiente, no un contenido curricular. CAMPOS PENDIENTES: `accessed_on`; encabezados de sección para los localizadores.

**`SRC-QUI-03` — Indicacions sobre formulació inorgànica i orgànica**
- Organismo: Generalitat de Catalunya / CIC.
- `source_type`: `official_guidance` · `exam_cycle`: 2027 · `support_only`: false.
- `evidence_state`: `verified_literal` · `page_count`: 3.
- `direct_url`: `https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/quimica/02_PAU27_Quimica_Indicacions_formulacio_inorganicaiorganica.pdf`
- `accessed_on`: **PENDIENTE**.
- Funciones permitidas: `defines_scope`, `illustrates`.
- `scope_notes`: alcance oficial de formulación y nomenclatura.
  - Inorgánica: aniones (oxoaniones y análogos de Br e I); cationes de estado de oxidación único, con indicación explícita del estado en los multivalentes; sustancias simples; familias de compuestos, con solo H₂O₂ en peróxidos y NH₃ e hidróxidos en bases.
  - Orgánica: hidrocarburos alifáticos, solo benceno en aromáticos y compuestos con un solo grupo funcional de la tabla oficial (con posibles enlaces C–C múltiples). IUPAC 2021 recomendada; 1979 y 1993 aceptadas.
  - Delimita lo que se puede exigir formular o nombrar; no prohíbe identificar grupos funcionales en estructuras multifuncionales proporcionadas (modo de evaluación `identify_from_given`).

**`SRC-QUI-04` — Currículum de Batxillerat — Matèria de Química (Decret 171/2022)**
- Organismo: Generalitat de Catalunya (DOGC).
- `source_type`: `official_normative` · `exam_cycle`: vigente · `support_only`: false.
- `evidence_state`: `located_unread`.
- `direct_url`: `https://portaljuridic.gencat.cat/ca/document-del-pjur/?documentId=938056`
- `same_document_as`: `SRC-BIO-04`. `page_count` (rango de Química): **PENDIENTE**.
- Funciones permitidas: `frames`, `frames_exam_rule`.
- `scope_notes`: marco curricular base de Bachillerato. No sustituye al acotamiento específico de las orientaciones PAU 2027.

**`SRC-QUI-05` — Exemples d'exercicis d'enllaç i d'orgànica**
- Organismo: Generalitat de Catalunya / CIC.
- `source_type`: `official_examples` · `exam_cycle`: 2027 · `support_only`: false.
- `evidence_state`: `verified_literal` · `page_count`: 18.
- `direct_url`: `https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/quimica/02_PAU27_Quimica_ExercicisEnllacOrgancia.pdf`
- `accessed_on`: **PENDIENTE**.
- Funciones permitidas: `illustrates`.
- `scope_notes`: 12 ejercicios de ejemplo (enlace, fuerzas intermoleculares, polímeros, isomería, espectroscopia IR y reactividad orgánica). **No es un temario exhaustivo.** La página 1 indica que las soluciones muestran solo las ideas básicas del alumnado. **No puede ampliar el alcance ni contradecir las exclusiones de `SRC-QUI-01`.** Ilustra el modo `identify_from_given` con moléculas multifuncionales (aspirina, paracetamol, eugenol/isoeugenol, ácido salicílico).
- `review_notes`: en la versión anterior figuraba como `CONFIRMED_2027`. Ese estado era de fuente; en el modelo actual el estado curricular pertenece a las reglas y esta fuente solo puede ilustrar. Los ejemplos concretos de polímeros (Nilón-6, Kevlar, PHA) no definen alcance.

**`SRC-QUI-06` — Proves d'accés a la universitat — Química (Sèrie 1, convocatòria ordinària 2026) + Criteri específic d'avaluació**
- Organismo: Generalitat de Catalunya / CIC (Oficina d'Accés a la Universitat).
- `source_type`: `official_prior_exam` · `exam_cycle`: 2026_ORD · `support_only`: true.
- `evidence_state`: `verified_literal` · `page_count`: 24 (12 examen + 12 criterios).
- `direct_url`: `https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/quimica/ord/pau_quim26o.pdf`
- `accessed_on`: **PENDIENTE**.
- Funciones permitidas: `illustrates`, `calibrates`, `calibrates_exam_rule`.
- `scope_notes`: tipología, dificultad, integración de bloques y criterios de respuesta (equilibrio, configuración y RPECV, termoquímica y glúcidos quirales, ácido cítrico, valoración, espectrometría de masas, PET y HDPE). Criterios observados: −0,5 por error de formulación; −0,10 por unidades. **No confirma por sí solo el temario PAU 2027.**
- `review_notes`: puede contener ítems fuera del alcance 2027; los ejercicios derivados deben marcarse como `calibration`.

**`SRC-QUI-07` — Proves d'accés a la universitat — Química (Sèrie 2, convocatòria extraordinària 2026) + Criteri específic d'avaluació**
- Organismo: Generalitat de Catalunya / CIC (Oficina d'Accés a la Universitat).
- `source_type`: `official_prior_exam` · `exam_cycle`: 2026_EXT · `support_only`: true.
- `evidence_state`: `verified_literal` · `page_count`: 27 (12 examen + 15 criterios).
- `direct_url`: `https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/quimica/ext/pau_quim26e.pdf`
- `accessed_on`: **PENDIENTE**.
- Funciones permitidas: `illustrates`, `calibrates`, `calibrates_exam_rule`.
- `scope_notes`: tipología y criterios (Gibbs y RPECV, redox y solubilidad, hidrólisis, valoración e IR, NH₄NO₃, cinética, biopila y Faraday, PP y PHA). **No confirma por sí solo el temario PAU 2027.**
- `review_notes`: el ejercicio 2.2 (precipitación) puede implicar la predicción por Qps/Kps, excluida en 2027, y algún ítem de cinética podría tocar contenidos excluidos. Comprobar y marcar como `calibration`.

### 2.3. Biología

**`SRC-BIO-01` — Orientacions al currículum de Biologia (ciclo PAU 2025)**
- Organismo: coordinación de Biología de las PAU (UB), enlazadas desde la ficha oficial. Atribución a Generalitat/CIC por confirmar.
- `source_type`: `official_guidance` · `exam_cycle`: 2025 · `support_only`: false.
- `evidence_state`: `verified_literal`.
- `direct_url`: **PENDIENTE**: usar el enlace que figura en `SRC-BIO-07`. Candidato localizado por búsqueda web, a contrastar: `https://ub.edu/paubiologia/Especific2025/ORIENTACIONS_AL_CURRICULUM_DE_BIOLOGIA_2025.pdf`
- `page_count`: **PENDIENTE**. `accessed_on`: **PENDIENTE**.
- Funciones permitidas: `reference_scope`, `illustrates`.
- `scope_notes`: referencia curricular del ciclo 2025. Declara no ser exhaustiva. Es la que enlaza la ficha vigente. **No es una confirmación específica de PAU 2027.** Sustenta el detalle temático `REFERENCE_2025`.
- `review_notes`: el título exacto debe confirmarse contra el PDF (el registro anterior lo llamaba «Orientacions per a l'examen de Biologia»). Existe además un PDF de orientaciones con el nombre «2026» en web.ub.edu que marca ítems evaluables desde el curso 2025-26: comprobar si es una edición distinta de la enlazada por la ficha.

**`SRC-BIO-02` — Guia per a les PAU de Biologia (portal de la coordinación, UB)**
- Organismo: Universitat de Barcelona / Coordinació PAU Biologia.
- `source_type`: `coordination_resource` · `exam_cycle`: vigente · `support_only`: false.
- `evidence_state`: `located_unread`.
- `direct_url`: `https://web.ub.edu/es/web/pau-biologia`
- Funciones permitidas: `reference_scope`, `illustrates`.
- `scope_notes`: portal de información de la coordinación. Publica el currículum, las orientaciones sobre sabers y competencias, y exámenes anteriores con sus pautas. **No sustituye a la ficha oficial de la Generalitat (`SRC-BIO-07`).**
- `review_notes`: el título anterior mezclaba «guía» y «orientaciones», y se ha corregido. CAMPOS PENDIENTES: `accessed_on` y lectura.

**`SRC-BIO-03` — Esquema general del metabolisme (UB / PAU Biologia)**
- Organismo: Universitat de Barcelona / Coordinació PAU Biologia.
- `source_type`: `coordination_resource` · `exam_cycle`: referencia 2025 · `support_only`: false.
- `evidence_state`: `located_documentarily`.
- `direct_url`: `https://www.ub.edu/paubiologia/Recursos/Esquema_general_metabolisme.jpg` (formato JPG, no PDF).
- Funciones permitidas: `reference_scope`, `illustrates`.
- `scope_notes`: anexo citado en el bloque de metabolismo. Su inspección condiciona los límites concretos del metabolismo.
- `review_notes`: la URL aparece escrita en las orientaciones oficiales de Biología de 2025. Los intentos automatizados de abrir la imagen no la han recuperado. Debe comprobarse manualmente en un navegador. No se afirma que la dirección esté obsoleta. CAMPOS PENDIENTES: `accessed_on` e inspección directa.

**`SRC-BIO-04` — Currículum de Batxillerat — Matèria de Biologia (Decret 171/2022, págs. 59–72)**
- Organismo: Generalitat de Catalunya (DOGC).
- `source_type`: `official_normative` · `exam_cycle`: vigente · `support_only`: false.
- `evidence_state`: `located_unread`.
- `direct_url`: `https://portaljuridic.gencat.cat/ca/document-del-pjur/?documentId=938056`
- `same_document_as`: `SRC-QUI-04`.
- Funciones permitidas: `frames`, `frames_exam_rule`.
- `scope_notes`: marco curricular normativo de Bachillerato. Requiere acotamiento mediante las fuentes de la materia.

**`SRC-BIO-05` — Proves d'accés a la universitat — Biologia (Sèrie 1, convocatòria ordinària 2026) + Criteri específic d'avaluació**
- Organismo: Generalitat de Catalunya / CIC (Oficina d'Accés a la Universitat).
- `source_type`: `official_prior_exam` · `exam_cycle`: 2026_ORD · `support_only`: true.
- `evidence_state`: `verified_literal` · `page_count`: 30 (16 examen + 14 criterios).
- `direct_url`: `https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/biologia/ord/pau_biol26o.pdf`
- `accessed_on`: **PENDIENTE**.
- Funciones permitidas: `illustrates`, `calibrates`, `calibrates_exam_rule`.
- `scope_notes`: tipología, integración de bloques y rúbricas: genética, selección natural (0 puntos por explicación lamarckiana), especie biológica, CRISPR, cáncer y *TP53*, PCR y vacuna de mRNA, Gram y quimioautotrofia, operón *phaCAB*, fermentación láctica y respiración, micrografía, tirosinasa y convergencia evolutiva. **No confirma por sí solo el temario PAU 2027.**

**`SRC-BIO-06` — Proves d'accés a la universitat — Biologia (Sèrie 2, convocatòria extraordinària 2026) + Criteri específic d'avaluació**
- Organismo: Generalitat de Catalunya / CIC (Oficina d'Accés a la Universitat).
- `source_type`: `official_prior_exam` · `exam_cycle`: 2026_EXT · `support_only`: true.
- `evidence_state`: `verified_literal` · `page_count`: 39 (20 examen + 19 criterios).
- `direct_url`: `https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/biologia/ext/pau_biol26e.pdf`
- `accessed_on`: **PENDIENTE**.
- Funciones permitidas: `illustrates`, `calibrates`, `calibrates_exam_rule`.
- `scope_notes`: árboles filogenéticos, homología y analogía, PCR y RT-qPCR, micrografías, fermentación alcohólica frente a respiración (exigencia de 30–38 ATP frente a 2 ATP), «fermentación acética», ABO, transcripción y traducción, mutaciones (*FGFR3*), mastocitos, pedigrí de dos generaciones (acondroplasia), RNA circular, viroides y transmisión horizontal. **No confirma por sí solo el temario PAU 2027.** Los procedimientos de pedigrí y claves constan en `SRC-BIO-07`; este examen no delimita su nivel de dificultad.

**`SRC-BIO-07` — Ficha oficial de la matèria Biologia a les PAU**
- Organismo: Generalitat de Catalunya / CIC (Canal Universitats).
- `source_type`: `official_web_fiche` · `exam_cycle`: 2027 (ficha vigente) · `support_only`: false.
- `evidence_state`: `verified_literal`.
- `direct_url`: `https://universitats.gencat.cat/ca/pau/materies-pau/biologia/`
- `portal_updated_on`: 2026-11-16. `accessed_on`: **PENDIENTE**.
- Funciones permitidas: `defines_scope`, `frames`, `defines_exam_rule`.
- `scope_notes`:
  - **Siete bloques oficiales:** 1) Les biomolècules i el metabolisme; 2) Genètica i cicle cel·lular; 3) Els microorganismes i les formes acel·lulars; 4) Immunologia; 5) Biotecnologia; 6) Evolució; 7) Disseny experimental.
  - **Procedimientos y competencias transversales:** interpretación y elaboración de pedigrís; uso de claves dicotómicas para identificar especies; interpretación y elaboración de gráficos, tablas y esquemas; interpretación de resultados experimentales y diseño de experimentos; comentar, interpretar y redactar textos y detectar errores en textos y esquemas; pequeños cálculos numéricos.
  - **Reglas de examen:** cuatro ejercicios obligatorios de 2,50 puntos, subapartados, una posible optatividad de hasta un punto, criterios generales de evaluación y tipologías de pregunta (cerradas, semiconstruidas, abiertas, comentarios científicos y detección de errores).
  - Enlaza las orientaciones de 2025 (`SRC-BIO-01`), que siguen siendo una referencia no exhaustiva.
- `review_notes`: dos lecturas (Noa y una segunda revisión). Confirma la existencia de los procedimientos, no su nivel de dificultad (`depth_unspecified`). La redacción literal de la optatividad debe transcribirse sin interpretar. CAMPOS PENDIENTES: `accessed_on`; encabezados de sección para los localizadores.

---

## 3. Reglas de auditoría y resolución de conflictos

1. **Formulación (`SRC-QUI-03`) frente a ejemplos de orgánica (`SRC-QUI-05`):** no hay contradicción si se separa el modo de evaluación. `SRC-QUI-03` limita lo que se puede exigir formular y nombrar. `SRC-QUI-05` ilustra la identificación de grupos funcionales y de isomería sobre estructuras proporcionadas. En reactividad solo se pide reconocer el tipo de reacción (`SRC-QUI-01`).
2. **Ejemplos (`SRC-QUI-05`) frente a orientaciones (`SRC-QUI-01`):** los ejemplos solo pueden `illustrates`. Nunca amplían el alcance ni anulan una exclusión.
3. **Exámenes de 2026 frente al temario 2027:** solo `illustrates` y `calibrates`; nunca definen ni referencian alcance. Pueden contener ítems fuera del alcance 2027 (precipitación por Qps/Kps, Arrhenius), que se marcan como `calibration`.
4. **Ficha frente a orientaciones en Biología:** `SRC-BIO-07` define la estructura de bloques, los procedimientos transversales y las reglas de examen. `SRC-BIO-01` aporta solo el detalle temático de referencia (`REFERENCE_2025`) y no lo amplía ni lo ratifica para 2027. Si discrepan, prevalece la ficha sobre la estructura y la discrepancia se registra como `needs_review`.
5. **Ausencia no es exclusión:** un contenido que no aparezca en una lista no queda excluido. Para `EXCLUDED_2027` se exige exclusión expresa (V-S5).
6. **Fuentes de la misma materia en conflicto:** prevalece la más específica y reciente de las oficiales para 2027. El conflicto se registra en `review_notes` y la fuente afectada pasa a `needs_review` hasta resolverlo.

---

## 4. Registro de cambios

### 4.1. Cambios de verificación curricular y de fuentes

| Fecha | ID | Cambio | Resultado |
| :--- | :--- | :--- | :--- |
| 2026-11-27 | `SRC-QUI-01` | Añadidos URL, 16 páginas, fecha de la ficha (2026-11-12) y resumen de alcance y exclusiones verificadas por Noa. | `verified_literal` (con `accessed_on` pendiente) |
| 2026-11-27 | `SRC-QUI-02` | Ficha verificada. Se le asignan las reglas de examen de Química (estructura, penalización de formulación, unidades en Kp). | `verified_literal` |
| 2026-11-27 | `SRC-QUI-05` | Pasa de estado de fuente `CONFIRMED_2027` a `source_type = official_examples` con función `illustrates`. | Sin cambio de contenido |
| 2026-11-27 | `SRC-BIO-07` | Alta de la ficha oficial vigente de Biología (2026-11-16), con siete bloques, procedimientos transversales y reglas de examen. | `verified_literal` |
| 2026-11-27 | `SRC-BIO-01` | Atribución, título y URL marcados como pendientes. Se aclara que no es una confirmación específica de 2027. | `verified_literal` (campos pendientes) |
| 2026-11-27 | `SRC-BIO-02` | Título corregido: portal de la coordinación (UB), no la ficha de la Generalitat. | `located_unread` |
| 2026-11-27 | `SRC-BIO-03` | URL localizada en las orientaciones 2025; el recurso es un JPG. | `located_documentarily` |
| 2026-11-27 | `SRC-QUI-04`, `SRC-BIO-04` | Se anota `same_document_as` (mismo Decret, dos IDs). | Sin renumeración |
| 2026-11-27 | `SRC-BIO-06` | Reformulada la nota sobre pedigrís y claves: los procedimientos constan en `SRC-BIO-07`; el nivel no está acotado. | `support_only` |

**Historial previo (resumen):**

| Fecha | ID | Cambio |
| :--- | :--- | :--- |
| 2026-11-27 | `SRC-QUI-03` | URL directa, título, 3 páginas y alcance trasladado a `TEMARI_OFICIAL.md`, con el matiz formulación frente a identificación. |
| 2026-11-27 | `SRC-QUI-05` | URL directa, 18 páginas y `scope_notes` de no exhaustividad. |
| 2026-11-27 | `SRC-QUI-06`, `SRC-QUI-07` | Incorporados los exámenes y criterios de Química PAU 2026. |
| 2026-11-27 | `SRC-BIO-05`, `SRC-BIO-06` | Incorporados los exámenes y criterios de Biología PAU 2026. |

### 4.2. Decisiones internas de gobernanza y especificaciones técnicas

| Fecha | Ámbito | Tipo | Descripción |
| :--- | :--- | :--- | :--- |
| 2026-11-27 | Taxonomía | Decisión interna de gobernanza | Sustituido el enumerado único de seis códigos aplicado a fuentes y nodos por campos separados (§1). Los seis códigos se conservan como vocabulario, cada uno en su campo. Registrada la retirada de `OFFICIAL_CURRENT` y `NEEDS_REVIEW`, que no había quedado anotada (§1.8). |
| 2026-11-27 | Modelo de datos | Especificación técnica | Función de evidencia en la relación fuente–regla; `ExamRule` separada de los nodos curriculares; `ScopeRule` por modo de evaluación; `item_role` con `training`, `calibration` y `archived`. |
| 2026-11-28 | Modelo de datos y trazabilidad | Especificación técnica | `rule_provenance` se sitúa en `ScopeRule`; `EvidenceLink` usa `target_ref` y `last_checked_on`; los localizadores son tipados; se separan fecha de acceso y fecha de comprobación. |
| 2026-11-28 | Validaciones | Especificación técnica | Se aclara que `verified_literal` puede describir una lectura real aunque falten metadatos; V-S1 bloquea el uso definitorio hasta completar URL, fecha de acceso y localizador. |
| 2026-11-28 | Decisiones Q1–Q10 | Gobernanza curricular y técnica | `verified_literal` queda definido como inspección directa con evidencia localizable, sin requisito de segunda persona; la clasificación curricular se separa de la puerta de publicación; `EXCLUDED_2027` requiere cita literal y localizador; las tres posibles exclusiones formuladas en positivo se mantienen `PENDING_VERIFICATION`; la generación de ejercicios pendientes se bloquea por defecto; calibración y exclusiones quedan confinadas a QA interno; se mantiene `assessment_modes[]` y se tipan las condiciones parciales/dependientes. |
| 2026-11-27 | Dificultad | Especificación técnica | `scope_condition = depth_unspecified` exige un tope `basic` o `intermediate`; sin evidencia para `intermediate` se aplica `basic`. |
| 2026-11-27 | Producción | Decisión interna de gobernanza | Orden: registro, temario, `PRODUCT_SPEC.md`, plan técnico, brief, README, guía y `TRACEABILITY_MATRIX.md`, con `canonical_id`, `document_status` y `generator_ref`. |

---

## 5. Checklist de auditoría

### Cerrados en esta versión
- [x] `SRC-QUI-01` localizado: URL, 16 páginas y alcance verificado por Noa.
- [x] Ficha de Química (`SRC-QUI-02`) con reglas de examen asignadas.
- [x] Ficha de Biología añadida como fuente independiente (`SRC-BIO-07`) con siete bloques y procedimientos transversales.
- [x] Modelo de evidencia con campos separados y validaciones de fuentes.

### Campos obligatorios por completar
- [ ] `accessed_on` en todas las fuentes `verified_literal`.
- [ ] `direct_url`, título exacto y `page_count` de `SRC-BIO-01`.
- [ ] Rango de páginas de Química en `SRC-QUI-04`.
- [ ] Localizadores (página y apartado, o encabezado) de cada regla, en `TRACEABILITY_MATRIX.md`.
- [ ] Definiciones originales de `OFFICIAL_CURRENT` y `NEEDS_REVIEW` para confirmar la equivalencia de §1.8.
- [ ] `last_checked_on` de cada relación `EvidenceLink`, cuando se conozca. No se sustituye por `accessed_on`.

### Pendientes curriculares y de formato
- [ ] Cálculo concreto de la solubilidad molar a partir de Kps: qué operaciones se pueden exigir.
- [ ] Tabla de datos y constantes de Química: formato que se usará en 2027.
- [ ] Penalización de −0,10 por unidades: confirmar para 2027.
- [ ] SO₂ en predicciones de geometría desde Lewis: comprobar cómo figura en `SRC-QUI-01`.
- [ ] Esquema metabólico (`SRC-BIO-03`): inspección manual del JPG.
- [ ] Nilón-6 y PHA: si se usan como ejemplos y con qué modelo de monómero.
- [ ] Penalizaciones numéricas de Biología: si existen reglas más allá de los criterios generales de la ficha.
- [ ] Calendario y horarios de la convocatoria 2027 (`SRC-GEN-01`).
- [ ] Licencia de reutilización de textos y figuras de exámenes oficiales.