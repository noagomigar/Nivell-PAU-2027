# Plan Técnico y Modelo de Datos — Nivell PAU 2027

**Versión 3 · última actualización: 2026-11-28**

> **Nota de gobernanza:** este documento contiene especificaciones técnicas y decisiones de arquitectura. Se deriva de `PRODUCT_SPEC.md` (qué se construye) y de `TEMARI_OFICIAL.md` y `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` (qué contenido y evidencia existen). Ninguna decisión técnica recibe un estado curricular. Los estados curriculares aparecen únicamente como valores permitidos dentro del modelo académico.

---

## §1. Objetivo y límites de fase

Definir la arquitectura, el modelo de datos, las reglas de validación y la estrategia de datos personales que necesita la aplicación descrita en `PRODUCT_SPEC.md`, de modo que:

- No se pueda publicar contenido académico sin trazabilidad a una fuente y a una regla curricular o de examen.
- No se mezclen los alcances de formular e identificar, ni se promocionen exámenes de 2026 a temario confirmado.
- El progreso personal sobreviva a los cambios de contenido y pueda sincronizarse más adelante sin reescribir el dominio.
- Las propuestas técnicas sigan siendo propuestas mientras no se aprueben en `PRODUCT_SPEC.md` o en el registro de decisiones correspondiente.

> **Límite de fase:** no se implementan código, base de datos ni interfaz en esta iteración.

## §2. Principios de arquitectura

1. **Fuente única de verdad curricular:** todo contenido académico referencia reglas (`rule_id`) de `TEMARI_OFICIAL.md` y fuentes (`SRC-*`) de `REGISTRO_DE_FUENTES_Y_AUDITORIA.md`.
2. **Tres dimensiones separadas:**
   - El **estado curricular** (`verification_status`) pertenece a `ScopeRule` o `ExamRule` y usa solo los valores definidos para ese tipo de regla.
   - La **función de evidencia** (`evidence_function`) se registra en la relación fuente-regla (`EvidenceLink`).
   - El **estado editorial** (`workflow_status`: `draft`, `review`, `ready`, `blocked_by_syllabus`) pertenece a la gobernanza interna y nunca comparte vocabulario con los códigos curriculares.
3. **Contenido y progreso personal separados:** el contenido académico se produce y valida antes de publicarse (`CNT-04`). Su empaquetado o descarga queda condicionado por la arquitectura que se elija. El progreso personal es local en la primera versión (`DAT-01`) y la sincronización posterior es necesaria para la versión final (`DAT-04`). La propuesta de sincronizar solo progreso (`DAT-08`) no se considera aprobada hasta ratificarla.
4. **Local-first y preparado para sincronizar:** el repositorio local implementa `ProgressRepository`. El registro de eventos inmutables con UUID y `device_id` es una propuesta de diseño (`DAT-06`), aunque se recomienda para facilitar la sincronización futura.
5. **Sin IA en producción:** no se hacen llamadas a APIs de IA para generar contenido ni corregir texto libre (`PRD-04`, `TST-02`). Esto no equivale a prohibir toda comunicación de red: la sincronización futura y la descarga de contenido bajo demanda, si se elige, necesitarán conexión.
6. **Aislamiento curricular:** las reglas `EXCLUDED_2027` solo pueden aparecer en referencias internas de calibración/QA; no se muestran a la estudiante, no se ofrecen en APIs de contenido y no se usan en el generador ni en sesiones. La generación de ejercicios desde reglas `PENDING_VERIFICATION` queda bloqueada por defecto, sin sustituir el bloqueo por un aviso. El tratamiento de teoría, recursos y tarjetas pendientes sigue abierto (`O-05`).
7. **No resolver decisiones abiertas por inferencia:** el modo offline completo, algoritmo SRS, publicación general de pendientes, proveedor de sincronización y alcance de la primera versión útil siguen siendo decisiones abiertas.

## §3. Arquitectura general

> Las decisiones técnicas son propuestas salvo que se indique que derivan de un requisito aprobado.

| ID | Decisión | Estado | Deriva de |
|---|---|---|---|
| `TEC-01` | Aplicación de página única en React + TypeScript + Vite, con CSS propio y tokens de diseño. | Propuesta | `NFR-04` |
| `TEC-02` | PWA instalable, móvil primero y adaptable a escritorio. | Aprobada | `NFR-01` |
| `TEC-03` | Contenido académico en ficheros versionados del repositorio (Markdown o JSON con metadatos), validado en la construcción. La distribución offline o bajo demanda depende de `O-01`. | Propuesta | `CNT-02`, `CNT-04` |
| `TEC-04` | Datos personales en IndexedDB, detrás de la interfaz `ProgressRepository`. | Aprobada | `DAT-01`, `DAT-03` |
| `TEC-05` | Fórmulas con KaTeX y mhchem compilados en la construcción; estructuras moleculares y esquemas como SVG estáticos con texto alternativo. | Propuesta | `DSN-06`, `DSN-07` |
| `TEC-06` | Alojamiento estático gratuito e integración continua gratuita; sin servidor propio en la primera versión local. | Propuesta | `PRD-05` |

**Capas** (la dependencia va siempre hacia abajo):

1. **Interfaz:** secciones y componentes (`Inici`, `Temari`, `Estudi ràpid`, `Targetes`, `Progrés`).
2. **Dominio:** planificador, compositor de sesiones, programador de repasos, evaluación de ejercicios y proyecciones de progreso. Lógica determinista cuando así se apruebe, sin acceso directo al almacenamiento.
3. **Datos:** `ProgressRepository` (progreso personal) y catálogo académico de solo lectura.
4. **Construcción:** validador curricular, compilador de contenido, empaquetado y, si se decide, preparación de descargas versionadas.

## §4. Modelo de datos de contenido académico

Los campos y enumerados de fuentes y vínculos se definen en `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` §1. Los estados curriculares y las reglas canónicas se definen en `TEMARI_OFICIAL.md`.

### 4.1. `SourceDocument`

`source_id`, `official_title`, `organism`, `source_type`, `exam_cycle`, `evidence_state`, `support_only`, `direct_url`, `page_count`, `accessed_on`, `portal_updated_on`, `last_reviewed_on`, `same_document_as`, `scope_notes`, `review_notes`.

`verified_literal` describe una lectura real. Para que la fuente sea elegible como evidencia definitoria debe superar V-S1: URL directa, fecha de acceso y localizador completo en cada relación aplicable. La ausencia de metadatos no se resuelve cambiando artificialmente la fecha.

### 4.2. `EvidenceLink` (relación fuente-regla)

| Campo | Descripción |
|---|---|
| `target_ref` | `rule_id` de una `ScopeRule` o `ExamRule`. Las políticas editoriales registran fuentes ilustrativas en `illustrative_sources[]`, sin crear una relación definitoria ni un estado curricular. |
| `source_id` | Fuente que respalda, ilustra, calibra o enmarca la regla. |
| `evidence_function` | Para alcance: `defines_scope`, `reference_scope`, `illustrates`, `calibrates`, `frames`. Para examen: `defines_exam_rule`, `calibrates_exam_rule`, `frames_exam_rule`. |
| `source_locator` | Tipado: PDF `{kind: pdf, page, section}`; web `{kind: web, heading, section}`. |
| `last_checked_on` | Fecha en que se revisó esa relación y el localizador. No se copia de `SourceDocument.accessed_on`. |
| `exclusion_basis` | `express_statement` cuando la regla es `EXCLUDED_2027`. |

**La procedencia histórica pertenece a la regla (`rule_provenance`), no a la relación fuente-regla.** Tampoco se utiliza un localizador heredado para superar una validación de contenido.

### 4.3. `ScopeRule` (nodo curricular × modo de evaluación)

| Campo | Descripción |
|---|---|
| `rule_id` | Identificador estable y canónico (`QUI-B2-CIN-ORDENES`, `BIO-X-PEDIGRI`…). Se usa como `canonical_id` en la matriz. |
| `node_id`, `block_id` | Agrupación temática y bloque, mantenidos en el repositorio. |
| `assessment_modes[]` | Lista de cero o más modos permitidos para la regla (ver §4.8). Una regla no se duplica para representar varios modos. Si la lista está vacía o no está asignada, no se generan ítems para esa regla. |
| `verification_status` | `CONFIRMED_2027`, `REFERENCE_2025`, `EXCLUDED_2027` o `PENDING_VERIFICATION`. |
| `scope_condition` | `none`, `task_dependent`, `depth_unspecified`, `partial`. `REQUIRES_NUANCE` es una insignia derivada, no un estado. |
| `generator_difficulty_cap` | `basic` o `intermediate`; obligatorio si `scope_condition = depth_unspecified`. |
| `rule_provenance` | `new` o `inherited_v1`. Distingue procedencia documental, no evidencia. |
| `blocked_examples` | Restricciones tipadas por ejemplo, operación o representación; no son necesariamente prohibiciones absolutas de mencionar la molécula. |
| `review_notes` | Texto libre para matices y pendientes. |

**Topes de dificultad:** `basic` es la aplicación directa del procedimiento, con pocos pasos y sin conocimientos adicionales no documentados; `intermediate` combina varios pasos o interpreta información, siempre dentro del alcance respaldado. Sin evidencia suficiente para `intermediate`, se aplica `basic`. Un tope `intermediate` exige una decisión registrada. La ausencia de límite oficial no autoriza complejidad no respaldada.

**Ejemplo de `blocked_examples` (SO₂):**

```yaml
blocked_examples:
  - example: SO2
    blocked_features:
      - draw_resonance_forms
      - justify_resonance
    allowed_features:
      - geometry_only_when_structure_is_provided
    review_required_before_expansion: true
```

El generador bloquea las tareas que exigen las características prohibidas, no cualquier mención de SO₂. Hasta comprobar cómo lo plantea `SRC-QUI-01`, no pide dibujar ni justificar sus formas resonantes.

### 4.4. `ExamRule`

| Campo | Descripción |
|---|---|
| `rule_id` | Identificador estable (`EXA-QUI-STRUCT`, etc.). |
| `rule_category` | `structure`, `scoring`, `answer_conventions`, `permitted_materials`, `provided_data`, `calendar`. |
| `subject` | `QUIMICA`, `BIOLOGIA` o `GENERAL`. |
| `verification_status` | `CONFIRMED_2027` o `PENDING_VERIFICATION`. |
| `review_notes` | Matices y condiciones. |
| `EvidenceLink[]` | Vínculos con `defines_exam_rule`, `calibrates_exam_rule` o `frames_exam_rule`. |

La estructura, las penalizaciones, las convenciones de respuesta, los datos facilitados y el calendario no son nodos curriculares. Una regla `CONFIRMED_2027` exige un `EvidenceLink` `defines_exam_rule` a una fuente `verified_literal` que supere los metadatos de V-S1.

### 4.5. `EditorialConstraint`

Restricciones editoriales que no definen alcance curricular y, por tanto, no reciben `verification_status`. Se identifican con un `policy_id`, tienen descripción, alcance de aplicación, `workflow_status` y un campo `context_sources[]` con referencias de contexto. No crean `EvidenceLink` ni pueden definir o calibrar una regla curricular.

Ejemplo conservado: `QUI-B4-POLIM-EJEMPLOS` es una política editorial que limita el uso didáctico de ejemplos concretos de polímeros. No es `ScopeRule`; no puede autorizar contenido ni superar validaciones curriculares.

### 4.6. Unidades de contenido

| Entidad | Campos principales |
|---|---|
| `ContentUnit` (teoría, ejemplo resuelto, esquema, recurso) | `unit_id` estable, `rule_ids[]`, `lang`, `content_version`, `assets[]`, `workflow_status`. |
| `Card` | `card_id` estable, `rule_ids[]`, anverso, reverso, `lang`, `content_version`, `deprecated_by`. Tratamiento de tarjetas pendientes sujeto a `O-05`. |
| `ExerciseItem` | `item_id` estable, `rule_id`, un `assessment_mode` (único por ítem y miembro de `ScopeRule.assessment_modes[]`), `item_role` (`training`, `calibration`, `archived`), `answer_type`, `model_answer` completo, `rubric[]`, `difficulty`, `calibration_refs[]`, `task_features[]`, `representation_features[]`, `lang`, `content_version`, `workflow_status`. |
| `Asset` | `asset_id`, tipo, ruta, `alt_text` en catalán, `license_status`, origen. |

**Estabilidad:** los identificadores no se reutilizan ni se renumeran; si cambia el contenido, sube `content_version`; un elemento retirado se marca con `deprecated_by` en lugar de borrarse cuando tenga progreso asociado.

### 4.7. Reglas de `item_role`

| `item_role` | Uso |
|---|---|
| `training` | Ejercicio ordinario de estudio. Debe ajustarse a una regla no excluida, no pendiente y a uno de sus modos permitidos. No se genera ningún ejercicio de una regla `PENDING_VERIFICATION`. |
| `calibration` | Referencia histórica derivada de un examen anterior u otra fuente de calibración. Puede conservar internamente una tarea fuera del alcance PAU 2027, incluso si se vincula a una regla `EXCLUDED_2027`, únicamente en el repositorio interno de QA/calibración. No se incluye en el catálogo visible, no se expone mediante APIs de contenido, no entra en el generador ni en sesiones de estudio. |
| `archived` | Elemento conservado por historial o compatibilidad; no se publica ni se utiliza para generar sesiones. |

La insignia `SUPPORT_ONLY` para un ejercicio se deriva de `item_role = calibration`. No equivale a `verification_status`.

### 4.8. Atributos específicos de Química orgánica y formulación

Para hacer cumplir el matiz de `TEMARI_OFICIAL.md` §7.3:

- Todo `ExerciseItem` de Química orgánica declara un único `assessment_mode` que debe estar incluido en `ScopeRule.assessment_modes[]`.
- La regla de «un solo grupo funcional» solo restringe `formulate_name`; nunca restringe `identify_from_given`.
- En `formulate_name` orgánica, un ítem puede declarar `accepted_iupac_variants`: `preferred = IUPAC_2021` y `accepted_equivalents = [IUPAC_1993, IUPAC_1979]`.
- `recognize_reaction_type` no admite ítems que pidan productos (`predict_products`, excluido).

### 4.9. Vocabulario de `assessment_mode`

- **Química:** `formulate_name`, `identify_from_given`, `recognize_reaction_type`, `predict_geometry_from_lewis`, `interpret_solubility_kps_relation`, `compute_molar_solubility_from_kps`, `predict_solubility_le_chatelier`, `interpret_spectrum_simple`, `compute`, `justify`, `interpret_data`. `predict_products` se conserva únicamente como referencia histórica/interna para calibración; no es un modo admitido para generar ejercicios PAU 2027.
- **Biología:** `interpret_pedigree`, `build_pedigree`, `use_dichotomous_key`, `interpret_graph_table_scheme`, `build_graph_table_scheme`, `interpret_experimental_results`, `design_experiment`, `comment_scientific_text`, `detect_errors`, `compute_small_numeric`.

## §5. Modelo de datos personal (progreso)

El progreso personal puede modelarse como un registro de eventos inmutables. Los estados de tarjetas, progreso por tema y errores abiertos son proyecciones reconstruibles. La inmutabilidad y el `device_id` son una propuesta de implementación (`DAT-06`), no un requisito independiente aprobado.

### 5.1. Evento

`event_id` (UUID), `device_id`, `timestamp`, `schema_version`, `event_type` y `payload`.

| `event_type` | Contenido del `payload` |
|---|---|
| `card_reviewed` | `card_id`, `content_version`, valoración (`1`–`4`), `review_date` (fecha local `YYYY-MM-DD`; eventos históricos sin `review_date` derivan la fecha local de `timestamp`). |
| `item_attempted` | `item_id`, `rule_id`, `content_version`, resultado de la autoevaluación y, si existe, resultado de comprobación automática del formato cerrado. |
| `error_logged` | `item_id`, `rule_id`, tipo de error, nota breve. |
| `error_resolved` | Referencia al `error_logged`. |
| `session_completed` | Tipo (`micro_3`, `micro_5`, `micro_10`, `micro_15` u otra), duración y elementos trabajados. |
| `study_time_logged` | Tiempo de estudio no registrado ya por `session_completed` (por ejemplo, estudio externo o manual); duración y ámbito. |
| `settings_changed` | Clave y valor (capacidad semanal, fecha de examen, etc.). |

**Regla de no duplicación:** una sesión registrada mediante `session_completed` no genera además un `study_time_logged` por los mismos minutos. `study_time_logged` se reserva para tiempo no cubierto por una sesión ya contabilizada.

### 5.2. Almacenes en IndexedDB

- **`events`:** registro de eventos, solo se añade, si se aprueba el modelo de eventos.
- **Proyecciones derivadas** (cachés reconstruibles): `cardState`, `topicProgress`, `openErrors`.
- **`settings`:** configuración, con `updatedAt`.
- **`meta`:** `schema_version`, `device_id` y versiones de contenido vistas.

### 5.3. Relación con el contenido cambiante

Los eventos guardan identificadores estables y la versión de contenido vigente en ese momento. Si un elemento se retira (`deprecated_by`), el progreso se conserva y se enlaza con su sustituto. Si cambia la regla curricular a la que apuntaba, el progreso se mantiene y el elemento se revisa en la siguiente construcción.

### 5.4. Exportación e importación (`DAT-02`)

La exportación es un fichero JSON con `schema_version`, `device_id` (si se aprueba `DAT-06`), eventos y ajustes. La importación fusiona por `event_id` si se adopta el modelo de eventos: es idempotente, no duplica ni sobrescribe, y rechaza versiones de esquema desconocidas con un mensaje claro.

### 5.5. Persistencia (`DAT-07`, propuesta)

Se propone solicitar almacenamiento persistente y recordar periódicamente exportar una copia, porque algunos sistemas pueden purgar almacenamiento local. Esta funcionalidad sigue siendo propuesta y no se considera criterio de aceptación hasta su aprobación.

## §6. `ProgressRepository`

Interfaz del dominio con los datos personales (`DAT-03`). Se describe conceptualmente, sin código.

| Operación | Función |
|---|---|
| `appendEvent` | Añade un evento (idempotente por `event_id`, si se adopta el modelo). |
| `listEvents` | Devuelve eventos desde un instante. |
| `getCardState`, `listDueCardStates` | Estado de una tarjeta y consulta informativa de tarjetas vencidas (`due_date <= todayLocal`), sin cola obligatoria ni límite diario. |
| `getTopicProgress` | Progreso por regla o bloque. |
| `listErrors` | Errores abiertos o resueltos. |
| `getSettings`, `updateSettings` | Configuración. |
| `exportAll`, `importAll` | Exportación y fusión (§5.4). |

**Implementaciones previstas:**

- **Local (IndexedDB):** primera implementación, derivada de requisitos aprobados.
- **Remota (Firestore u otro proveedor):** fase posterior. Firebase Auth y Firestore son candidatos (`DAT-05`), no una selección definitiva (`O-03`).

## §7. Repetición espaciada

| ID | Decisión | Estado | Deriva de |
|---|---|---|---|
| `TEC-07` | Interfaz pura `Scheduler` (independiente de React e IndexedDB) que, dado el estado de una tarjeta, la valoración y la fecha local (`YYYY-MM-DD`), devuelve el siguiente estado y `due_date`. Implementación aprobada: SM-2 adaptado. | Aprobada (2026-11-29) | `SRS-01`, `SRS-03` |
| `TEC-08` | El estado SRS de cada tarjeta se reconstruye de forma determinista desde los eventos `card_reviewed` ordenados por `timestamp`, usando `review_date` (`YYYY-MM-DD`) o derivándola de `timestamp` en eventos históricos sin `review_date`. | Aprobada (2026-11-29) | `SRS-02` |
| `TEC-09` | Escala de valoración de cuatro niveles con correspondencia SM-2 explícita: `Oblidada→2` (fallo), `Difícil→3` (acierto), `Bé→4` (acierto), `Fàcil→5` (acierto). | Aprobada (2026-11-29) | `SRS-03` |

- **Reglas SM-2 aprobadas (`Scheduler`):**
  - Intervalos iniciales comunes para los tres aciertos (`q >= 3`): primer acierto `1` día, segundo acierto `6` días, desde el tercero `round(interval_days * EF_nuevo)`.
  - Factor de facilidad (`EF`): fórmula clásica SM-2 (`EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))`), inicial `2.5`, mínimo `1.3`, sin límite máximo arbitrario, redondeado a dos decimales.
  - Programación por día natural local (`YYYY-MM-DD`), recalculando siempre desde la fecha del repaso tanto en repasos anticipados como tardíos.
- **Repasos repetidos el mismo día:** cada tarjeta mantiene `last_review_date` (`YYYY-MM-DD`) y `last_day_outcome` (`'positive' | 'negative' | null`):
  - El primer repaso positivo del día (`last_review_date !== today`) avanza el intervalo y fija `last_day_outcome = 'positive'`.
  - Los repasos positivos adicionales en el mismo día (`last_review_date === today`) registran el evento pero **no** aumentan `repetitions` ni `interval_days` ni modifican `EF` o `due_date`.
  - Un repaso negativo posterior en el mismo día (`last_review_date === today && last_day_outcome !== 'negative'`) empeora el estado SRS una sola vez (reinicia `repetitions = 0`, `lapses + 1`, `interval_days = 1`, actualiza `EF` y fija `last_day_outcome = 'negative'`).
  - Pulsaciones negativas repetidas en la misma jornada (`last_review_date === today && last_day_outcome === 'negative'`) registran el evento sin aplicar penalizaciones adicionales.
- **Acceso libre y contenido pendiente:** el catálogo completo es accesible libremente sin límite diario de tarjetas nuevas, sin duración obligatoria y sin cola obligatoria. `listDueCardStates` es una consulta informativa que excluye tarjetas vinculadas a reglas `PENDING_VERIFICATION` hasta su verificación (manteniéndolas visibles en el catálogo; `O-05` sigue abierto para teoría y recursos).

## §8. Ejercicios y autoevaluación

**Restricción aprobada:** no hay autocorrección de texto libre (`TST-02`). La aplicación puede comprobar formatos cerrados si se aprueban los formatos y reglas correspondientes; las respuestas abiertas se autoevalúan con rúbrica.

| `answer_type` | Cómo se evalúa |
|---|---|
| `mcq` | Comparación con la opción correcta. |
| `numeric` | Valor con tolerancia absoluta o relativa, unidad canónica con alias y normalización de notación, si se aprueba ese formato. |
| `ordering` | Comparación de la secuencia. |
| `matching` | Comparación de pares. |
| `self_graded` | La estudiante resuelve en papel, revela la solución completa y la rúbrica, y marca cada criterio. Resultado registrado como `item_attempted`. |

**Fórmulas y nombres químicos (`TST-05`, propuesta):** no se evalúan comparando texto libre. Se puede usar un constructor guiado o resolución en papel con autoevaluación. Las variantes IUPAC aceptadas se documentan en la solución y rúbrica.

**Rúbricas calibradas con 2026:** los criterios observados (por ejemplo, formulaciones lamarckianas, cifras de rendimiento ATP, localización subcelular y unidades en micrografías) se incorporan como líneas de rúbrica marcadas como calibración, no como reglas de detección automática ni como penalizaciones confirmadas para 2027.

**Reglas de examen:** la penalización de 0,5 puntos por fórmula incorrecta en Química está confirmada según la ficha. La penalización de 0,10 por unidades permanece pendiente. En la primera versión no se descuentan automáticamente puntos por reglas de examen cuya aplicación no esté confirmada y formalmente modelada.

| ID | Decisión | Estado | Deriva de |
|---|---|---|---|
| `TEC-10` | Evaluación automática solo en formatos cerrados aprobados; el resto, por autoevaluación con rúbrica. | Propuesta | `TST-02`, `TST-04` |
| `TEC-11` | Constructor guiado de fórmulas y nombres, o resolución en papel. | Propuesta | `TST-05` |

## §9. Planificador

El planificador adaptable está aprobado como capacidad (`PLN-01`), pero el diseño determinista, sus pesos y sus entradas concretas siguen siendo propuestas.

Diseño propuesto:

1. **Presupuesto semanal:** la usuaria fija su dedicación entre 4 y 6 horas y los días disponibles.
2. **Prioridad por tema:** suma ponderada y explicable de tarjetas vencidas, errores abiertos, días desde la última práctica, falta de cobertura y prioridad de materia.
3. **Reparto:** el presupuesto se distribuye en sesiones por día.
4. **Replanificación:** si se pierde un día, el plan se recalcula con el tiempo restante, sin acumular un atraso imposible.
5. **Fecha de examen:** configurable mientras el calendario oficial siga pendiente (`EXA-GEN-CAL`, `PLN-04`).

El planificador nunca propone contenido curricular de una regla `EXCLUDED_2027`.

| ID | Decisión | Estado | Deriva de |
|---|---|---|---|
| `TEC-12` | Planificador determinista con pesos configurables y motivo visible por sugerencia. | Propuesta | `PLN-01`, `PLN-03`, `PLN-05` |

## §10. Compositor de sesiones de microestudio

Diseño propuesto: dado un tiempo (3, 5, 10 o 15 minutos), componer una sesión con repasos vencidos, temas con errores recientes y ejercicios disponibles, según la composición de `MIC-02` cuando se apruebe. El compositor solo selecciona ejercicios `training` aptos; nunca incorpora referencias `calibration`, elementos `archived` ni ejercicios vinculados a reglas `EXCLUDED_2027` o `PENDING_VERIFICATION`. La estimación de duración puede derivarse de tiempos registrados, pero debe evitar contar dos veces `session_completed` y `study_time_logged`.

| ID | Decisión | Estado | Deriva de |
|---|---|---|---|
| `TEC-13` | Compositor de sesiones con estimación de duración basada en el historial. | Propuesta | `MIC-01`, `MIC-02` |

## §11. Reglas automáticas de validación

Se ejecutan en la construcción y en integración continua. Si falla una regla de bloqueo, el contenido afectado no se publica. Los controles que dependan de decisiones aún abiertas se marcan como pendientes, no se simulan como aprobados.

| ID | Regla | Falla si… |
|---|---|---|
| `V-C1` | Integridad de enumerados y campos de valor único. | Hay un valor fuera de su enumerado o una etiqueta compuesta. |
| `V-C2` | Cada `EvidenceLink` usa una función permitida por el tipo de fuente (`REGISTRO` §1.5). | Un examen define o referencia alcance. |
| `V-C3` | Puerta de validación/publicación para reglas clasificadas `CONFIRMED_2027` o `EXCLUDED_2027`: exige vínculo definitorio a fuente `verified_literal`, con URL, fecha de acceso y localizador tipado completos. | Falta cualquiera de esos elementos o el localizador es heredado/no asignado; se bloquea la validación/publicación, pero no se cambia el `verification_status` curricular por esa carencia. |
| `V-C4` | `EXCLUDED_2027` exige `exclusion_basis = express_statement`. | La exclusión se deduce únicamente de una ausencia. |
| `V-C5` | `illustrates` y `calibrates` nunca elevan un estado. | Una regla confirmada/excluida solo se apoya en vínculos ilustrativos o de calibración. |
| `V-C6` | Una regla `depth_unspecified` tiene tope de dificultad. | No lo tiene o es `intermediate` sin decisión registrada. |
| `V-C7` | Aislamiento de ítems según `item_role`. | Un `training` apunta a una regla excluida o pendiente; un elemento `calibration` se incluye en el catálogo de estudiante, una API de contenido, el generador o sesiones; un `archived` se publica o se selecciona para sesiones. |
| `V-C8` | Se respetan las restricciones de ejemplo por característica de tarea/representación. | Un ítem utiliza una característica bloqueada (por ejemplo, pide dibujar resonancia de SO₂), no simplemente porque mencione la molécula. |
| `V-C9` | Todo ítem de Química orgánica declara un modo válido. | Falta `assessment_mode`, el modo no está incluido en `ScopeRule.assessment_modes[]` o `formulate_name` incumple los límites de `SRC-QUI-03`. |
| `V-C10` | Bloqueo de generación de ejercicios para reglas `PENDING_VERIFICATION`. | El generador produce o publica cualquier `ExerciseItem` basado en una regla pendiente, incluso con aviso. Esta regla no decide el tratamiento de teoría, recursos o tarjetas (`O-05`). |
| `V-C11` | Las reglas `REFERENCE_2025` tienen un vínculo `reference_scope` a una fuente de 2025. | Su único apoyo es un examen anterior. |
| `V-C12` | Una regla no se sustenta solo en `SRC-QUI-05`. | Su único vínculo definitorio es esa fuente de ejemplos. |
| `V-C13` | `support_only = true` limita las funciones según el tipo de relación: para alcance, `illustrates`/`calibrates`; para `ExamRule`, `calibrates_exam_rule`. | Una fuente de apoyo define o enmarca el alcance, o define una regla de examen. |
| `V-C14` | Integridad referencial e inmutabilidad de identificadores. | Falta una referencia, se reutiliza/renumera un ID o cambia contenido sin subir `content_version`. |
| `V-C15` | Elementos retirados con `deprecated_by` en lugar de borrarse si tienen progreso asociado. | Desaparece un elemento con progreso asociado. |
| `V-C16` | Los activos tienen `alt_text` en catalán y `license_status`. | Falta alguno. El estado de licencia puede estar pendiente, pero debe registrarse. |
| `V-C17` | Todo contenido publicado declara `lang` y es `ca`. | Falta `lang` o no es catalán. |
| `V-C18` | Puerta de validación/publicación para reglas de examen clasificadas `CONFIRMED_2027`: exige vínculo `defines_exam_rule` a una fuente verificada que supera V-S1. | Solo tienen `calibrates_exam_rule`/`frames_exam_rule` o falta metadato obligatorio; se bloquea la validación/publicación sin cambiar la clasificación curricular. |
| `V-C19` | Separación de vocabularios. | `workflow_status` usa un valor curricular, o un requisito técnico/producto recibe un estado curricular. |
| `V-C20` | Integridad de `ScopeRule.assessment_modes[]` y correspondencia con los ítems. | La lista contiene valores duplicados/no admitidos, un ejercicio usa un modo no incluido o se genera un ítem para una regla sin modos declarados. **Pendiente de implementación y prueba.** |
| `V-C21` | Coherencia de `scope_condition` y de la insignia derivada `REQUIRES_NUANCE`. | Una restricción explícita carece de condición tipada, una condición contradice la regla o se almacena `REQUIRES_NUANCE` como estado independiente. Debe cubrir, entre otros, `QUI-B1-FOTON` (`partial`) y la restricción de SO₂ (`task_dependent`). **Pendiente de implementación y prueba.** |
| `V-C22` | Aislamiento integral de `EXCLUDED_2027` y `calibration`. | Una regla excluida o un ítem de calibración aparece en interfaces/APIs de estudiante, en el generador o en sesiones; solo se permite la conservación en el repositorio interno de QA/calibración. **Pendiente de implementación y prueba.** |
| `V-C23` | Bloqueo de extremo a extremo de la generación con reglas `PENDING_VERIFICATION`. | Cualquier camino del generador crea, publica o selecciona un ejercicio basado en una regla pendiente; no existe excepción por aviso. **Pendiente de implementación y prueba.** |
| `V-C24` | Puerta de publicación independiente de la clasificación curricular. | Un contenido se presenta como `CONFIRMED_2027` sin metadatos obligatorios ni evidencia localizable; el validador debe bloquear la publicación y conservar intacto el estado curricular. No se crean perfiles de publicación paralelos `draft/release`. Se mantiene el `workflow_status` interno separado, con sus valores propios (`draft`, `review`, `ready`, `blocked_by_syllabus`). **Pendiente de implementación y prueba.** |

## §12. Decisiones técnicas derivadas de requisitos aprobados

| ID | Decisión técnica | Estado | Deriva de |
|---|---|---|---|
| `TEC-19` | Mostrar el estado curricular asociado a cada pieza de contenido (`CUR-01`) y excluir las reglas `EXCLUDED_2027` de los contextos de estudio (`CUR-02`). La presentación visual concreta se decide en diseño. | Propuesta derivada de `CUR-01` y `CUR-02`, ambos propuestos; no constituye requisito aprobado | `CUR-01`, `CUR-02` |
| `TEC-20` | Proporcionar proyecciones de progreso por tema y un registro consultable de errores, manteniendo sus datos vinculados a reglas e ítems cuando existan esas relaciones. | Aprobada como consecuencia técnica de requisitos aprobados; el esquema detallado sigue propuesto | `PRG-01`, `PRG-02` |

`TEC-19` y `TEC-20` son identificadores técnicos canónicos; no se reutilizan. Su inclusión no convierte en aprobadas todas las decisiones de interfaz o campos opcionales descritos en el resto del documento.

## §13. Seguridad, privacidad y accesibilidad

### Privacidad y seguridad

- `NFR-03` propone no utilizar telemetría ni scripts de terceros en tiempo de ejecución; sigue siendo propuesta.
- Los datos personales permanecen en el dispositivo durante la fase local. La política de qué datos se sincronizan se decidirá al diseñar F7; sincronizar solo el progreso (`DAT-08`) es una propuesta.
- Una política de seguridad de contenido restrictiva y tipografías propias alojadas por la aplicación son propuestas técnicas.
- Ningún secreto se incorpora al código. Las claves públicas de configuración del proveedor remoto, cuando exista, no se tratan como secretos; la protección debe residir en las reglas y controles del servicio.
- Cuando exista sincronización: se propone aislar datos por usuario, minimizar campos y prever borrado de cuenta/datos. Depende de `O-03`.

### Accesibilidad (`DSN-05`, objetivo propuesto WCAG 2.2 AA)

- Colores definidos como tokens; el verde claro de Biología no se usa como texto sobre marfil (`DSN-04`, propuesta).
- Zonas táctiles suficientes, foco visible y navegación por teclado en escritorio.
- Respeto a preferencias de movimiento reducido.
- `lang` por contenido, texto alternativo en catalán y salida accesible de fórmulas (por ejemplo MathML), sujeto a aprobación de `LNG-03` y `DSN-05`–`DSN-07`.

| ID | Decisión | Estado | Deriva de |
|---|---|---|---|
| `TEC-14` | Política de seguridad de contenido restrictiva y ausencia de llamadas externas no imprescindibles en la fase local; se permiten las conexiones requeridas si se aprueba descarga bajo demanda o sincronización. | Propuesta | `NFR-03`, `O-01`, `DAT-04` |
| `TEC-15` | Accesibilidad WCAG 2.2 AA como objetivo, con tokens de color y fórmulas accesibles. | Propuesta | `DSN-04`, `DSN-05`, `DSN-06` |

## §14. PWA y modo offline

La aplicación es una PWA instalable (`TEC-02`). Los datos personales se almacenan localmente, por lo que las operaciones que ya estén cargadas pueden funcionar sin conexión. El modo offline completo y la disponibilidad offline de todo el contenido siguen abiertos (`NFR-02`, `O-01`):

| Opción | Descripción | Impacto |
|---|---|---|
| A | Precache de la aplicación y de todo el contenido. | Uso totalmente offline; mayor tamaño inicial y actualizaciones más pesadas. |
| B | Precache de la aplicación; el contenido se descarga bajo demanda y se guarda al usarse. | Menor tamaño inicial; contenido no visitado requiere conexión la primera vez. |

Hasta decidirlo, el plan no asume ninguna opción. Las actualizaciones de contenido se versionan (`content_version`) si se aprueba el catálogo versionado.

## §15. Sincronización (fase posterior)

La sincronización móvil-ordenador es necesaria para la versión final (`DAT-04`) y se desplaza a una fase posterior. El diseño debe anticipar la unión de eventos, pero los detalles del esquema de eventos siguen siendo propuestas.

- **Unión de eventos:** propuesta basada en `event_id` único; al sincronizar se fusionarían conjuntos de eventos sin sobrescribirlos.
- **Ajustes:** propuesta de resolución por última escritura (`updatedAt`).
- **Candidatos:** Firebase Auth y Firestore (`DAT-05`), con una colección por usuario y reglas de seguridad por `uid`; el proveedor definitivo sigue abierto (`O-03`).
- Las cuotas y condiciones del plan gratuito deberán verificarse en documentación vigente antes de elegir proveedor.
- La exportación/importación aprobada (`DAT-02`) se mantiene como mecanismo de copia de seguridad independiente.

| ID | Decisión | Estado | Deriva de |
|---|---|---|---|
| `TEC-16` | Sincronización por unión de eventos, con ajustes por última escritura. | Propuesta | `DAT-04`, `DAT-06` |
| `TEC-17` | Firebase Auth y Firestore como candidatos; backend definitivo por confirmar. | Aprobada como candidato | `DAT-05` |

## §16. Despliegue y coste

- **Alojamiento:** estático y gratuito (GitHub Pages, Cloudflare Pages o Firebase Hosting; elección abierta).
- **Integración continua:** opción gratuita para ejecutar validadores y construir la aplicación.
- **Sin servidor propio ni base de datos remota en la primera versión local**, siempre que el alcance de la primera versión mantenga esa decisión.
- La aplicación no utiliza servicios de pago ni APIs de IA en producción (`PRD-04`, `PRD-05`). La eventual sincronización remota requiere un servicio y sus condiciones se deben comprobar antes de adoptarlo.

## §17. Fases técnicas y dependencias

Las fases reproducen `PRODUCT_SPEC.md` §17. Su alcance efectivo depende de `O-02` y de las propuestas que se aprueben.

| Fase | Entregables técnicos | Depende de |
|---|---|---|
| Hito 0 (piloto técnico) | Esquema de contenido, validador `V-C*`, importación de reglas y fuentes y un bloque piloto (formulación, `SRC-QUI-03`). | `REGISTRO`, `TEMARI` |
| F1 | Catálogo/compilador de contenido, lector de `Temari`, estados curriculares e `Inici` mínimo. | Hito 0 |
| F2 | `ProgressRepository` local, tarjetas y programador SRS (`TEC-07`–`TEC-09`). | F1 |
| F3 | Tipos de ejercicio, autoevaluación y constructor guiado, si se aprueba. | F1, F2 |
| F4 | Proyecciones de progreso y registro de errores (`Progrés`). | F2, F3 |
| F5 | Compositor de sesiones (`Estudi ràpid`). | F2, F3 |
| F6 | Planificador. | F4 |
| F7 | Sincronización. | F2 y decisión `O-03` |

> **Estado de validación F2 — Persistencia local (29/11/2026):** Implementado `ProgressRepository` (`LocalProgressRepository` sobre API nativa de IndexedDB) con pruebas automáticas (6/6 en Vitest + `fake-indexeddb`) y validación manual en navegador superada (error de prueba, objetivo semanal y valoración de tarjeta conservados tras recarga y cierre/reapertura, sin errores). El diseño del programador SRS (`O-04`, `TEC-07`–`TEC-09`) queda aprobado el 29/11/2026 y **pendiente de implementación en código**.

La arquitectura puede planificarse sin que todos los pendientes curriculares estén cerrados. La clasificación curricular se conserva separada de la validación: las reglas sin metadatos o localizadores suficientes no superan la puerta de publicación. Los ejercicios de reglas `PENDING_VERIFICATION` no se generan por defecto; `O-05` sigue abierto para teoría, recursos y tarjetas.

## §18. Pendientes y bloqueos técnicos abiertos

| Pendiente | Qué falta |
|---|---|
| Modo offline (`O-01`) | Decidir entre las opciones A y B de §14. |
| Algoritmo de repetición (`O-04`) | **Cerrado (2026-11-29):** SM-2 adaptado (`TEC-07`–`TEC-09`), sin límite diario ni cola obligatoria. Pendiente de implementación en código. |
| Backend de sincronización (`O-03`) | Confirmar proveedor y modelo de autenticación. |
| Flujo de producción de contenido (`O-07`) | Definir cómo se redactan, validan y publican teoría, tarjetas y ejercicios. |
| Contenido `PENDING_VERIFICATION` (`O-05`) | Decidir el tratamiento de teoría, recursos y tarjetas. Los ejercicios quedan bloqueados de generación por defecto; no se publican con un simple aviso. |
| Librería para IndexedDB | Elegir entre una capa ligera (`idb`) y otra más completa (Dexie). |
| Estrategia de pruebas | Pruebas unitarias de validadores, programador SRS y fusión de eventos, si se aprueba. |
| Licencia de figuras y textos (`O-10`) | Determinar qué se puede reproducir. |
| Pendientes curriculares | Los listados en `TEMARI_OFICIAL.md` §9 y `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` §5. |

## §19. Registro de decisiones técnicas

| ID | Decisión | Estado |
|---|---|---|
| `TEC-01` | React + TypeScript + Vite, CSS propio. | Propuesta |
| `TEC-02` | PWA instalable. | Aprobada |
| `TEC-03` | Contenido en el repositorio, validado en construcción; distribución condicionada por `O-01`. | Propuesta |
| `TEC-04` | Datos personales en IndexedDB tras `ProgressRepository`. | Aprobada |
| `TEC-05` | KaTeX con mhchem precompilados; SVG con texto alternativo. | Propuesta |
| `TEC-06` | Alojamiento estático gratuito e integración continua gratuita. | Propuesta |
| `TEC-07` a `TEC-09` | `Scheduler`, estado derivado de `card_reviewed` y escala SM-2 de cuatro niveles (`2/3/4/5`). | Aprobada (2026-11-29) |
| `TEC-10`, `TEC-11` | Evaluación cerrada más autoevaluación; constructor guiado. | Propuesta |
| `TEC-12` | Planificador determinista. | Propuesta |
| `TEC-13` | Compositor de sesiones. | Propuesta |
| `TEC-14`, `TEC-15` | Seguridad, privacidad y accesibilidad. | Propuesta |
| `TEC-16` | Sincronización por unión de eventos. | Propuesta |
| `TEC-17` | Firebase Auth y Firestore como candidatos. | Aprobada como candidato |
| `TEC-18` | Modo offline completo. | Abierta (`O-01`) |
| `TEC-19` | Estado curricular visible y filtrado de exclusiones en contextos de estudio. | Propuesta derivada de `CUR-01` y `CUR-02`, ambos propuestos |
| `TEC-20` | Proyecciones para progreso y registro de errores. | Aprobada como consecuencia de `PRG-01` y `PRG-02`; esquema detallado propuesto |

## §20. Cambios respecto a la versión 2

| Apartado | Cambio |
|---|---|
| §2 | Se elimina la afirmación absoluta de que la aplicación no hace llamadas externas; se distingue IA en producción de descargas y sincronización. |
| §4.2–§4.5 | `EvidenceLink.origin` se elimina; `rule_provenance` vive en `ScopeRule`; se añade `last_checked_on`; se modela `EditorialConstraint`. |
| §4.3 | `blocked_examples` se precisa por características de tarea/representación; SO₂ no queda bloqueado para cualquier mención. |
| §4.7 y §11 | `V-C7` distingue `training`, `calibration` y `archived`; permite conservar calibración fuera del alcance sin publicarla como estudio ordinario. |
| §11 | `V-C13` incluye `calibrates_exam_rule`; `V-C10` se limita a ejercicios y no resuelve `O-05`. |
| §5 | Se evita el doble conteo entre `session_completed` y `study_time_logged`. |
| §12 | Se definen `TEC-19` y `TEC-20` para requisitos aprobados que ya figuraban en la matriz. |
| §13–§15 | `DAT-07` y `DAT-08` se identifican como propuestas; no se decide offline ni política definitiva de sincronización. |
| §2, §4, §8 y §11 | Se separa clasificación curricular de la puerta de publicación; se bloquea la generación de ejercicios pendientes; `EXCLUDED_2027` y `calibration` quedan aislados como referencias internas; `ScopeRule` usa `assessment_modes[]` y `scope_condition`; se definen V-C20–V-C24 como pendientes de implementación y prueba. |
| §12 y §19 | `TEC-19` pasa a propuesta porque `CUR-01` y `CUR-02` no tienen aprobación explícita acreditada. |
