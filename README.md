# Nivell PAU 2027 — Paquete Documental de Especificación

**Versión 3 · última actualización: 2026-11-28**

Paquete de especificación de producto, curricular y técnica del proyecto **Nivell PAU 2027**: una herramienta de estudio personal, inicialmente para una única estudiante, para preparar **Química** y **Biología** (con **Matemáticas como apoyo**) de las Proves d'Accés a la Universitat de Cataluña, convocatoria 2027.

> **Alcance de esta fase:** este repositorio contiene exclusivamente documentación: especificación de producto, alcance curricular, trazabilidad de fuentes y arquitectura. No incluye todavía teoría, bancos de ejercicios, tarjetas ni código de aplicación.

---

## 1. Mapa de documentos del paquete

| Documento | Función principal | Tipo |
|---|---|---|
| `README.md` | Punto de entrada, mapa del paquete, reglas de lectura y checklist global. | Gobernanza del proyecto |
| `PRODUCT_SPEC.md` | Qué aplicación se construye: requisitos aprobados, propuestas y decisiones abiertas. | Especificación de producto |
| `PROJECT_BRIEF.md` | Resumen estratégico: propósito, alcance, reglas editoriales y riesgos. | Definición de proyecto |
| `TEMARI_OFICIAL.md` | Alcance curricular como reglas con estado, condición y evidencia (`rule_id`), además de reglas de examen. | Especificación curricular |
| `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` | Inventario maestro de fuentes (`SRC-*`), modelo de evidencia, resolución de conflictos y registro de cambios. | Auditoría y trazabilidad |
| `TECHNICAL_PLAN.md` | Arquitectura, modelo de datos personales y académicos y reglas de validación. Se deriva de `PRODUCT_SPEC.md`. | Especificación técnica |
| `GUIA_DE_INICIO_Y_PROMPTS.md` | Protocolo operativo y prompts para cerrar pendientes y abordar la producción. | Guía operativa |
| `TRACEABILITY_MATRIX.md` | Matriz entre reglas, requisitos, fuentes, localizadores, validaciones y documentos donde aparecen. | Comprobación cruzada |

### Orden de lectura recomendado

1. `README.md`.
2. `PRODUCT_SPEC.md`: qué se quiere construir.
3. `REGISTRO_DE_FUENTES_Y_AUDITORIA.md`: qué evidencia hay y cómo se modela.
4. `TEMARI_OFICIAL.md`: qué contenido es válido y con qué estado.
5. `TECHNICAL_PLAN.md`: cómo se traduce a arquitectura y datos.
6. `PROJECT_BRIEF.md`: visión resumida y reglas editoriales.
7. `GUIA_DE_INICIO_Y_PROMPTS.md` y `TRACEABILITY_MATRIX.md`.

### Jerarquía documental en caso de conflicto

| Materia | Documento que prevalece |
|---|---|
| Qué se construye y qué requisitos están aprobados | `PRODUCT_SPEC.md` |
| Qué contenido es válido y en qué estado | `TEMARI_OFICIAL.md` |
| Qué fuentes existen y cuál es su estado de evidencia | `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` |
| Cómo se implementa | `TECHNICAL_PLAN.md` |

`PROJECT_BRIEF.md`, `README.md`, `GUIA_DE_INICIO_Y_PROMPTS.md` y `TRACEABILITY_MATRIX.md` resumen o relacionan información. Si discrepan, prevalece el documento especializado de la materia correspondiente. La matriz detecta y documenta contradicciones; no puede cambiar por sí misma una decisión del documento rector.

### Identificadores

| Prefijo | Qué identifica | Dónde se define |
|---|---|---|
| `SRC-*` | Fuentes | `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` |
| `QUI-*`, `BIO-*` | Reglas de alcance curricular; algunas políticas editoriales conservan un ID histórico y se marcan expresamente como no curriculares | `TEMARI_OFICIAL.md` |
| `EXA-*` | Reglas de examen | `TEMARI_OFICIAL.md` |
| `PRD-`, `SUB-`, `NAV-`, `CNT-`, `SRS-`, `TST-`, `PLN-`, `PRG-`, `MIC-`, `LNG-`, `DSN-`, `NFR-`, `DAT-`, `CUR-`, `PHS-` | Requisitos de producto | `PRODUCT_SPEC.md` |
| `O-*` | Decisiones abiertas de producto | `PRODUCT_SPEC.md` §18 |
| `TEC-*`, `V-C*` | Decisiones técnicas y reglas de validación | `TECHNICAL_PLAN.md` |
| `EDT-*` o políticas editoriales identificadas | Restricciones editoriales sin estado curricular; `QUI-B4-POLIM-EJEMPLOS` conserva su ID histórico, pero ya no es una `ScopeRule` | `TEMARI_OFICIAL.md` y `TECHNICAL_PLAN.md` |

Los identificadores son estables: no se reutilizan ni se renumeran. Las decisiones o reglas retiradas se documentan como sustituidas, no se reasignan a otro concepto.

## 2. Modelo de verificación

Cada pregunta tiene su propio campo (definición completa en `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` §1):

| Pregunta | Campo |
|---|---|
| ¿Qué tipo de documento es y de qué ciclo? | `source_type`, `exam_cycle` |
| ¿Se ha podido recuperar y leer? | `evidence_state` |
| ¿Es solo apoyo o calibración? | `support_only` |
| ¿Qué papel juega una fuente para una regla? | `evidence_function` en `EvidenceLink` |
| ¿Qué estado curricular tiene el contenido? | `verification_status` de `ScopeRule` o `ExamRule` |
| ¿Qué matices tiene? | `scope_condition`, `assessment_modes[]`, `review_notes` |
| ¿Cuándo se abrió la fuente y cuándo se verificó la relación? | `accessed_on` en la fuente y `last_checked_on` en `EvidenceLink` |

**Los seis códigos de lectura** se conservan, cada uno en su campo:

1. `CONFIRMED_2027`: clasificación curricular asignada a una regla respaldada por una fuente definitoria PAU 2027. No certifica que los metadatos estén completos ni autoriza por sí sola la publicación; la validación de metadatos y localizadores funciona como puerta de publicación.
2. `REFERENCE_2025`: detalle respaldado por documentación de 2025, no ratificada para 2027.
3. `SUPPORT_ONLY`: insignia de una fuente de apoyo (`support_only = true`) o un ejercicio de calibración (`item_role = calibration`). Nunca es `verification_status`.
4. `EXCLUDED_2027`: contenido excluido expresamente en una fuente definitoria de 2027. Solo puede conservarse como referencia interna de calibración; nunca se presenta a la estudiante ni se utiliza para generar ejercicios o sesiones.
5. `PENDING_VERIFICATION`: regla aún no confirmada. Por defecto, no se generan ejercicios a partir de ella; lo visto solo en calibración no se promociona.
6. `REQUIRES_NUANCE`: insignia derivada de una `scope_condition` distinta de `none`.

> `verified_literal` indica que se ha inspeccionado directamente la fuente pertinente para la afirmación y que la evidencia puede localizarse en ella. «Contrastado» no exige una segunda persona: exige comprobación directa frente a la fuente y un localizador verificable. Si faltan `accessed_on`, URL o el localizador de una relación, la fuente no supera V-S1 y la publicación queda bloqueada, sin cambiar por ello la clasificación curricular de la regla. No se inventan fechas para completar el registro.

## 3. Estado actual de cobertura documental

### Integrado

- **Química:** orientaciones de la materia (`SRC-QUI-01`, 16 páginas), ficha oficial (`SRC-QUI-02`), indicaciones de formulación (`SRC-QUI-03`, 3 páginas) y ejemplos (`SRC-QUI-05`, 18 páginas), con las correcciones conocidas trasladadas a `TEMARI_OFICIAL.md`.
- **Biología:** ficha oficial vigente (`SRC-BIO-07`) con siete bloques, procedimientos transversales y estructura del examen.
- **Calibración:** cuatro exámenes de 2026 (`SRC-QUI-06`, `SRC-QUI-07`, `SRC-BIO-05`, `SRC-BIO-06`), sin función de definir alcance. Los ítems derivados se conservan únicamente en el repositorio interno de QA/calibración: no aparecen en la interfaz de estudiante, no se ofrecen mediante API de contenido y no alimentan el generador ni las sesiones.
- **Producto y arquitectura:** requisitos recuperados en `PRODUCT_SPEC.md` y plan técnico derivado en `TECHNICAL_PLAN.md`.

### Pendientes curriculares y de formato

| Pendiente | Qué falta |
|---|---|
| Localizadores de `SRC-QUI-01` | Página y apartado de cada regla heredada y de las exclusiones que todavía no tienen localizador individual. |
| Cálculo de solubilidad desde `Kps` | Qué operaciones concretas se pueden exigir (`QUI-B3-SOL-CALC`). |
| Tabla de datos y constantes de Química | Formato de datos en 2027 (`EXA-QUI-DATA`). |
| Penalización por unidades y no doble penalización en Química | Confirmación para 2027 (`EXA-QUI-SCORE-UNITS`, `EXA-QUI-SCORE-NODOBLE`). |
| SO₂ en predicciones de geometría | Cómo figura en `SRC-QUI-01`; mantener el bloqueo específico de las tareas de resonancia. |
| Detalle cuántico e hibridación | Confirmar si se exigen (`QUI-B1-DETALLE-CUANTICO`). |
| Nilón-6 y PHA | Confirmar si aparecen como ejemplos y con qué modelo de monómero (`QUI-B4-POLIM-NL6-PHA`). |
| Esquema metabólico JPG | Inspección manual (`SRC-BIO-03`). |
| Orientaciones de Biología 2025 | Completar datos y localizar el detalle de cada regla en `SRC-BIO-01`. |
| Penalizaciones numéricas de Biología | Determinar si hay reglas más allá de los criterios generales (`EXA-BIO-SCORE-NUM`). |
| Optatividad de Biología | Transcribir la redacción literal de la ficha (`EXA-BIO-STRUCT`). |
| Calendario PAU 2027 | Fechas y horarios (`EXA-GEN-CAL`, `SRC-GEN-01`). |
| Licencia de textos y figuras | Condiciones de reproducción (`O-10`). |

### Decisiones de producto abiertas

Se mantienen en `PRODUCT_SPEC.md` §18: modo offline completo, alcance de la primera versión útil, backend definitivo, publicación general de pendientes (`O-05` para teoría y recursos), fuentes de Matemáticas, flujo de producción de contenido, tipografías/modo oscuro, estados de progreso, licencia de material y calendario. *(El algoritmo SRS `O-04` quedó cerrado el 2026-11-29.)*

## 4. Checklist maestro de preparación

- [x] Definir el modelo de evidencia con campos separados y conservar los seis códigos como vocabulario de lectura.
- [x] Integrar `SRC-QUI-01` y `SRC-QUI-02` con los límites de Química ya comprobados en la revisión documental.
- [x] Integrar `SRC-QUI-03` y `SRC-QUI-05` con sus funciones diferenciadas.
- [x] Añadir la ficha de Biología (`SRC-BIO-07`) como fuente independiente, con siete bloques y procedimientos transversales.
- [x] Incorporar los cuatro exámenes de 2026 como calibración.
- [x] Recuperar los requisitos de producto en `PRODUCT_SPEC.md` y derivar de él el plan técnico.
- [x] Definir una matriz que distingue reglas, requisitos y decisiones.
- [ ] Completar `accessed_on` real y demás metadatos obligatorios de las fuentes `verified_literal`.
- [ ] Asignar localizadores a las reglas de Química heredadas y restantes reglas sin localizador.
- [ ] Localizar el detalle de Biología en `SRC-BIO-01` e inspeccionar `SRC-BIO-03`.
- [ ] Cerrar los pendientes curriculares y de formato de `TEMARI_OFICIAL.md` §9.
- [ ] Verificar el calendario de la convocatoria 2027.
- [ ] Resolver las decisiones abiertas de `PRODUCT_SPEC.md` §18.
- [ ] Aprobar el flujo de producción y las condiciones de reutilización de material antes de redactar o reproducir contenido.

## 5. Advertencias de uso

1. **No ampliar el temario desde ejemplos ni desde exámenes de 2026:** `SRC-QUI-05` ilustra; los exámenes de 2026 calibran. Ninguna de esas fuentes puede contradecir exclusiones de fuentes definitorias.
2. **No convertir la regla de formulación en prohibición de análisis estructural:** la limitación a un grupo funcional afecta a formular y nombrar, no a identificar estructuras multifuncionales proporcionadas.
3. **Reactividad orgánica:** solo se pide reconocer el tipo de una reacción dada. No se entrenan productos ni la reacción de unos reactivos.
4. **No asumir vigencia automática del detalle de Biología de 2025:** la ficha vigente confirma los bloques y procedimientos; el detalle temático sigue siendo referencia no exhaustiva.
5. **Pedigrís y claves dicotómicas:** están confirmados como procedimientos, pero su nivel no está acotado. El tope `basic` es una política conservadora interna, no un techo oficial.
6. **La ausencia no es exclusión:** un contenido que no aparece en una lista no está excluido. Solo se usa `EXCLUDED_2027` ante una exclusión expresa, con redacción literal y localizador verificable; una formulación positiva del tipo «solo se pide…» no basta por sí sola para declarar una exclusión sin comprobar su contexto.
7. **Las propuestas no son requisitos:** en `PRODUCT_SPEC.md`, solo lo marcado como aprobado obliga. Las decisiones técnicas no convierten una propuesta en requisito.
8. **Un paquete completo no es un paquete con todo confirmado:** los pendientes se mantienen visibles y bloquean la publicación o validación que corresponda.
9. **No se inventan fechas, localizadores ni licencias:** si no están comprobados, se dejan como `PENDIENTE`.

## 6. Estado del paquete

| Documento | Versión | Última actualización |
|---|---:|---|
| `README.md` | 3 | 2026-11-29 |
| `PRODUCT_SPEC.md` | 2 | 2026-11-29 |
| `PROJECT_BRIEF.md` | 3 | 2026-11-28 |
| `TEMARI_OFICIAL.md` | 3 | 2026-11-28 |
| `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` | 3 | 2026-11-28 |
| `TECHNICAL_PLAN.md` | 3 | 2026-11-29 |
| `GUIA_DE_INICIO_Y_PROMPTS.md` | 3 | 2026-11-28 |
| `TRACEABILITY_MATRIX.md` | 2 | 2026-11-29 |

> **Estado de implementación (29/11/2026):** **F2 — Persistencia local con IndexedDB** validada en pruebas automáticas y prueba manual en navegador (error de prueba, objetivo semanal y valoración de tarjeta persistentes tras recarga y cierre/reapertura, sin errores). El diseño del algoritmo SRS (`O-04`, `SRS-02`, `SRS-03`, `TEC-07`–`TEC-09`) quedó cerrado el **29/11/2026** y está **pendiente de implementación en código**.

Todo cambio en fuentes, alcance o modelo se anota en `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` §4. Los cambios de requisitos se anotan en `PRODUCT_SPEC.md` §19.
