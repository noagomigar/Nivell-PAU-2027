# Guía de Inicio y Prompts Operativos — Nivell PAU 2027

**Versión 3 · última actualización: 2026-11-28**

Manual práctico para operar sobre el paquete documental de **Nivell PAU 2027**, cerrar los pendientes reales y preparar las fases de producción sin perder trazabilidad.

> **Nota de gobernanza:** esta guía recoge procedimientos operativos internos. No asigna estados curriculares a decisiones de proyecto ni a especificaciones técnicas. En caso de conflicto, prevalece el documento especializado según `README.md` §1: producto (`PRODUCT_SPEC.md`), temario (`TEMARI_OFICIAL.md`), fuentes (`REGISTRO_DE_FUENTES_Y_AUDITORIA.md`) o técnica (`TECHNICAL_PLAN.md`). La guía no prevalece sobre ellos.

---

## 1. Orden recomendado de lectura

1. `README.md`: mapa del paquete, identificadores y checklist.
2. `PRODUCT_SPEC.md`: qué se construye, con requisitos aprobados, propuestas y decisiones abiertas.
3. `REGISTRO_DE_FUENTES_Y_AUDITORIA.md`: inventario de fuentes, modelo de evidencia y cambios.
4. `TEMARI_OFICIAL.md`: reglas de alcance y reglas de examen.
5. `TECHNICAL_PLAN.md`: modelo de datos y reglas de validación.
6. `PROJECT_BRIEF.md`: principios editoriales y gestión de riesgos.
7. `TRACEABILITY_MATRIX.md`: comprobación de relaciones y consistencia del paquete.

## 2. Reglas de oro para cualquier sesión o prompt futuro

1. **Mantener separadas las preguntas del modelo de evidencia.** Tipo de fuente, estado de evidencia, función de evidencia y estado curricular son campos distintos. `CONFIRMED_2027` es una clasificación curricular, no una certificación de metadatos ni una autorización de publicación: V-S1/V-C3 bloquean la publicación si faltan campos o localizadores, sin cambiar el estado de la regla. Los cuatro estados curriculares (`CONFIRMED_2027`, `REFERENCE_2025`, `EXCLUDED_2027`, `PENDING_VERIFICATION`) viven en las reglas. `SUPPORT_ONLY` es una insignia derivada de `support_only = true` (fuente) o `item_role = calibration` (ejercicio); `REQUIRES_NUANCE` deriva de `scope_condition`.
2. **No poner estados curriculares en decisiones internas, requisitos de producto ni especificaciones técnicas.** `workflow_status` tampoco comparte esos valores.
3. **Nunca convertir un documento de 2026 en referencia ni definición de alcance.** Los exámenes de 2026 (`SRC-QUI-06`, `SRC-QUI-07`, `SRC-BIO-05`, `SRC-BIO-06`) son fuentes `support_only`; sus ítems se marcan `calibration`, se conservan únicamente en el repositorio interno de QA y no modifican el alcance confirmado, no se muestran a la estudiante ni se utilizan en el generador o las sesiones.
4. **Respetar el matiz de Química orgánica por modo de evaluación:**
   - `formulate_name`: ceñirse a `SRC-QUI-03` (alifáticos, solo benceno en aromáticos, un solo grupo funcional de la tabla oficial con posibles enlaces C–C múltiples; IUPAC 2021 recomendada, 1979 y 1993 aceptadas).
   - `identify_from_given`: incluir moléculas multifuncionales reales cuando la estructura esté proporcionada, usando `SRC-QUI-05` solo como ilustración.
   - `recognize_reaction_type`: solo reconocer el tipo de una reacción dada. Nunca pedir productos ni deducir una reacción para unos reactivos.
5. **Acotar el uso de `SRC-QUI-05`:** solo ilustra. No amplía el temario, no funciona como lista exhaustiva ni contradice exclusiones de `SRC-QUI-01`. Los modelos de respuesta se redactan completos.
6. **La ausencia no es exclusión.** Solo es `EXCLUDED_2027` lo que una fuente excluye expresamente mediante texto literal y localizador verificable. Una frase positiva («solo se pide…») no basta sin comprobar su contexto; mientras falte esa evidencia, la regla permanece `PENDING_VERIFICATION`.
7. **No inventar niveles oficiales en Biología.** Pedigrís, claves y demás procedimientos transversales están confirmados; el nivel no está acotado. El tope `basic` es una política conservadora interna mientras no haya evidencia para elevarlo, no un techo oficial.
8. **Las propuestas no son requisitos.** En `PRODUCT_SPEC.md` solo obliga lo marcado como aprobado. Las propuestas técnicas tampoco se convierten en decisiones aprobadas por repetición en `TECHNICAL_PLAN.md`.
9. **Contenido en catalán y sin IA en producción.** La terminología oficial es la catalana; el contenido se redacta y valida antes de publicarse; las respuestas abiertas se autoevalúan con rúbrica.
10. **No cambiar estados en silencio.** Todo cambio de fuente, regla o estado se anota en `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` §4 y se refleja en la matriz.
11. **Nunca usar estados compuestos.** Cada campo contiene un solo valor de su enumerado.
12. **No inventar metadatos.** `accessed_on` es la fecha real de acceso a la fuente; `last_checked_on` es la fecha de comprobación de la relación regla-fuente. Si se desconoce, se deja `PENDIENTE`.
13. **Distinguir referencias históricas del estudio actual.** Los elementos `calibration` y las referencias a reglas `EXCLUDED_2027` solo se conservan en el repositorio interno de QA; no se muestran a la estudiante, no se exponen mediante APIs de contenido, no se usan para generar ejercicios ni entran en sesiones.
14. **No bloquear ejemplos más de lo necesario.** Las restricciones como la de SO₂ deben aplicarse a las operaciones/representaciones incompatibles (dibujar o justificar resonancia), no a toda mención de la molécula.

## 3. Plantillas de prompts

### 3.1. Qué prompt cierra cada pendiente

| Pendiente | Prompt |
|---|---|
| Detalle de Biología en `SRC-BIO-01`, datos de la fuente, esquema JPG, optatividad y reglas de examen de Biología | A |
| Localizadores de `SRC-QUI-01` y pendientes de Química | B |
| Producción de unidades de Química, solo cuando se autorice | C |
| Producción de unidades de Biología, solo cuando se autorice | D |
| Comprobación cruzada de los ocho documentos, sin modificarlos | E |
| Traspaso a una herramienta de planificación de solo lectura | F |

### Prompt A — Biología: detalle de referencia, esquema metabólico y reglas de examen

```text
Actúa como auditor curricular del proyecto Nivell PAU 2027.
Trabaja únicamente sobre los documentos vigentes del paquete y las fuentes que adjunto; no rehagas la auditoría completa.
Te adjunto las orientaciones de Biología de 2025 enlazadas desde la ficha oficial (SRC-BIO-01), el texto/captura verificable de la ficha (SRC-BIO-07) y, si está disponible, el JPG del esquema general del metabolismo (SRC-BIO-03).

Tareas:
1. Completa SRC-BIO-01 en REGISTRO_DE_FUENTES_Y_AUDITORIA.md: título exacto, organismo/atribución, URL directa, page_count y accessed_on (la fecha real de acceso). No deduzcas la URL ni el número de páginas si no puedes verlos.
2. Localiza en SRC-BIO-01 cada regla BIO-B*-DETALLE y los cinco temas pendientes de TEMARI_OFICIAL.md §8.3 (viroides y entidades de RNA, mastocitos e histamina, vacunas de mRNA, RT-qPCR y PHA). Asigna localizadores tipados. Si un tema no aparece, mantenlo PENDING_VERIFICATION; no lo elimines ni lo conviertas en exclusión.
3. Para cada relación fuente-regla, registra EvidenceLink.source_locator y last_checked_on por separado. No copies accessed_on como last_checked_on salvo que la comprobación de esa regla se haya hecho ese mismo día.
4. Transcribe literalmente la optatividad y los criterios generales de la ficha (EXA-BIO-STRUCT y EXA-BIO-CRITERIA), con encabezado/localizador web. No interpretes «hasta un punto»: conserva el texto exacto y añade una explicación separada solo si está respaldada.
5. Comprueba si la ficha o los PDF especifican penalizaciones numéricas (EXA-BIO-SCORE-NUM). Separa estructura, criterios generales y penalizaciones; no deduzcas una penalización de una rúbrica de examen 2026.
6. Si puedes inspeccionar el JPG, registra qué muestra y qué límites de metabolismo respalda. Si no puedes, conserva SRC-BIO-03 como located_documentarily.
7. Mantén los exámenes de 2026 como support_only/calibration. No modifiques el alcance con ellos.
8. No uses un estado curricular en decisiones internas; no uses estados compuestos; no inventes fechas o localizadores.
9. Anota los cambios en REGISTRO §4 y actualiza TEMARI, TRACEABILITY_MATRIX, BRIEF, README y esta guía si las reglas o los pendientes cambian.
10. Devuelve cada archivo modificado completo, resumen de cambios, lista de pendientes residuales y comprobación de consistencia.
```

### Prompt B — Química: localizadores y pendientes de `SRC-QUI-01`

```text
Actúa como auditor curricular del proyecto Nivell PAU 2027.
Te adjunto el PDF oficial «Orientacions per a l'examen de la matèria Química de les PAU-2027» (SRC-QUI-01) y la ficha oficial (SRC-QUI-02).

Tareas:
1. Asigna un localizador (página y apartado) a cada regla CONFIRMED_2027 o EXCLUDED_2027 de TEMARI_OFICIAL.md §3 a §6. Las reglas heredadas (H) que no puedas localizar pasan a PENDING_VERIFICATION, con nota y entrada de changelog. No mantengas estados confirmados solo porque aparezcan en exámenes anteriores.
2. Para las exclusiones formuladas en positivo (por ejemplo, QUI-B4-REACT-PRODUCTOS-EXCL, QUI-F-ORG-AROM-EXCL y QUI-F-ORG-MULTIGF-EXCL), transcribe la redacción literal y cita página/apartado. Si la fuente no excluye expresamente algo, no lo marques EXCLUDED_2027; propón PENDING_VERIFICATION o una condición más precisa.
3. Comprueba y registra: uso de SO2 en RPECV; si se exige hibridación o detalle cuántico; cálculo concreto de solubilidad molar desde Kps; tabla de datos y constantes; penalización por unidades; relación con número de onda; y mención específica de Nilón-6 y PHA.
4. Para SO2, distingue la geometría AB2E1 del requisito de dibujar/justificar formas resonantes. No bloquees toda mención a SO2 si la orientación permite una tarea geométrica con representación proporcionada; describe la operación exacta permitida/prohibida.
5. Para cada vínculo, registra source_locator tipado y last_checked_on por separado de SourceDocument.accessed_on.
6. Comprueba que ninguna interpretación de SRC-QUI-05 ni de exámenes 2026 contradiga exclusiones expresas de SRC-QUI-01.
7. No modifiques el alcance de SRC-QUI-03 salvo contradicción documental explícita.
8. Anota todo cambio en REGISTRO §4. Mantén visibles los pendientes que no puedas resolver.
9. Devuelve únicamente los archivos modificados, completos, con resumen y matriz de reglas/localizadores afectados.
```

### Prompt C — Futuras unidades de Química (solo cuando se autorice la producción)

```text
Actúa como autor didáctico senior de Nivell PAU 2027 para Química.
Antes de redactar, lee PRODUCT_SPEC.md, TEMARI_OFICIAL.md y REGISTRO_DE_FUENTES_Y_AUDITORIA.md.

Reglas:
- Declara al inicio de cada unidad los `rule_id` que cubre, `verification_status`, `scope_condition` y `assessment_modes[]` permitidos para cada regla; cada ejercicio concreto usa un solo `assessment_mode` de esa lista.
- No generes contenido a partir de una regla `EXCLUDED_2027`; esas reglas solo pueden aparecer como referencia interna de QA. Si una regla está `PENDING_VERIFICATION`, no generes ejercicios a partir de ella: el bloqueo es el comportamiento predeterminado y no se sustituye por un aviso. `O-05` sigue abierto para teoría, recursos y tarjetas.
- Respeta generator_difficulty_cap y las restricciones por características de tarea/representación (por ejemplo, no pedir dibujar ni justificar resonancia del SO2).
- Formulación y nomenclatura: aplica íntegramente TEMARI §7 y SRC-QUI-03.
- Identificación de grupos funcionales e isomería: usa estructuras proporcionadas y distingue este modo de formular/nombrar.
- Reactividad: solo reconocer el tipo de reacción dada; nunca pedir productos ni deducir la reacción a partir de reactivos.
- Redacta en catalán, con terminología oficial catalana, y modelos de respuesta completos.
- Marca como calibración cualquier criterio procedente de exámenes 2026; no lo conviertas en penalización confirmada.
- No uses SRC-QUI-05 ni exámenes 2026 para ampliar el alcance.
- Incluye los localizadores y la licencia/estado de licencia de cada activo. No reproduzcas figuras o textos si O-10 no lo permite.

Antes de entregar, ejecuta las validaciones V-C* pertinentes y lista cualquier excepción o pendiente.
```

### Prompt D — Futuras unidades de Biología (solo cuando se autorice la producción)

```text
Actúa como autor didáctico senior de Nivell PAU 2027 para Biología.
Comprueba primero PRODUCT_SPEC.md, TEMARI_OFICIAL.md y REGISTRO_DE_FUENTES_Y_AUDITORIA.md.

Reglas:
- Los siete bloques y procedimientos transversales (BIO-B* y BIO-X-*) están respaldados por SRC-BIO-07. El detalle de los bloques se mantiene REFERENCE_2025 desde SRC-BIO-01: advierte que es referencia no exhaustiva, no ratificada específicamente para 2027.
- Si un tema está `PENDING_VERIFICATION` (viroides/entidades RNA, mastocitos/histamina, vacunas mRNA, RT-qPCR o PHA), no generes ejercicios a partir de él, aunque aparezca en un examen de 2026. El tratamiento de teoría, recursos y tarjetas sigue abierto en `O-05`.
- Para procedimientos con depth_unspecified, aplica generator_difficulty_cap (basic por defecto). Este tope es política conservadora del proyecto, no un techo oficial.
- Usa SRC-BIO-05 y SRC-BIO-06 solo como calibración de contexto, integración y rúbricas. Los criterios de 2026 se etiquetan como calibración y no como penalizaciones confirmadas.
- Redacta en catalán. Las respuestas abiertas se autoevalúan con rúbrica; no hay corrección automática de texto libre.
- Incluye localizadores y estado de licencia de figuras. No reproduzcas material sin resolver O-10.

Antes de entregar, ejecuta las validaciones V-C* pertinentes y lista cualquier excepción o pendiente.
```

### Prompt E — Comprobación cruzada de los ocho documentos

```text
Actúa como revisor técnico independiente del proyecto Nivell PAU 2027.
Te adjunto los ocho documentos del paquete. No los modifiques.

Devuelve una tabla de hallazgos con tipo (contradicción, omisión, error de validación o aviso), documento/apartado, evidencia encontrada, impacto y corrección concreta.

Comprueba:
1. Que todos usan el mismo modelo: SourceDocument, EvidenceLink, ScopeRule, ExamRule, EditorialConstraint, ExerciseItem y workflow_status. No hay estados compuestos ni SUPPORT_ONLY como verification_status.
2. Que EvidenceLink no contiene origin; rule_provenance vive en ScopeRule; accessed_on y last_checked_on son fechas distintas.
3. Que todos los SRC-*, rule_id, REQ, O-*, TEC-* y V-C* referenciados existen y no hay IDs reutilizados.
4. Que los estados de reglas coinciden entre TEMARI_OFICIAL.md, TRACEABILITY_MATRIX.md y los resúmenes de PROJECT_BRIEF.md/README.md.
5. Que `V-C7` y `V-C22` aíslan `training`, `calibration` y `archived`; `calibration` y referencias `EXCLUDED_2027` solo pueden conservarse en QA interno, nunca en interfaz/API, generador o sesiones.
6. Que V-C13 permite calibrates_exam_rule para fuentes support_only en reglas de examen.
7. Que `O-05` sigue abierto para teoría, recursos y tarjetas; la generación de ejercicios `PENDING_VERIFICATION` está bloqueada por defecto por `TST-03`/`V-C10`/`V-C23`.
8. Que el plan técnico no afirma que no haya llamadas externas de ningún tipo: debe distinguir IA en producción de descargas/sincronización futura.
9. Que SO2 no esté bloqueado de forma absoluta si el problema real es dibujar/justificar resonancia.
10. Que QUI-B4-POLIM-EJEMPLOS esté modelada como política editorial y no como ScopeRule sin estado.
11. Que cada requisito aprobado de PRODUCT_SPEC.md figura en la matriz y tiene relación técnica o una justificación de por qué no requiere decisión de implementación.
12. Que cada regla que condiciona al generador figura en validaciones o restricciones de TECHNICAL_PLAN.md.
13. Que las listas de pendientes coinciden entre README, BRIEF, REGISTRO, TEMARI y GUIA; las decisiones abiertas de producto coinciden con PRODUCT_SPEC §18.
14. Que las versiones/fechas del README coinciden con cabeceras y los conteos de la matriz con los IDs reales.
15. Que pedigrís y claves están confirmados como procedimientos, que su nivel no está delimitado y que el tope basic se presenta como política interna.
16. Que la reactividad orgánica aparece siempre limitada a reconocer el tipo de una reacción dada.
17. Que `verified_literal` significa inspección directa con evidencia localizable, sin requisito de segunda persona; los metadatos incompletos bloquean publicación, pero no alteran la clasificación curricular. No inventes `accessed_on` ni `last_checked_on`.
18. Que `assessment_modes[]` admite varios modos sin duplicar la regla y cada ítem usa exactamente uno de ellos.
19. Que `scope_condition` está tipado donde corresponde (`partial`, `task_dependent`, `depth_unspecified`) y `REQUIRES_NUANCE` es una insignia derivada.
20. Que V-C20–V-C24 están definidos, pero figuran como pendientes de implementación y prueba; no los presentes como controles ya ejecutados.

No conviertas propuestas en requisitos. Conserva los pendientes. Si una comprobación no puede realizarse, indica exactamente por qué.
```

### Prompt F — Traspaso a una herramienta de planificación de solo lectura

```text
Actúa como arquitecto de software senior en modo de planificación de solo lectura.
No escribas código, no instales dependencias y no crees ni modifiques archivos.

Lee: README.md, PRODUCT_SPEC.md, REGISTRO_DE_FUENTES_Y_AUDITORIA.md, TEMARI_OFICIAL.md, TECHNICAL_PLAN.md, PROJECT_BRIEF.md, GUIA_DE_INICIO_Y_PROMPTS.md y TRACEABILITY_MATRIX.md.

Devuelve un plan de implementación por fases, siguiendo PRODUCT_SPEC.md §17, con dependencias, riesgos y criterios de aceptación.
- Respeta requisitos aprobados. Trata las propuestas como propuestas y no las conviertas en requisitos.
- No amplíes alcance ni inventes contenido curricular.
- Mantén visibles pendientes curriculares y decisiones abiertas (PRODUCT_SPEC.md §18).
- No propongas publicar reglas sin metadatos/localizadores suficientes.
- Comprueba que V-C7/V-C22 confinan la calibración fuera de alcance al repositorio interno de QA, sin exposición en interfaz/API, generación o sesiones.
- Lista suposiciones y preguntas que necesiten decisión humana.
- Señala cualquier contradicción entre documentos en lugar de resolverla en silencio.
- No propongas trabajo que dependa de licencias no verificadas.
```

## 4. Checklist operativo actualizado

### Completado e integrado

- [x] Integración de `SRC-QUI-01` y `SRC-QUI-02` con los límites de Química conocidos.
- [x] Integración de `SRC-QUI-03` (formulación) y `SRC-QUI-05` (ejemplos) con funciones diferenciadas.
- [x] Ficha oficial de Biología (`SRC-BIO-07`) como fuente independiente, con siete bloques y procedimientos transversales.
- [x] Cuatro exámenes de 2026 incorporados como referencias internas de QA/calibración (sin exposición a la estudiante ni al generador).
- [x] Requisitos de producto recuperados en `PRODUCT_SPEC.md`, con propuestas y decisiones abiertas diferenciadas.
- [x] Plan técnico derivado de `PRODUCT_SPEC.md` y corregidas las validaciones V-C7/V-C13.
- [x] Definida la matriz de trazabilidad y la comprobación cruzada.

### Siguientes pasos recomendados

- [ ] Ejecutar el **Prompt B** con el PDF de `SRC-QUI-01` para asignar localizadores y cerrar los pendientes de Química.
- [ ] Ejecutar el **Prompt A** con las orientaciones de Biología de 2025 y, si es posible, el JPG del esquema.
- [ ] Completar fechas reales de acceso y metadatos de fuentes; no inferirlas.
- [ ] Verificar el calendario y los horarios de la convocatoria 2027 (`SRC-GEN-01`).
- [ ] Comprobar la licencia de reutilización de textos y figuras de exámenes oficiales.
- [ ] Resolver decisiones abiertas de `PRODUCT_SPEC.md` §18, especialmente `O-02`, `O-05` y `O-07`.
- [ ] Ejecutar el **Prompt E** sobre los ocho documentos finales y corregir los hallazgos.
- [ ] Solo después, iniciar la producción de teoría, ejercicios y desarrollo técnico, manteniendo explícitos los contenidos pendientes.
