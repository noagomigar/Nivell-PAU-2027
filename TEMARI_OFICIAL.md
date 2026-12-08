# Temario Oficial PAU 2027 — Química y Biología (Cataluña)

**Versión 3 · última actualización: 2026-11-28**

Documento maestro de alcance curricular de **Nivell PAU 2027**. Define las **reglas de alcance** (`ScopeRule`) y las **reglas de examen** (`ExamRule`) del proyecto, cada una con su estado, condición y evidencia trazable a `REGISTRO_DE_FUENTES_Y_AUDITORIA.md`.

> **Qué cambia respecto a la versión 1:** el estado curricular pertenece ahora a cada regla (nodo × modo de evaluación) y no a un bloque entero; la estructura del examen sale de los nodos curriculares y pasa a reglas de examen; Biología se reorganiza en los siete bloques oficiales; y se incorporan las correcciones verificadas sobre `SRC-QUI-01`. El detalle está en §10.

---

## §1. Reglas de lectura

### 1.1. Cómo se lee una regla

Cada regla tiene un identificador estable (`rule_id`) que se usa como `canonical_id` en `TRACEABILITY_MATRIX.md`. Cada `ScopeRule` admite cero o varios modos en `assessment_modes[]`; no se divide una regla en varias filas por tener más de un modo. Las tablas muestran:

- **Regla y modos permitidos:** qué se pide y bajo qué `assessment_modes[]` (p. ej., `formulate_name`, `identify_from_given`). Una regla puede admitir varios modos sin duplicarse; cada ejercicio concreto utiliza un solo `assessment_mode` incluido en esa lista. Si no hay modos declarados, no se generan ítems hasta asignarlos explícitamente.
- **Estado:** `verification_status` de la regla: `CONFIRMED_2027`, `REFERENCE_2025`, `EXCLUDED_2027` o `PENDING_VERIFICATION`. Una condición (`scope_condition`) se muestra aparte y se lee como `REQUIRES_NUANCE`.
- **Evidencia:** `evidence_function` → fuente, con su localizador (página y apartado en PDF; encabezado en web).

**Procedencia de la regla:**
- **(V)** regla revisada en la auditoría curricular de noviembre de 2026.
- **(H)** regla heredada de la versión 1; aún necesita localizador individual.

En el modelo técnico, esta distinción se guarda en `ScopeRule.rule_provenance` (`new` o `inherited_v1`). No es un campo de `EvidenceLink` ni sustituye al estado curricular.

El `verification_status` es una clasificación curricular, no una certificación de metadatos ni una autorización de publicación. Una regla puede conservar `CONFIRMED_2027` o `EXCLUDED_2027` aunque falten metadatos; en ese caso, la validación V-S1/V-C3 bloquea su uso/publicación hasta completar la evidencia y los localizadores. No se cambia el estado curricular solo para representar una carencia de metadatos. Los localizadores de página y apartado se registran en `TRACEABILITY_MATRIX.md`.

### 1.2. Prevalencia y funciones de las fuentes

- **Química:** `SRC-QUI-01` define el alcance y prevalece sobre `SRC-QUI-05` en caso de duda. `SRC-QUI-03` define el alcance de formulación y nomenclatura. `SRC-QUI-02` define las reglas de examen de Química.
- **Biología:** `SRC-BIO-07` (ficha vigente) define la estructura de bloques, los procedimientos transversales y las reglas de examen. `SRC-BIO-01` (orientaciones 2025) aporta solo el detalle temático de referencia: no es exhaustiva y no ratifica el detalle para 2027.
- **Ejemplos oficiales (`SRC-QUI-05`):** solo `illustrates`. Nunca amplían el alcance ni contradicen una exclusión.
- **Exámenes y criterios de 2026 (`SRC-QUI-06`, `SRC-QUI-07`, `SRC-BIO-05`, `SRC-BIO-06`):** solo `illustrates` y `calibrates`. No confirman ni modifican el alcance. Pueden contener ítems fuera del alcance de 2027.

### 1.3. Condición de profundidad y topes de dificultad

Cuando una regla tiene `scope_condition = depth_unspecified` (el procedimiento está confirmado, pero la fuente no delimita su nivel), el generador de ejercicios aplica un tope de dificultad:

| Nivel | Interpretación |
| :--- | :--- |
| `basic` | Aplicación directa del procedimiento, con pocos pasos y sin conocimientos adicionales no documentados. |
| `intermediate` | Aplicación que requiere combinar varios pasos o interpretar información, siempre dentro del alcance respaldado por las fuentes. |

**Regla conservadora:** la ausencia de un límite de dificultad no autoriza a introducir complejidad no respaldada. Sin evidencia suficiente que justifique `intermediate`, se aplica `basic`. Un tope `intermediate` solo se fija con una decisión registrada.

### 1.4. Exclusiones

`EXCLUDED_2027` exige una exclusión expresa en la fuente, respaldada por la redacción literal y un localizador verificable. Que un concepto no aparezca en una lista no lo excluye. Una formulación positiva («solo se pide…», «solo benceno») no basta por sí sola para declarar una exclusión: hay que comprobar el contexto y localizar el pasaje literal. Mientras no se haya hecho, la regla permanece `PENDING_VERIFICATION`. Las reglas `EXCLUDED_2027` solo pueden conservarse como referencia interna de calibración; nunca se usan para generar contenido ni se muestran a la estudiante.

### 1.5. Vocabulario de `assessment_modes[]` utilizado

`formulate_name`, `identify_from_given`, `recognize_reaction_type`, `predict_products`, `predict_geometry_from_lewis`, `interpret_solubility_kps_relation`, `compute_molar_solubility_from_kps`, `predict_solubility_le_chatelier`, `interpret_spectrum_simple`, `compute`, `justify`, `interpret_data`.

Cada `ScopeRule` conserva un único registro y puede contener varios valores en `assessment_modes[]`. Los modos son explícitos y no se deducen de ejemplos o de reglas próximas. `predict_products` queda como referencia de calibración/histórica y no es un modo de generación de ejercicios PAU 2027.

---

## §2. Reglas de examen (`ExamRule`)

La estructura del examen, las penalizaciones, las convenciones de respuesta, los datos facilitados y el calendario **no son nodos curriculares**. Se modelan como reglas de examen con su propio estado y evidencia (`defines_exam_rule`, `calibrates_exam_rule`, `frames_exam_rule`). La categoría `permitted_materials` no tiene reglas registradas, porque ninguna fuente del paquete las recoge.

### 2.1. Química (`SRC-QUI-02` define; `SRC-QUI-06` y `SRC-QUI-07` calibran)

| `rule_id` | Categoría | Regla | Estado | Evidencia |
| :--- | :--- | :--- | :--- | :--- |
| `EXA-QUI-STRUCT` | `structure` | Cuatro ejercicios obligatorios de $2{,}5$ puntos. En el ejercicio 4 se eligen dos tareas entre cuatro. | `CONFIRMED_2027` (V) | `defines_exam_rule` `SRC-QUI-02` (ficha, actualizada el 2026-11-12; loc. PENDIENTE). `calibrates_exam_rule` `SRC-QUI-06`/`07`: ejercicios 1–3 con dos apartados de $1{,}25$ puntos; en el 4, dos apartados de $1{,}25$ puntos entre cuatro (si responde más de dos, se corrigen los dos primeros). Es una observación de 2026. |
| `EXA-QUI-SCORE-FORM` | `scoring` | Penalización de $0{,}5$ puntos por una fórmula química incorrecta en la subpregunta correspondiente. | `CONFIRMED_2027` (V) | `defines_exam_rule` `SRC-QUI-02` (loc. PENDIENTE). `calibrates_exam_rule` `SRC-QUI-06`/`07` (sin nota negativa). |
| `EXA-QUI-CONV-UNITS-KP` | `answer_conventions` | Uso de unidades en los cálculos de $K_p$. | `CONFIRMED_2027` (V) | `defines_exam_rule` `SRC-QUI-02` (loc. PENDIENTE). |
| `EXA-QUI-SCORE-UNITS` | `scoring` | Penalización de $0{,}10$ puntos por omitir o errar las unidades de un resultado numérico relevante. | `PENDING_VERIFICATION` | `calibrates_exam_rule` `SRC-QUI-06`/`07`. El valor solo consta en los criterios de 2026. |
| `EXA-QUI-SCORE-NODOBLE` | `scoring` | No doble penalización: si un cálculo depende de un resultado previo erróneo, se valora el procedimiento posterior salvo valores absurdos. | `PENDING_VERIFICATION` | `calibrates_exam_rule` `SRC-QUI-06`/`07`. |
| `EXA-QUI-DATA` | `provided_data` | Formato de datos y constantes que se entregarán en 2027. | `PENDING_VERIFICATION` | El modelo de examen de 2025 (no registrado como fuente en este paquete) entrega los datos dentro de los propios ejercicios. No demuestra una tabla general fija para 2027. Es una cuestión de formato, no un contenido curricular. |

### 2.2. Biología (`SRC-BIO-07` define; `SRC-BIO-05` y `SRC-BIO-06` calibran)

| `rule_id` | Categoría | Regla | Estado | Evidencia |
| :--- | :--- | :--- | :--- | :--- |
| `EXA-BIO-STRUCT` | `structure` | Cuatro ejercicios obligatorios de $2{,}50$ puntos, con subapartados y una posible optatividad de hasta un punto. La redacción literal de la optatividad se transcribe sin interpretar. | `CONFIRMED_2027` (V) | `defines_exam_rule` `SRC-BIO-07` (ficha, actualizada el 2026-11-16; loc. PENDIENTE). `calibrates_exam_rule` `SRC-BIO-05`/`06`: cinco subapartados de $0{,}5$ puntos (o $0{,}4 + 0{,}6 + 0{,}5 + 0{,}5 + 0{,}5$) y sin optatividad entre preguntas. La ficha vigente prevalece sobre esa observación de 2026. |
| `EXA-BIO-TYPES` | `structure` | Tipologías de pregunta: cerradas, semiconstruidas, abiertas, comentarios científicos y detección de errores. | `CONFIRMED_2027` (V) | `defines_exam_rule` `SRC-BIO-07` (loc. PENDIENTE). |
| `EXA-BIO-CRITERIA` | `scoring` | Criterios generales de evaluación detallados en la ficha. | `CONFIRMED_2027` (V) | `defines_exam_rule` `SRC-BIO-07` (loc. PENDIENTE). El detalle se transcribe al asignar el localizador. |
| `EXA-BIO-SCORE-NUM` | `scoring` | Penalizaciones numéricas específicas, si existen más allá de los criterios generales. | `PENDING_VERIFICATION` | `calibrates_exam_rule` `SRC-BIO-05`/`06` (rúbricas de 2026: ver §8.4). La estructura está confirmada; las penalizaciones numéricas no. |

### 2.3. Calendario

| `rule_id` | Categoría | Regla | Estado | Evidencia |
| :--- | :--- | :--- | :--- | :--- |
| `EXA-GEN-CAL` | `calendar` | Fechas y horarios de la convocatoria PAU 2027. | `PENDING_VERIFICATION` | `defines_exam_rule` prevista en `SRC-GEN-01` (`located_unread`). |

### 2.4. Integración de bloques observada en 2026 (`calibrates`)

Estas observaciones calibran tipología y dificultad; no definen alcance.

- **Química:** los ejercicios combinan varios bloques en un mismo contexto temático (termoquímica con orgánica y estereoquímica; ácido-base con espectroscopia IR; redox con solubilidad; equilibrio ácido-base con cinética, biopila, Faraday y polímeros).
- **Biología:** cada ejercicio gira en torno a un hilo conductor científico, divulgativo o cotidiano que enlaza de dos a cuatro bloques (genética, evolución y CRISPR; ciclo celular, cáncer, análisis gráfico, PCR y vacunas de mRNA; microbiología, quimioautotrofia, glucólisis y operón; filogenia y PCR/qPCR; microscopía, fermentaciones y fosforilación oxidativa; genética ABO y acondroplasia, código genético, mastocitos y pedigrí; biomoléculas, viroides y transferencia horizontal).

---
## §3. Química — Bloque 1: Estructura atómica, tabla periódica, enlace químico y fuerzas intermoleculares

Fuente rectora: `SRC-QUI-01` (`defines_scope`). Los ejemplos de `SRC-QUI-05` ilustran; los exámenes de 2026 calibran.

| `rule_id` | Regla y modo | Estado · condición | Evidencia |
| :--- | :--- | :--- | :--- |
| `QUI-B1-CONF-ELEC` | Configuraciones electrónicas; ubicación en grupo, periodo y bloque ($s, p, d, f$); series isoelectrónicas (`identify_from_given`, `compute`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 1 · `calibrates` `SRC-QUI-06` Ej. 2.1 |
| `QUI-B1-PROP-PER` | Propiedades periódicas: radio atómico e iónico, energía de ionización (definición, signo positivo y justificación por nivel energético, apantallamiento y carga nuclear efectiva), afinidad electrónica y electronegatividad (`justify`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 1 · `calibrates` `SRC-QUI-06` Ej. 2.1 |
| `QUI-B1-FOTON` | Relación entre la energía del fotón, la frecuencia y la longitud de onda (`compute`). | `CONFIRMED_2027` (V) · `scope_condition = partial` | `defines_scope` `SRC-QUI-01` §1.1.2, p. 11 · `calibrates` `SRC-QUI-07` Ej. 3.2. La relación con el número de onda ($\lambda = \bar{\nu}^{-1}$) procede solo de calibración y permanece pendiente de localizar; no se generan ejercicios que la requieran. El resto de la relación energía-frecuencia-longitud de onda conserva su clasificación confirmada. |
| `QUI-B1-BORN-HABER` | Enlace iónico y ciclo de Born-Haber: identificación, definición y signos de energía de ionización, afinidad electrónica y energía reticular (`identify_from_given`, `justify`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 1 |
| `QUI-B1-LEWIS` | Estructuras de Lewis de moléculas y iones, con los pares no enlazantes de los átomos centrales y adyacentes (`compute`, `justify`). | `CONFIRMED_2027` (V) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 2 |
| `QUI-B1-LEWIS-RESON-EXCL` | Estructuras de Lewis con formas resonantes. | `EXCLUDED_2027` (V) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE; exclusión expresa) |
| `QUI-B1-RPECV-GEO` | Teoría RPECV: predecir la geometría a partir de estructuras de Lewis en moléculas con **uno o varios átomos centrales** (p. ej., $\text{H}_2\text{O}$, $\text{CH}_2=\text{CH}_2$). Geometrías incluidas: lineal $\text{AB}_2$, plana trigonal $\text{AB}_3$ y tetraédrica $\text{AB}_4$, más las derivadas expresamente recogidas: $\text{AB}_2\text{E}_1$ angular (como $\text{SO}_2$), $\text{AB}_3\text{E}_1$ piramidal trigonal (como $\text{NH}_3$) y $\text{AB}_2\text{E}_2$ angular (como $\text{H}_2\text{O}$) (`predict_geometry_from_lewis`). | `CONFIRMED_2027` (V) · `scope_condition = task_dependent` · SO₂ bloqueado solo para tareas que exijan dibujar o justificar formas resonantes | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 2 · `calibrates` `SRC-QUI-06` Ej. 2.2, `SRC-QUI-07` Ej. 1.2. La geometría puede trabajarse cuando la estructura correspondiente se proporciona; la restricción afecta a la representación/justificación de resonancia, no a toda mención de SO₂. Los ángulos de enlace aproximados proceden de la versión 1 (H). |
| `QUI-B1-RPECV-EXCL` | Geometrías $\text{AB}_5$ y $\text{AB}_6$. | `EXCLUDED_2027` (V) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE; exclusión expresa) |
| `QUI-B1-POLARIDAD` | Polaridad de enlace y polaridad molecular por simetría (`justify`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 2 · `calibrates` `SRC-QUI-06` Ej. 2.2, `SRC-QUI-07` Ej. 1.2 |
| `QUI-B1-FUERZAS-INTERMOL` | Fuerzas de Van der Waals (dispersión, dipolo-dipolo) y enlaces de hidrógeno ($\text{O}-\text{H}$, $\text{N}-\text{H}$, $\text{F}-\text{H}$); relación con propiedades físicas (puntos de fusión y ebullición de $\text{H}_2\text{O}$, $\text{NH}_3$, $\text{HF}$ frente a $\text{CH}_4$; propiedades mecánicas de polímeros como el Kevlar) (`justify`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 2, 7 y 10 · `calibrates` `SRC-QUI-06` Ej. 2.2 |
| `QUI-B1-DETALLE-CUANTICO` | Detalle cuántico adicional e hibridación de orbitales. | `PENDING_VERIFICATION` | Sin evidencia de que se exija. En la versión 1 quedó como recontraste pendiente. No se excluye ni se confirma. |

> **Nota de uso:** la restricción de `SO₂` es específica de la representación o tarea, no una prohibición general de mencionar la molécula. No se generan ejercicios que pidan dibujar o justificar sus formas resonantes. Mientras no se compruebe cómo lo plantea `SRC-QUI-01`, solo podrá aparecer en un ejercicio de geometría si la representación necesaria está proporcionada y la pregunta se limita a identificar o interpretar la geometría, sin exigir resonancia.

---

## §4. Química — Bloque 2: Termodinámica química y cinética química

| `rule_id` | Regla y modo | Estado · condición | Evidencia |
| :--- | :--- | :--- | :--- |
| `QUI-B2-TERMOQ` | Entalpía estándar de reacción a partir de entalpías estándar de formación ($\Delta H^\circ_{\text{reacció}} = \sum n_p \Delta H^\circ_{f,p} - \sum n_r \Delta H^\circ_{f,r}$); relación con el calor a presión constante ($q_p = \Delta H$); estequiometría energética (`compute`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `calibrates` `SRC-QUI-06` Ej. 3.1 |
| `QUI-B2-GIBBS` | Entropía estándar de reacción, energía libre de Gibbs ($\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$), criterio de espontaneidad ($\Delta G^\circ < 0$) e intervalo de temperaturas de espontaneidad con $\Delta H^\circ$ y $\Delta S^\circ$ constantes (`compute`, `justify`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `calibrates` `SRC-QUI-07` Ej. 1.1 |
| `QUI-B2-CIN-COLISIONES` | Teoría de colisiones (`justify`). | `CONFIRMED_2027` (V) | `defines_scope` `SRC-QUI-01` §2.2.1 · `illustrates` `SRC-QUI-05` Ej. 11c y 12d |
| `QUI-B2-CIN-FACTORES` | Factores que modifican la velocidad de reacción (temperatura, concentración de reactivos, catalizadores y enzimas); distinción entre el efecto cinético del catalizador y parámetros termodinámicos como la entalpía (`justify`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 11c y 12d · `calibrates` `SRC-QUI-07` Ej. 4.2 |
| `QUI-B2-CIN-ORDENES` | Ley diferencial de velocidad y órdenes de reacción 0, 1 y 2 **a partir de datos experimentales** (`compute`, `interpret_data`). | `CONFIRMED_2027` (V) | `defines_scope` `SRC-QUI-01` p. 11 |
| `QUI-B2-CIN-ARRHENIUS-EXCL` | Ecuación de Arrhenius. | `EXCLUDED_2027` (V) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE; exclusión expresa) |
| `QUI-B2-CIN-ESTADO-TRANS-EXCL` | Justificaciones mediante el modelo de estado de transición. | `EXCLUDED_2027` (V) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE; exclusión expresa) |

---

## §5. Química — Bloque 3: Equilibrio químico, ácido-base, solubilidad y redox / electroquímica

| `rule_id` | Regla y modo | Estado · condición | Evidencia |
| :--- | :--- | :--- | :--- |
| `QUI-B3-EQ-KC` | Equilibrio químico homogéneo: constante $K_c$; concentraciones iniciales y de equilibrio tras una perturbación (ecuación de segundo grado); variación de $K_c$ con la temperatura; principio de Le Châtelier frente a cambios de presión y concentración (`compute`, `justify`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `calibrates` `SRC-QUI-06` Ej. 1.1–1.2 |
| `QUI-B3-SOL-RELACION` | Relación entre solubilidad y $K_{ps}$ (`interpret_solubility_kps_relation`). | `CONFIRMED_2027` (V) | `defines_scope` `SRC-QUI-01` p. 12 |
| `QUI-B3-SOL-CALC` | Cálculo concreto de la solubilidad molar ($s$) a partir de $K_{ps}$ (`compute_molar_solubility_from_kps`). | `PENDING_VERIFICATION` | La relación está confirmada (`QUI-B3-SOL-RELACION`), pero la fuente no concreta qué cálculos se exigirán. No se excluye, pero tampoco se genera hasta que un localizador literal lo respalde. `calibrates` `SRC-QUI-07` Ej. 2.2. |
| `QUI-B3-SOL-LECHATELIER` | Predicción de la solubilidad según Le Châtelier: efecto del ion común, efecto salino y disolución de precipitados (`predict_solubility_le_chatelier`, `justify`). | `CONFIRMED_2027` (V) | `defines_scope` `SRC-QUI-01` p. 12 |
| `QUI-B3-SOL-PRECIP-EXCL` | Predecir la formación de precipitados al mezclar dos disoluciones comparando $Q_{ps}$ con $K_{ps}$. | `EXCLUDED_2027` (V) | `defines_scope` `SRC-QUI-01` p. 12 (exclusión expresa) |
| `QUI-B3-AB-EQUILIBRIOS` | Equilibrios de ácidos y bases débiles: $K_a$, $K_w = 1{,}0 \times 10^{-14}$ a $25\,^\circ\text{C}$, $\text{pH}$, $[\text{H}_3\text{O}^+]$, $[\text{OH}^-]$ y concentraciones en equilibrio con o sin aproximación (`compute`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `calibrates` `SRC-QUI-06` Ej. 4.1, `SRC-QUI-07` Ej. 4.1 |
| `QUI-B3-AB-HIDROLISIS` | Hidrólisis de sales ($\text{CH}_3\text{COONa}$, $\text{NH}_4\text{NO}_3$) y carácter ácido, básico o neutro de sus disoluciones (`justify`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `calibrates` `SRC-QUI-07` Ej. 3.1 y 4.1 |
| `QUI-B3-AB-VALORACIONES` | Valoraciones ácido-base: ecuación de neutralización, reactivo valorante, $\text{pH}$ cualitativo en el punto de equivalencia, elección de indicador por su intervalo de viraje, procedimiento y material (bureta, pipeta aforada, Erlenmeyer, indicador) y cálculos de concentración (`compute`, `justify`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `calibrates` `SRC-QUI-06` Ej. 4.2, `SRC-QUI-07` Ej. 3.1 |
| `QUI-B3-REDOX` | Ajuste de semirreacciones; oxidante y reductor; $E^\circ_{\text{redox}} = E^\circ_{\text{red}} - E^\circ_{\text{ox}}$ y criterio de espontaneidad ($E^\circ_{\text{redox}} > 0$) (`compute`, `justify`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `calibrates` `SRC-QUI-07` Ej. 2.1 |
| `QUI-B3-ELECTROQ` | Celdas electroquímicas y biopilas (ánodo, cátodo, semirreacciones) y estequiometría electroquímica con la ley de Faraday ($F = 96\,500\text{ C}\cdot\text{mol}^{-1}$, $1\text{ A} = 1\text{ C}\cdot\text{s}^{-1}$) (`compute`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `calibrates` `SRC-QUI-07` Ej. 4.3. Si la constante se facilita o se debe recordar depende de `EXA-QUI-DATA`. |

> **Retirado respecto a la versión 1:** «desplazamiento del equilibrio por precipitación competitiva». Procedía de un ejercicio de calibración (`SRC-QUI-07`, Ej. 2.2) y no figura como contenido confirmado.

---

## §6. Química — Bloque 4: Química orgánica (isomería, reactividad, polímeros y técnicas espectroscópicas)

| `rule_id` | Regla y modo | Estado · condición | Evidencia |
| :--- | :--- | :--- | :--- |
| `QUI-B4-GF-IDENT` | Reconocimiento y conteo de grupos funcionales en moléculas orgánicas y biomoléculas **proporcionadas**, incluidas moléculas multifuncionales (aspirina, paracetamol, eugenol, isoeugenol, ácido salicílico, monómeros de polímeros, sacarosa, glucosa, fructosa, ácido oleico, ácido 3-hidroxibutanoico) (`identify_from_given`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 3–7 y 11–12 · `calibrates` `SRC-QUI-06` Ej. 3.2, `SRC-QUI-07` Ej. 4.4 |
| `QUI-B4-ISOM-ESTRUCT` | Isomería constitucional: de cadena, de posición y de función (`identify_from_given`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 4 y 7–11 · `calibrates` `SRC-QUI-06` Ej. 3.2, `SRC-QUI-07` Ej. 4.4 |
| `QUI-B4-ISOM-GEOM` | Estereoisomería geométrica (*cis/trans*) en alquenos: sustituyentes distintos en cada carbono del doble enlace; ausencia en anillos aromáticos deslocalizados (`identify_from_given`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 4, 6, 7e, 8c, 10 y 12b |
| `QUI-B4-ISOM-OPT` | Quiralidad e isomería óptica: identificación de carbonos asimétricos o estereocentros (carbono tetraédrico con cuatro grupos distintos) (`identify_from_given`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 4, 6, 10b y 12h · `calibrates` `SRC-QUI-06` Ej. 3.2, `SRC-QUI-07` Ej. 4.4 |
| `QUI-B4-REACT-TIPO` | Reactividad orgánica: **reconocer el tipo de reacción a partir de una reacción dada** (`recognize_reaction_type`). | `CONFIRMED_2027` (V) · `depth_unspecified` · tope `basic` | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 10–12 (adición de $\text{HBr}$ y $\text{H}_2$, condensación y esterificación, hidrólisis de ésteres, reacciones ácido-base de ácidos carboxílicos). La fuente no acota literalmente el conjunto de tipos exigibles; las cuatro familias citadas son ejemplos. |
| `QUI-B4-REACT-PRODUCTOS-EXCL` | Predecir los productos de una reacción o la reacción que sufrirían unos reactivos determinados (`predict_products`). | `PENDING_VERIFICATION` | `SRC-QUI-01` contiene una formulación positiva («solo se pide reconocer…»), pero falta transcribir y localizar literalmente el pasaje y verificar su contexto antes de declarar una exclusión expresa. No se generan ejercicios de esta regla mientras siga pendiente. |
| `QUI-B4-POLIM-TIPO` | Tipos de polimerización: por adición (sin subproducto) y por condensación (con subproducto, p. ej., $\text{H}_2\text{O}$); el nylon como ejemplo de condensación entre un diácido y una diamina; poliamidas (`identify_from_given`, `justify`). | `CONFIRMED_2027` (V) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 3, 5, 7 y 8 · `calibrates` `SRC-QUI-06` Ej. 4.4, `SRC-QUI-07` Ej. 4.4 |
| `QUI-B4-POLIM-CLASIF` | Clasificación de polímeros: poliolefinas o polialquenos, poliésteres y poliamidas; homopolímero frente a copolímero; reticulación química; termoplásticos, termoestables y elastómeros (`identify_from_given`). | `CONFIRMED_2027` (H) | `defines_scope` `SRC-QUI-01` (loc. PENDIENTE) · `illustrates` `SRC-QUI-05` Ej. 3, 5, 7 y 8 |
| `QUI-B4-POLIM-EJEMPLOS` | **Restricción editorial, no `ScopeRule`:** los polímeros concretos citados en los ejemplos (HDPE, PP, PVC, PS, Teflon, Plexiglass, poliisopreno, Buna-N, PET, Kevlar) solo se usan como contexto con estructura o monómeros proporcionados; no se exige memorizar polímeros concretos. | Sin `verification_status` (política editorial) | Fuentes de contexto: `SRC-QUI-05`, `SRC-QUI-06` y `SRC-QUI-07` (no definen alcance) |
| `QUI-B4-POLIM-NL6-PHA` | Nilón-6 y PHA como ejemplos de condensación, y el modelo de monómero del Nilón-6. | `PENDING_VERIFICATION` | `SRC-QUI-01` menciona el nylon de forma genérica (diácido y diamina) y las poliamidas, pero no el Nilón-6 ni los PHA por su nombre. Confirmar si se usan como ejemplos y con qué modelo de monómero. |

La restricción `QUI-B4-POLIM-EJEMPLOS` se conserva como política editorial para no sobredimensionar el aprendizaje de ejemplos; no es una `ScopeRule`, no tiene estado curricular y no puede justificar por sí sola la generación de un ejercicio.
| `QUI-B4-IR` | Espectroscopia IR: fundamento de absorción (transiciones vibracionales) e interpretación de espectros con la tabla de intervalos de número de onda ($\text{cm}^{-1}$) para identificar o descartar grupos funcionales (`interpret_spectrum_simple`). | `CONFIRMED_2027` (V) | `defines_scope` `SRC-QUI-01` p. 11 · `illustrates` `SRC-QUI-05` Ej. 9 · `calibrates` `SRC-QUI-07` Ej. 3.2 |
| `QUI-B4-EM` | Espectrometría de masas: interpretación de **espectros sencillos** ($m/z$ en abscisas, pico base, pico del ion molecular) (`interpret_spectrum_simple`). | `CONFIRMED_2027` (V) | `defines_scope` `SRC-QUI-01` p. 11 · `calibrates` `SRC-QUI-06` Ej. 4.3 |
| `QUI-B4-UV-RMN-EXCL` | Espectroscopia UV y resonancia magnética nuclear (RMN). | `EXCLUDED_2027` (V) | `defines_scope` `SRC-QUI-01` p. 11 (exclusión expresa) |

---
## §7. Química — Formulación y nomenclatura inorgánica y orgánica (`SRC-QUI-03`)

Esta sección recoge el alcance oficial de **«Indicacions sobre formulació inorgànica i orgànica»** (`SRC-QUI-03`, 3 páginas). Todas sus reglas usan el modo `formulate_name`, con `defines_scope` `SRC-QUI-03` y el localizador de página indicado.

| `rule_id` | Regla | Estado | Localizador |
| :--- | :--- | :--- | :--- |
| `QUI-F-INORG-ANION` | Lista oficial de aniones (§7.1.A). | `CONFIRMED_2027` (V) | `SRC-QUI-03` p. 1 |
| `QUI-F-INORG-CATION` | Cationes de estado de oxidación único y cationes con varios estados de oxidación (§7.1.B). | `CONFIRMED_2027` (V) | `SRC-QUI-03` p. 1 |
| `QUI-F-INORG-SIMPLES` | Sustancias simples contempladas (§7.1.C). | `CONFIRMED_2027` (V) | `SRC-QUI-03` p. 1 |
| `QUI-F-INORG-FAMILIAS` | Familias de compuestos inorgánicos contempladas (§7.1.D). | `CONFIRMED_2027` (V) | `SRC-QUI-03` p. 1 |
| `QUI-F-ORG-HC` | Hidrocarburos alifáticos y benceno (§7.2.A). | `CONFIRMED_2027` (V) | `SRC-QUI-03` p. 2 |
| `QUI-F-ORG-GF` | Compuestos con un solo grupo funcional de la tabla oficial, con posibles enlaces $\text{C}-\text{C}$ múltiples (§7.2.B). | `CONFIRMED_2027` (V) | `SRC-QUI-03` p. 2 |
| `QUI-F-ORG-IUPAC` | IUPAC 2021 recomendada; IUPAC 1993 y 1979 aceptadas (§7.2.C). | `CONFIRMED_2027` (V) | `SRC-QUI-03` pp. 2–3 |
| `QUI-F-ORG-AROM-EXCL` | Formular o nombrar aromáticos distintos del benceno. | `PENDING_VERIFICATION` | `SRC-QUI-03` contiene una formulación positiva («solo el benceno»), pero falta transcribir y localizar literalmente el pasaje y verificar su contexto antes de declarar una exclusión expresa. No se generan ejercicios de esta regla mientras siga pendiente. |
| `QUI-F-ORG-MULTIGF-EXCL` | Formular o nombrar compuestos con más de un grupo funcional. | `PENDING_VERIFICATION` | `SRC-QUI-03` contiene una formulación positiva («un solo grupo funcional»), pero falta transcribir y localizar literalmente el pasaje y verificar su contexto antes de declarar una exclusión expresa. No se generan ejercicios de esta regla mientras siga pendiente. |

### 7.1. Química inorgánica

#### A. Lista oficial de aniones (página 1)

| Fórmula | Nombre oficial (catalán) | Nombre equivalente (castellano) | Notas de alcance |
| :--- | :--- | :--- | :--- |
| $\text{O}^{2-}$ | òxid | óxido | Anión monoatómico |
| $\text{O}_2^{2-}$ | peròxid | peróxido | En compuestos, solo $\text{H}_2\text{O}_2$ |
| $\text{OH}^-$ | hidròxid | hidróxido | Bases (hidróxidos) |
| $\text{H}^-$ | hidrur | hidruro | Hidruros |
| $\text{F}^-$ | fluorur | fluoruro | Haluro |
| $\text{Cl}^-$ | clorur | cloruro | Haluro |
| $\text{Br}^-$ | bromur | bromuro | Haluro |
| $\text{I}^-$ | iodur | yoduro | Haluro |
| $\text{CN}^-$ | cianur | cianuro | Pseudohaluro |
| $\text{S}^{2-}$ | sulfur | sulfuro | Anión monoatómico |
| $\text{CO}_3^{2-}$ | carbonat | carbonato | Oxoanión |
| $\text{HCO}_3^-$ | hidrogencarbonat | hidrogenocarbonato | Oxoanión ácido |
| $\text{NO}_2^-$ | nitrit | nitrito | Oxoanión |
| $\text{NO}_3^-$ | nitrat | nitrato | Oxoanión |
| $\text{SO}_3^{2-}$ | sulfit | sulfito | Oxoanión |
| $\text{SO}_4^{2-}$ | sulfat | sulfato | Oxoanión |
| $\text{PO}_4^{3-}$ | fosfat | fosfato | Oxoanión |
| $\text{MnO}_4^-$ | permanganat | permanganato | Oxoanión |
| $\text{CrO}_4^{2-}$ | cromat | cromato | Oxoanión |
| $\text{Cr}_2\text{O}_7^{2-}$ | dicromat | dicromato | Oxoanión |
| $\text{ClO}^-$ | hipoclorit | hipoclorito | Incluye análogos de $\text{Br}$ y $\text{I}$: $\text{BrO}^-$ (hipobromit), $\text{IO}^-$ (hipoiodit) |
| $\text{ClO}_2^-$ | clorit | clorito | Incluye análogos de $\text{Br}$ y $\text{I}$: $\text{BrO}_2^-$ (bromit), $\text{IO}_2^-$ (iodit) |
| $\text{ClO}_3^-$ | clorat | clorato | Incluye análogos de $\text{Br}$ y $\text{I}$: $\text{BrO}_3^-$ (bromat), $\text{IO}_3^-$ (iodat) |
| $\text{ClO}_4^-$ | perclorat | perclorato | Incluye análogos de $\text{Br}$ y $\text{I}$: $\text{BrO}_4^-$ (perbromat), $\text{IO}_4^-$ (periodat) |

#### B. Cationes y estados de oxidación (página 1)

- **Cationes de estado de oxidación único que el alumnado debe conocer y utilizar:**
  - Metales alcalinos: estado de oxidación $+1$ ($\text{Li}^+, \text{Na}^+, \text{K}^+$, etc.).
  - Metales alcalinotérreos: estado de oxidación $+2$ ($\text{Be}^{2+}, \text{Mg}^{2+}, \text{Ca}^{2+}$, etc.).
  - Otros cationes metálicos fijos: $\text{Zn}^{2+}$, $\text{Cd}^{2+}$, $\text{Ag}^{+}$, $\text{Al}^{3+}$.
  - Catión poliatómico: $\text{NH}_4^+$ (ion amonio / *ió amoni*).
- **Cationes metálicos con varios estados de oxidación:** cuando la prueba haga referencia a un catión con más de un estado de oxidación, **el nombre de la sustancia indicará explícitamente el estado de oxidación** (ejemplos oficiales: *clorur de ferro(III)*, *sulfat de coure(II)*).

#### C. Sustancias simples contempladas (página 1)

- Moléculas diatómicas: $\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{F}_2$, $\text{Cl}_2$, $\text{Br}_2$, $\text{I}_2$.
- Gases nobles, metales, carbono ($\text{C}$) y silicio ($\text{Si}$).

#### D. Familias de compuestos inorgánicos contempladas (página 1)

- Óxidos.
- Peróxidos (**solo el peróxido de hidrógeno, $\text{H}_2\text{O}_2$**).
- Hidruros.
- Ácidos.
- Bases (**hidróxidos y amoníaco, $\text{NH}_3$**).
- Sales.

---

### 7.2. Química orgánica: alcance de formulación y nomenclatura

#### A. Hidrocarburos (página 2)

- **Alifáticos:**
  - Alcanos ($\text{C}-\text{C}$): terminación *-à* / *-ano*.
  - Alquenos ($\text{C}=\text{C}$): terminación *-è* / *-eno*.
  - Alquinos ($\text{C}\equiv\text{C}$): terminación *-í* / *-ino*.
- **Aromáticos:** **solo el benceno**.

#### B. Compuestos orgánicos con un solo grupo funcional (página 2)

Se contemplan compuestos con **un solo grupo funcional** de la tabla oficial, que **pueden contener enlaces $\text{C}-\text{C}$ múltiples**:

| Tipo de compuesto | Grupo funcional | Nomenclatura oficial (catalán) |
| :--- | :--- | :--- |
| Derivados halogenados | $-\text{X}$ ($\text{F}, \text{Cl}, \text{Br}, \text{I}$) | prefijos *fluoro-, cloro-, bromo-, iodo-* |
| Alcoholes | $-\text{OH}$ | *-ol* |
| Éteres | $-\text{O}-$ | *-oxi-* |
| Aldehídos | $-\text{CHO}$ | *-al* |
| Cetonas | $-\text{CO}-$ | *-ona* |
| Ácidos carboxílicos | $-\text{COOH}$ | *àcid ...-oic* |
| Ésteres | $-\text{COO}-\text{R}$ | *-oat de -il* |
| Aminas | $-\text{NH}_2$, $-\text{NH}-$, $-\text{N}<$ | *-amina* |
| Amidas | $-\text{CONH}_2$ | *-amida* |

#### C. Nomenclatura IUPAC aceptada (páginas 2–3)

- **Recomendada: IUPAC 2021.** Al elegir la cadena principal, tiene preferencia la que contiene el **mayor número de átomos** sobre la que tiene más enlaces $\text{C}-\text{C}$ múltiples (p. ej., *4-etenilheptà* frente a *3-propilhex-1-è*; *3-metilenpent-1-è* frente a *2-etilbuta-1,3-diè*).
- **También aceptadas oficialmente:**
  - **IUPAC 1993:** localizadores inmediatamente delante de la terminación del grupo o de la insaturación (*but-1-è*, *buta-1,3-diè*, *but-3-en-1-ol*, *hex-4-enal*, *hexan-2-ona*, *àcid hex-4-enoic*).
  - **IUPAC 1979:** localizadores delante del nombre raíz (*1-butè*, *1,3-butadiè*, *3-buten-1-ol*, *4-hexenal*, *2-hexanona*, *àcid 4-hexenoic*).

---

### 7.3. Matiz obligatorio: modo de evaluación (formular frente a identificar)

> **Regla crítica del proyecto:** el alcance de **formulación y nomenclatura** (`SRC-QUI-03`) y el de **identificación y análisis estructural** (`SRC-QUI-01`, con ejemplos de `SRC-QUI-05`) son reglas distintas, con modos de evaluación distintos. Una no restringe a la otra.

| Modo de evaluación | Qué se exige | Reglas |
| :--- | :--- | :--- |
| `formulate_name` | Formular o nombrar solo lo que cubre `SRC-QUI-03`: un solo grupo funcional por compuesto y, en aromáticos, solo benceno. Aniones, cationes y familias inorgánicas de la lista cerrada. | `QUI-F-*` (§7) |
| `identify_from_given` | Reconocer grupos funcionales, isomería y estereoquímica en estructuras **proporcionadas en el enunciado**, incluidas moléculas multifuncionales. | `QUI-B4-GF-IDENT`, `QUI-B4-ISOM-*` |
| `recognize_reaction_type` | Reconocer el tipo de una reacción dada. | `QUI-B4-REACT-TIPO` |
| `predict_products` | No se exige. | `QUI-B4-REACT-PRODUCTOS-EXCL` |

La limitación a un solo grupo funcional **no impide** estudiar, interpretar ni reconocer moléculas multifuncionales cuando su estructura se proporciona:

- `SRC-QUI-05` (`illustrates`) incluye moléculas multifuncionales como la **aspirina** (ácido carboxílico, éster y aromático), el **paracetamol** (amida, alcohol y aromático), el **eugenol** e **isoeugenol** (éter, alcohol, aromático y alqueno), el **ácido salicílico** y monómeros como los del **Plexiglass** (alqueno y éster) o el **Nylon 6** (amina y ácido carboxílico), preguntando por la identificación de sus grupos funcionales, su isomería y su reactividad.
- Los exámenes de 2026 (`calibrates`) muestran la misma práctica con **sacarosa, glucosa y fructosa** (`SRC-QUI-06`, Ej. 3.2) y **ácido 3-hidroxibutanoico** (`SRC-QUI-07`, Ej. 4.4).

---
## §8. Biología — Siete bloques oficiales, procedimientos transversales y calibración con exámenes 2026

> **Estatuto de las fuentes de Biología:** la ficha vigente (`SRC-BIO-07`, actualizada el 2026-11-16) define los **siete bloques** y los **procedimientos transversales**. Las orientaciones de 2025 (`SRC-BIO-01`), que enlaza la ficha, aportan el **detalle temático** como referencia no exhaustiva (`REFERENCE_2025`): no son una ratificación específica de PAU 2027. Los exámenes de 2026 solo calibran.

### 8.1. Estructura oficial de bloques

| `rule_id` | Bloque oficial (catalán) | Estado | Evidencia |
| :--- | :--- | :--- | :--- |
| `BIO-B1` | 1. Les biomolècules i el metabolisme | `CONFIRMED_2027` (V) | `defines_scope` `SRC-BIO-07` (lista de bloques; loc. PENDIENTE) |
| `BIO-B2` | 2. Genètica i cicle cel·lular | `CONFIRMED_2027` (V) | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE) |
| `BIO-B3` | 3. Els microorganismes i les formes acel·lulars | `CONFIRMED_2027` (V) | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE) |
| `BIO-B4` | 4. Immunologia | `CONFIRMED_2027` (V) | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE) |
| `BIO-B5` | 5. Biotecnologia | `CONFIRMED_2027` (V) | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE) |
| `BIO-B6` | 6. Evolució | `CONFIRMED_2027` (V) | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE) |
| `BIO-B7` | 7. Disseny experimental | `CONFIRMED_2027` (V) | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE). Su contenido se modela con `BIO-X-DISENO` y `BIO-X-RESULTADOS` (§8.2), sin duplicar reglas. |

**Correspondencia con la versión 1:** los bloques de la versión 1 eran una agrupación de trabajo de seis bloques. «Genética, expresión génica y ciclo celular» corresponde al bloque 2; «Evolución y diseño experimental» se divide en los bloques 6 y 7.

### 8.2. Procedimientos y competencias transversales (`cross_cutting`)

Cada procedimiento es una regla completa, con trazabilidad individual, y los ejercicios la referencian por `rule_id`. Todos están **confirmados como procedimientos**, pero la ficha no delimita su nivel de dificultad: llevan `depth_unspecified` y tope `basic` (§1.3).

| `rule_id` | Procedimiento (modo de evaluación) | Estado · condición | Evidencia |
| :--- | :--- | :--- | :--- |
| `BIO-X-PEDIGRI` | Interpretación y elaboración de pedigrís (`interpret_pedigree`, `build_pedigree`). | `CONFIRMED_2027` (V) · `depth_unspecified` · tope `basic` | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE) · `calibrates` `SRC-BIO-06` Ej. 3.5 (pedigrí guiado de dos generaciones) |
| `BIO-X-CLAVES` | Uso de claves dicotómicas para identificar especies (`use_dichotomous_key`). | `CONFIRMED_2027` (V) · `depth_unspecified` · tope `basic` | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE). Los exámenes de 2026 no incluyen claves dicotómicas. |
| `BIO-X-GRAFICOS` | Interpretación y elaboración de gráficos, tablas y esquemas (`interpret_graph_table_scheme`, `build_graph_table_scheme`). | `CONFIRMED_2027` (V) · `depth_unspecified` · tope `basic` | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE) · `calibrates` `SRC-BIO-05` Ej. 2.3 y 4.3 |
| `BIO-X-RESULTADOS` | Interpretación de resultados experimentales (`interpret_experimental_results`). | `CONFIRMED_2027` (V) · `depth_unspecified` · tope `basic` | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE) · `calibrates` `SRC-BIO-06` Ej. 1.4 y 2.1 |
| `BIO-X-DISENO` | Diseño de experimentos (`design_experiment`). | `CONFIRMED_2027` (V) · `depth_unspecified` · tope `basic` | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE). Sin ítem específico identificado en el análisis de 2026. |
| `BIO-X-TEXTOS` | Competencia comunicativa: comentar, interpretar y redactar textos científicos, y detectar errores en textos y esquemas (`comment_scientific_text`, `detect_errors`). | `CONFIRMED_2027` (V) · `depth_unspecified` · tope `basic` | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE). Los exámenes de 2026 usan enunciados contextualizados con textos. |
| `BIO-X-CALCULOS` | Pequeños cálculos numéricos (`compute_small_numeric`). | `CONFIRMED_2027` (V) · `depth_unspecified` · tope `basic` | `defines_scope` `SRC-BIO-07` (loc. PENDIENTE) · `calibrates` `SRC-BIO-05` Ej. 4.3, `SRC-BIO-06` Ej. 2.1 y 2.3 |

> Los modos de evaluación de Biología se unificarán con los de Química en `TECHNICAL_PLAN.md`. La detección de errores y la redacción abierta se autoevalúan con rúbrica: no hay corrección automática de texto libre.

### 8.3. Detalle temático de referencia (`REFERENCE_2025`)

Detalle heredado de la versión 1. Cada regla se apoya en `reference_scope` `SRC-BIO-01` (H; loc. PENDIENTE) y es una referencia **no exhaustiva**.

| `rule_id` | Detalle de referencia | Estado |
| :--- | :--- | :--- |
| `BIO-B1-DETALLE` | Agua y sales; glúcidos; lípidos; proteínas (estructura primaria a cuaternaria, enlace peptídico, cargas de los radicales, enzimas y cofactores); ácidos nucleicos (nucleótidos, ribosa y desoxirribosa, puentes de hidrógeno, uracilo y timina). Anabolismo y catabolismo; glucólisis; fermentaciones; respiración celular (Krebs, cadena de transporte electrónico, fosforilación oxidativa y ATP sintasa); fotosíntesis y quimiosíntesis (ciclo de Calvin). El esquema general del metabolismo de la UB (`SRC-BIO-03`, `located_documentarily`) no está inspeccionado: no se fija un listado cerrado de intermediarios. | `REFERENCE_2025` (H) |
| `BIO-B2-DETALLE` | Ciclo celular; mitosis y meiosis; regulación del ciclo y cáncer (genes supresores como *TP53*, apoptosis); genética mendeliana y no mendeliana (dominancia incompleta, codominancia, alelismo múltiple, interacción génica, letalidad); replicación, transcripción, traducción y código genético; mutaciones puntuales, germinales y somáticas; regulación de la expresión génica (operones procariotas, expresión diferencial en tejidos eucariotas). Los árboles genealógicos se tratan en `BIO-X-PEDIGRI`. | `REFERENCE_2025` (H) |
| `BIO-B3-DETALLE` | Célula procariota frente a eucariota; pared bacteriana Gram positiva y Gram negativa y tinción de Gram; virus; transferencia genética vertical y horizontal (conjugación, transformación, transducción). | `REFERENCE_2025` (H) |
| `BIO-B4-DETALLE` | Inmunidad innata (inflamación, vasodilatación y permeabilidad vascular) y adaptativa (antígenos, anticuerpos, linfocitos T $\text{CD4}^+$ y $\text{CD8}^+$, memoria); clasificación de la inmunidad (activa y pasiva, natural y artificial); vacunas. | `REFERENCE_2025` (H) |
| `BIO-B5-DETALLE` | PCR (cebadores); DNA recombinante; edición génica CRISPR-Cas9; fermentaciones industriales. | `REFERENCE_2025` (H) |
| `BIO-B6-DETALLE` | Selección natural (las explicaciones lamarckianas no son válidas); concepto biológico de especie; convergencia evolutiva; órganos homólogos frente a análogos; interpretación de árboles filogenéticos y homología molecular. | `REFERENCE_2025` (H) |

#### Temas vistos solo en calibración (pendientes de localizar en `SRC-BIO-01`)

Estos temas aparecieron en los exámenes de 2026 y la versión 1 los incluía en el detalle de referencia. Mientras no se localicen en las orientaciones, no se tratan como `REFERENCE_2025`.

| `rule_id` | Tema | Estado | Evidencia |
| :--- | :--- | :--- | :--- |
| `BIO-B3-VIROIDES-RNA` | Viroides y entidades de RNA (RNA circular, obeliscos). | `PENDING_VERIFICATION` | `calibrates` `SRC-BIO-06` (ver §8.4) |
| `BIO-B4-MASTOCITOS-HISTAMINA` | Mastocitos e histamina en la inmunidad innata. | `PENDING_VERIFICATION` | `calibrates` `SRC-BIO-06` |
| `BIO-B4-VACUNAS-MRNA` | Vacunas de mRNA. | `PENDING_VERIFICATION` | `calibrates` `SRC-BIO-05` |
| `BIO-B5-RTQPCR` | RT-qPCR (retrotranscripción y transcriptasa inversa). | `PENDING_VERIFICATION` | `calibrates` `SRC-BIO-06` |
| `BIO-B5-PHA` | Bioplásticos microbianos (PHA). | `PENDING_VERIFICATION` | `calibrates` `SRC-BIO-05` |

### 8.4. Análisis específico de los exámenes PAU 2026 (`calibrates`: `SRC-BIO-05`, `SRC-BIO-06`)

Este análisis calibra tipología, exigencia, integración de bloques y criterios reales de corrección. **No confirma por sí solo el temario PAU 2027** y no sustituye a `SRC-BIO-07`.

- **Genética:**
  - *Ordinaria (`SRC-BIO-05`, Ej. 1.1–1.2):* cruce conceptual con dos genes en *Canis lupus* (`MC1R` con herencia intermedia $A^FA^F, A^FA^C, A^CA^C$ y `CBD103` con dominancia completa $B > b$). La ausencia de pigmento ($A^CA^C$) da fenotipo blanco con independencia del segundo gen, y se exige listar los tres genotipos posibles ($A^CA^CBB$, $A^CA^CBb$, $A^CA^Cbb$).
  - *Extraordinaria (`SRC-BIO-06`, Ej. 3.1 y 3.5):* exclusión de paternidad por error analítico en el sistema ABO ($I^A = I^B > i$) y construcción de un **pedigrí sencillo de dos generaciones** para acondroplasia (autosómica dominante con letalidad embrionaria en $AA$: todos los afectados son $Aa$ y el no afectado, $aa$).
  - **Pedigrís y claves dicotómicas:** los procedimientos están confirmados por `SRC-BIO-07` (`BIO-X-PEDIGRI`, `BIO-X-CLAVES`). Los exámenes de 2026 solo contienen un pedigrí guiado de dos generaciones, con herencia y letalidad explícitas en el enunciado, y ninguna clave dicotómica. **El nivel de dificultad sigue sin estar delimitado por una fuente oficial**, de modo que no se inventa un techo y se aplica el tope `basic` (§1.3).
- **Selección natural y evolución:**
  - *Ordinaria (`SRC-BIO-05`, Ej. 1.3–1.4 y 4.5):* explicación adaptativa del pelaje blanco en el Ártico por selección natural (ventaja de camuflaje, mayor supervivencia y reproducción, aumento de las frecuencias alélicas). **La rúbrica asigna $0$ puntos a cualquier respuesta lamarckiana.** También el concepto biológico de especie (descendencia fértil) y la convergencia evolutiva con órganos análogos (ojos de cefalópodos y vertebrados).
  - *Extraordinaria (`SRC-BIO-06`, Ej. 1.1–1.3):* selección e interpretación de árboles filogenéticos, diferenciación entre órganos homólogos (pulgar humano y de chimpancé) y análogos (pulgar humano y falso pulgar del panda) e inferencia de parentesco comparando secuencias de DNA.
- **CRISPR (`SRC-BIO-05`, Ej. 1.5):** ordenación cronológica de las cinco etapas de la edición génica CRISPR-Cas9 (identificar el gen y obtener su secuencia; diseñar el RNA guía complementario; reconocimiento del DNA diana por Cas9-gRNA; modificación del gen; comprobación de la edición y de la expresión funcional por secuenciación).
- **Expresión génica:**
  - *Ordinaria (`SRC-BIO-05`, Ej. 3.5):* operón bacteriano (*phaCAB*): un único mRNA policistrónico que da tres enzimas; ventaja funcional (coordinación, rapidez de respuesta, ahorro energético); efecto de una mutación inactivante en el último enzima (*phaC*).
  - *Extraordinaria (`SRC-BIO-06`, Ej. 1.5, 3.2–3.3 y 4.2):* fundamento de la RT-qPCR y expresión génica diferencial según tejido; transcripción ($5'\to 3'$) y traducción con tabla del código genético (*FGFR3*); efecto de mutaciones puntuales ($\text{Gly}\to\text{Arg}$) y herencia en células somáticas y germinales; inferencia de autonomía de obeliscos de RNA al no haber secuencia complementaria en el DNA bacteriano.
- **Metabolismo:**
  - *Ordinaria (`SRC-BIO-05`, Ej. 3.3–3.4 y 4.1–4.2):* quimioautotrofia en *Cupriavidus necator* (oxidación de $\text{H}_2$, ATP sin luz, ciclo de Calvin en el citosol con RuBisCO); glucólisis (balance de $2\text{ ATP}$ por glucosa), descarboxilación oxidativa del piruvato y ciclo de Krebs en citosol procariota; contraste entre fermentación láctica y respiración celular en músculo de pulpo con localización celular y subcelular precisa (citosol, matriz mitocondrial, crestas y membrana interna mitocondrial).
  - *Extraordinaria (`SRC-BIO-06`, Ej. 2.2–2.5):* fermentación alcohólica (glucólisis, $\text{CO}_2$, regeneración de $\text{NAD}^+$ desde $\text{NADH}+\text{H}^+$, citosol); consumo de glucosa anaeróbico frente a aeróbico ($17{,}4/1{,}09 \approx 16$ veces mayor), con **exigencia de la rúbrica de citar $30\text{–}38\text{ ATP}$ frente a $2\text{ ATP}$ por glucosa**; demostración de que la «fermentación acética» es en realidad respiración aeróbica de membrana; comparación de la fosforilación oxidativa en *Acetobacter* (membrana plasmática) y en células humanas (membrana interna mitocondrial), con el papel de la ATP sintasa.
- **Interpretación de datos:**
  - *Ordinaria (`SRC-BIO-05`, Ej. 2.3 y 4.3):* gráfica del índice mitótico (%) frente al tiempo tras radiación gamma ($0\text{–}96\text{ h}$) para identificar la línea celular con *TP53* funcional; tamaño real en $\mu\text{m}$ sobre una micrografía con barra de escala.
  - *Extraordinaria (`SRC-BIO-06`, Ej. 1.4, 2.1 y 2.3):* fallo de PCR en especies alejadas sobre un árbol filogenético (divergencia de secuencia e hibridación de cebadores); diámetro y longitud reales ($\mu\text{m}$) de levadura y bacteria en micrografías; cálculo e interpretación de tasas de consumo de glucosa.
- **Criterios de corrección observados en 2026:** $0$ puntos por explicaciones lamarckianas; cifras explícitas de $30\text{–}38\text{ ATP}$ frente a $2\text{ ATP}$; localización subcelular precisa (membrana interna mitocondrial o crestas, no «mitocondria» genérica; fermentación láctica, no «fermentación» genérica); procedimiento y unidades en las micrografías. Su aplicación en 2027 no está confirmada (`EXA-BIO-SCORE-NUM`).

---

## §9. Resumen de pendientes

Los pendientes siguen visibles: este paquete es documentalmente completo, pero no todo su contenido está confirmado.

| Pendiente | Qué falta exactamente | Reglas afectadas |
| :--- | :--- | :--- |
| Localizadores de `SRC-QUI-01` | Asignar página y apartado a cada regla `CONFIRMED_2027` o `EXCLUDED_2027` (las marcadas (H) no tienen ninguno) | `QUI-B1-*` a `QUI-B4-*` |
| Cálculo de solubilidad desde $K_{ps}$ | Confirmar qué operaciones concretas se pueden exigir | `QUI-B3-SOL-CALC` |
| Tabla de datos y constantes de Química | Confirmar el formato que se utilizará en 2027 | `EXA-QUI-DATA` |
| Penalización de $-0{,}10$ por unidades | Confirmar para 2027 | `EXA-QUI-SCORE-UNITS`, `EXA-QUI-SCORE-NODOBLE` |
| $\text{SO}_2$ en predicciones de geometría | Comprobar cómo figura en `SRC-QUI-01` | `QUI-B1-RPECV-GEO` |
| Detalle cuántico e hibridación | Comprobar si se exige | `QUI-B1-DETALLE-CUANTICO` |
| Nilón-6 y PHA | Confirmar si se usan como ejemplos y con qué modelo de monómero | `QUI-B4-POLIM-NL6-PHA` |
| Esquema metabólico JPG | Inspeccionar manualmente el recurso | `BIO-B1-DETALLE` (`SRC-BIO-03`) |
| Orientaciones de Biología 2025 | Localizar cada regla de detalle en `SRC-BIO-01` y completar sus datos (URL, título, páginas) | `BIO-B*-DETALLE`, temas de §8.3 |
| Penalizaciones numéricas de Biología | Confirmar si existen reglas más allá de los criterios generales | `EXA-BIO-SCORE-NUM` |
| Optatividad de Biología | Transcribir sin interpretar la redacción literal de la ficha | `EXA-BIO-STRUCT` |
| Calendario | Verificar fechas y horarios de la convocatoria | `EXA-GEN-CAL` |
| Licencia de textos y figuras | Determinar qué se puede reproducir y bajo qué condiciones | Transversal |

---

## §10. Cambios respecto a la versión 1

| Apartado | Cambio |
| :--- | :--- |
| Estructura general | Estado por regla (nodo × modo de evaluación) en lugar de por bloque; estructura, penalizaciones y datos del examen pasan a `ExamRule` (§2). |
| §3 RPECV | Se sustituye la lista «AB, AB₃, AB₄, AB₃E» por $\text{AB}_2$, $\text{AB}_3$, $\text{AB}_4$ y las derivadas $\text{AB}_2\text{E}_1$, $\text{AB}_3\text{E}_1$ y $\text{AB}_2\text{E}_2$; se añade la predicción desde Lewis con uno o varios átomos centrales; se excluyen $\text{AB}_5$, $\text{AB}_6$ y las formas resonantes. «AB» deja de figurar. |
| §3 Fotón | Se confirma la relación energía–frecuencia–longitud de onda (§1.1.2). |
| §4 Cinética | Se confirman la teoría de colisiones y las leyes de velocidad (órdenes 0, 1 y 2 desde datos experimentales); se excluyen Arrhenius y el modelo de estado de transición. |
| §5 Solubilidad | Se retira la «precipitación competitiva»; se excluye la predicción por $Q_{ps}/K_{ps}$ al mezclar disoluciones; se mantiene la solubilidad por Le Châtelier (ion común, efecto salino, disolución de precipitados); el cálculo de $s$ pasa a pendiente. |
| §6 Orgánica | Reactividad: solo se reconoce el tipo de reacción; se excluye predecir productos. Espectrometría de masas e IR confirmadas; UV y RMN excluidos. Polímeros: se separan los tipos genéricos de los ejemplos concretos. |
| §7 Formulación | Mismo alcance de `SRC-QUI-03`, ahora como reglas por modo de evaluación; la etiqueta compuesta de la versión 1 desaparece. |
| §8 Biología | Siete bloques oficiales; procedimientos transversales como reglas propias; los temas vistos solo en exámenes 2026 dejan de figurar como `REFERENCE_2025`; la afirmación de que pedigrís y claves no estaban confirmados queda corregida. |
| §2.2 Biología | La estructura del examen pasa de pendiente a confirmada; la observación «sin optatividad» de 2026 queda como calibración y prevalece la ficha. |
| §9 | Lista de pendientes reducida y delimitada. |
| §3 / §6 | Restricción de SO₂ definida por característica de la tarea, no como bloqueo absoluto de toda aparición. |
| §6 | Los polímeros concretos se representan como política editorial, no como regla curricular sin estado. |
| §1 | La procedencia histórica de las reglas se separa de `EvidenceLink`; las fechas de acceso y comprobación tampoco se confunden. |

**Ajustes acordados el 2026-11-28 (sin cambio de versión):** se mantiene `CONFIRMED_2027` como clasificación curricular independiente de la validación de metadatos; se explicita `assessment_modes[]`; se precisan `scope_condition = partial` para la relación del número de onda y `task_dependent` para la restricción de SO₂; y las tres posibles exclusiones formuladas en positivo permanecen `PENDING_VERIFICATION` hasta disponer de cita literal y localizador. La generación de ejercicios pendientes queda bloqueada por defecto y las exclusiones solo se conservan para referencia interna de calibración.
