# Matriz de Trazabilidad — Nivell PAU 2027

**Versión 2 · última actualización: 2026-11-28**

Comprobación cruzada entre reglas curriculares, reglas de examen, requisitos de producto, fuentes y decisiones técnicas. La matriz se genera a partir de los documentos rectores y debe regenerarse tras cada cambio. **No confirma contenido por sí misma.**

> `PENDIENTE` significa que falta un localizador o metadato verificable. No se inventan fechas de acceso ni fechas de comprobación. `last_checked_on` es distinto de `accessed_on`. Las filas de política editorial no reciben estado curricular.

---

## 1. Convenciones

| Columna | Significado |
|---|---|
| `canonical_id` | ID estable de regla, requisito o decisión. |
| Definición | Documento rector y apartado donde se define. |
| Estado | Estado curricular de regla o estado de requisito de producto. No se mezclan. |
| `rule_provenance` | `new` o `inherited_v1`; reemplaza el antiguo origen en el vínculo. |
| Evidencia | Función y fuente que respalda la regla. |
| Localizador | Página/apartado PDF o encabezado web; `PENDIENTE` si falta. |
| `last_checked_on` | Fecha real de última comprobación de la relación. `PENDIENTE` si no consta. |
| `generator_ref` | Validaciones técnicas que hacen cumplir la regla. |
| Apariciones | Documentos secundarios donde se resume o utiliza. |

## 2. Resumen cuantitativo

| Elemento | Total | Desglose |
|---|---:|---|
| Reglas de alcance (`ScopeRule`) | 74 | CONFIRMED_2027: 51, EXCLUDED_2027: 6, PENDING_VERIFICATION: 11, REFERENCE_2025: 6 |
| Políticas editoriales sin estado curricular | 1 | No son `ScopeRule`. |
| Reglas de examen (`ExamRule`) | 11 | CONFIRMED_2027: 6, PENDING_VERIFICATION: 5 |
| Requisitos de producto | 73 | approved: 28, proposal: 43, open: 2 |
| Decisiones abiertas (`O-*`) | 11 | `O-01` a `O-11`. |
| Fuentes (`SRC-*`) | 15 | Inventario maestro en REGISTRO §2. |

### Estado de validación documental

- Las fuentes que figuran como `verified_literal` se han leído, pero las fechas `accessed_on` siguen pendientes en el registro. Por tanto, las relaciones que dependan de esos metadatos no superan V-S1 todavía.
- En las reglas confirmadas o excluidas de Química, parte de los localizadores individuales sigue pendiente. Las reglas heredadas no deben mantenerse como confirmadas si no se localizan en la fuente rectora.
- Los valores de estado son los del temario actual; cualquier cambio debe actualizar `TEMARI_OFICIAL.md`, `REGISTRO_DE_FUENTES_Y_AUDITORIA.md` y esta matriz. Las validaciones V-C20–V-C24 están especificadas pero pendientes de implementación y prueba; su definición no acredita que el código exista o se haya ejecutado.

## 3. Requisitos de producto (`PRODUCT_SPEC.md`)

| `canonical_id` | Definido en | Resumen | `document_status` | Origen | Relación técnica |
|---|---|---|---|---|---|
| `PRD-01` | PRODUCT_SPEC §1 Propósito y no-objetivos | Es una herramienta personal, inicialmente para una única estudiante. | `approved` | Noa | — / textual |
| `PRD-02` | PRODUCT_SPEC §1 Propósito y no-objetivos | No es una plataforma comercial multiusuario. | `approved` | Noa | — / textual |
| `PRD-03` | PRODUCT_SPEC §1 Propósito y no-objetivos | No es un chatbot ni un dashboard genérico. | `approved` | Noa | — / textual |
| `PRD-04` | PRODUCT_SPEC §1 Propósito y no-objetivos | No depende de APIs de IA en producción. | `approved` | Noa | — / textual |
| `PRD-05` | PRODUCT_SPEC §1 Propósito y no-objetivos | Coste inicial cero. | `approved` | Noa | TEC-06 |
| `PRD-06` | PRODUCT_SPEC §1 Propósito y no-objetivos | Los apuntes extensos y la resolución de ejercicios se siguen haciendo preferentemente en papel: la aplicación los apoya, no los sustituye. | `approved` | Noa | — / textual |
| `SUB-01` | PRODUCT_SPEC §3 Materias y prioridades | Biología y Química son las materias prioritarias. | `approved` | Noa | — / textual |
| `SUB-02` | PRODUCT_SPEC §3 Materias y prioridades | Matemáticas es una materia de apoyo. | `approved` | Noa | — / textual |
| `SUB-03` | PRODUCT_SPEC §3 Materias y prioridades | No se crean nodos curriculares de Matemáticas hasta registrar fuentes oficiales en `REGISTRO_DE_FUENTES_Y_AUDITORIA.md`. El paquete curricular actual solo cubre Química y Biología. | `proposal` | Auditoría | — / textual |
| `NAV-01` | PRODUCT_SPEC §5 Navegación: las cinco secciones | La navegación principal tiene cinco secciones: Inici, Temari, Estudi ràpid, Targetes y Progrés. | `approved` | Noa | — / textual |
| `NAV-02` | PRODUCT_SPEC §5 Navegación: las cinco secciones | Cada función tiene un único punto de entrada, para no duplicar caminos de repaso. | `proposal` | Auditoría | — / textual |
| `NAV-03` | PRODUCT_SPEC §5 Navegación: las cinco secciones | Responder «¿qué toca hoy?». Sesión recomendada del día, repasos pendientes, horas de la semana frente al objetivo de 4–6 h y acceso para continuar donde se dejó. | `proposal` | Auditoría | — / textual |
| `NAV-04` | PRODUCT_SPEC §5 Navegación: las cinco secciones | Estudiar teoría por materia, bloque y tema. Teoría, explicaciones, esquemas, imágenes, recursos y ejercicios del tema, con el estado curricular visible (§16). | `proposal` | Auditoría | — / textual |
| `NAV-05` | PRODUCT_SPEC §5 Navegación: las cinco secciones | Lanzar sesiones cortas de 3, 5, 10 o 15 minutos. Selector de tiempo y sesión compuesta (§11). | `proposal` | Auditoría | — / textual |
| `NAV-06` | PRODUCT_SPEC §5 Navegación: las cinco secciones | Repasar y gestionar tarjetas de repetición espaciada. Cola de repaso, tarjetas por tema y estado de cada tarjeta. | `proposal` | Auditoría | — / textual |
| `NAV-07` | PRODUCT_SPEC §5 Navegación: las cinco secciones | Ver avance por tema y gestionar errores. Progreso por tema, registro de errores y copia de seguridad (exportar e importar). | `proposal` | Auditoría | — / textual |
| `CNT-01` | PRODUCT_SPEC §6 Contenido de estudio | Contenido con teoría completa, explicaciones, esquemas, imágenes, recursos y ejercicios. | `approved` | Noa | — / textual |
| `CNT-02` | PRODUCT_SPEC §6 Contenido de estudio | Cada pieza de contenido es rastreable a `SRC-*` y a una regla (`rule_id`) de `TEMARI_OFICIAL.md`. | `proposal` | Derivación documental de PROJECT_BRIEF v1; aprobación explícita pendiente | TEC-03 |
| `CNT-03` | PRODUCT_SPEC §6 Contenido de estudio | Todo modelo de respuesta se redacta completo y riguroso, no como esquema mínimo. | `proposal` | Derivación documental de PROJECT_BRIEF v1 §4.2; aprobación explícita pendiente | — / textual |
| `CNT-04` | PRODUCT_SPEC §6 Contenido de estudio | El contenido se produce y valida antes de publicarse. No se genera en producción (consecuencia de `PRD-04`). | `proposal` | Derivado técnicamente de PRD-04; aprobación explícita pendiente | TEC-03 |
| `CNT-05` | PRODUCT_SPEC §6 Contenido de estudio | El `Temari` se organiza como en `TEMARI_OFICIAL.md`: Química (cuatro bloques y formulación) y Biología (siete bloques y procedimientos transversales). | `proposal` | Auditoría | — / textual |
| `CNT-06` | PRODUCT_SPEC §6 Contenido de estudio | Flujo de ejercicio: enunciado, resolución en papel, revelar solución o rúbrica y autoevaluación. | `proposal` | Auditoría | — / textual |
| `SRS-01` | PRODUCT_SPEC §7 Repetición espaciada | Repetición espaciada automática. | `approved` | Noa | TEC-07 |
| `SRS-02` | PRODUCT_SPEC §7 Repetición espaciada | Cada repaso se guarda como evento `card_reviewed` (`review_date` local `YYYY-MM-DD`, `timestamp`, valoración); el estado SRS se reconstruye de forma determinista desde ese registro (históricos sin `review_date` derivan la fecha local de `timestamp`). | `approved` | Noa (2026-11-29) | TEC-08 |
| `SRS-03` | PRODUCT_SPEC §7 Repetición espaciada | SM-2 adaptado a 4 niveles (`2/3/4/5`), intervalos iniciales `1` y `6` días, `EF` inicial `2.5` (mín. `1.3`, 2 decimales), acceso libre sin límite diario ni cola obligatoria, y exclusión de tarjetas `PENDING_VERIFICATION` de recomendaciones SRS. | `approved` | Noa (2026-11-29) | TEC-07, TEC-09 |
| `SRS-04` | PRODUCT_SPEC §7 Repetición espaciada | Las tarjetas tienen identificador estable y versión de contenido, para que editar una tarjeta no rompa el progreso. | `proposal` | Auditoría | — / textual |
| `TST-01` | PRODUCT_SPEC §8 Tests y ejercicios | Tests de distintos formatos. | `approved` | Noa | — / textual |
| `TST-02` | PRODUCT_SPEC §8 Tests y ejercicios | No hay autocorrección de texto libre; las respuestas abiertas se autoevalúan con rúbrica. No se depende de una API de IA. | `proposal` | Derivado técnicamente de PRD-04; aprobación explícita pendiente | TEC-10 |
| `TST-03` | PRODUCT_SPEC §8 Tests y ejercicios | Cada ítem lleva el `rule_id` de la regla que practica y un modo incluido en `assessment_modes[]`. Nunca se generan ítems de reglas `EXCLUDED_2027` ni, por defecto, de reglas `PENDING_VERIFICATION`. | `proposal` | Derivación del modelo curricular y decisión de seguridad; aprobación como requisito pendiente | V-C10, V-C20, V-C23 |
| `TST-04` | PRODUCT_SPEC §8 Tests y ejercicios | Formatos propuestos: opción múltiple, numérico con valor, tolerancia y unidad, ordenación, emparejamiento y autoevaluación con rúbrica. | `proposal` | Auditoría | TEC-10 |
| `TST-05` | PRODUCT_SPEC §8 Tests y ejercicios | La entrada de fórmulas y nombres químicos es guiada (selección o construcción), o se resuelve en papel y se autoevalúa; no depende del teclado libre del móvil. | `proposal` | Auditoría | TEC-11 |
| `TST-06` | PRODUCT_SPEC §8 Tests y ejercicios | Los ejercicios derivados de exámenes de 2026 se marcan como `calibration` interna; no se muestran, generan ni incorporan a sesiones. | `proposal` | Derivación de TEMARI_OFICIAL §1.2; aprobación explícita pendiente | V-C7, V-C22 |
| `TST-07` | PRODUCT_SPEC §8 Tests y ejercicios | Los ejercicios sobre reglas con `depth_unspecified` respetan su tope de dificultad (`basic` por defecto). | `proposal` | Derivación de TEMARI_OFICIAL §1.3; aprobación explícita pendiente | — / textual |
| `PLN-01` | PRODUCT_SPEC §9 Planificador | Planificador adaptable. | `approved` | Noa | TEC-12 |
| `PLN-02` | PRODUCT_SPEC §9 Planificador | Pensado para una dedicación de 4 a 6 horas semanales. | `approved` | Noa | — / textual |
| `PLN-03` | PRODUCT_SPEC §9 Planificador | Reglas deterministas y explicables, sin aprendizaje automático. | `proposal` | Auditoría | TEC-12 |
| `PLN-04` | PRODUCT_SPEC §9 Planificador | La fecha de examen es configurable mientras el calendario oficial siga pendiente (`EXA-GEN-CAL`). | `proposal` | Auditoría | — / textual |
| `PLN-05` | PRODUCT_SPEC §9 Planificador | Entradas propuestas: capacidad semanal, fecha de examen, prioridad de materias (Biología y Química sobre Matemáticas), repasos pendientes y temas con más errores. | `proposal` | Auditoría | TEC-12 |
| `PRG-01` | PRODUCT_SPEC §10 Progreso y registro de errores | Progreso por tema. | `approved` | Noa | TEC-20 |
| `PRG-02` | PRODUCT_SPEC §10 Progreso y registro de errores | Registro de errores. | `approved` | Noa | TEC-20 |
| `PRG-03` | PRODUCT_SPEC §10 Progreso y registro de errores | La unidad de «tema» es la regla curricular (`rule_id`) o su bloque. | `proposal` | Auditoría | — / textual |
| `PRG-04` | PRODUCT_SPEC §10 Progreso y registro de errores | Cada error registra el ítem, la regla, un tipo de error, una nota breve, la fecha y si está resuelto, y puede enlazarse a una tarjeta. | `proposal` | Auditoría | — / textual |
| `PRG-05` | PRODUCT_SPEC §10 Progreso y registro de errores | Tipos de error propuestos: concepto, cálculo, unidades, formulación, terminología y lectura de datos. | `proposal` | Auditoría | — / textual |
| `MIC-01` | PRODUCT_SPEC §11 Microestudio | Sesiones de microestudio de 3, 5, 10 y 15 minutos. | `approved` | Noa | TEC-13 |
| `MIC-02` | PRODUCT_SPEC §11 Microestudio | Composición propuesta: 3 min, solo repasos pendientes; 5 min, repasos más un ejercicio breve; 10 y 15 min, repasos, un tema con errores recientes y ejercicios. | `proposal` | Auditoría | TEC-13 |
| `LNG-01` | PRODUCT_SPEC §12 Idioma y terminología | La interfaz y los materiales están en catalán. | `approved` | Noa | — / textual |
| `LNG-02` | PRODUCT_SPEC §12 Idioma y terminología | La terminología oficial es la catalana. Los equivalentes en castellano de `TEMARI_OFICIAL.md` son material de trabajo interno, no contenido del producto. | `proposal` | Derivado de LNG-01; aprobación explícita pendiente | — / textual |
| `LNG-03` | PRODUCT_SPEC §12 Idioma y terminología | Cada contenido declara su idioma (`lang`) para accesibilidad y corrección ortográfica. | `proposal` | Auditoría | — / textual |
| `DSN-01` | PRODUCT_SPEC §13 Diseño visual y accesibilidad | Diseño editorial científico. | `approved` | Noa | — / textual |
| `DSN-02` | PRODUCT_SPEC §13 Diseño visual y accesibilidad | Marfil como fondo; verde claro para Biología, verde oscuro para Química y azul para Matemáticas. | `approved` | Noa | — / textual |
| `DSN-03` | PRODUCT_SPEC §13 Diseño visual y accesibilidad | Tipografía combinada. Las fuentes concretas están abiertas (§18). | `approved` | Noa | — / textual |
| `DSN-04` | PRODUCT_SPEC §13 Diseño visual y accesibilidad | El verde claro de Biología se usa como relleno o acento, no como color de texto sobre marfil, por contraste. | `proposal` | Auditoría | TEC-15 |
| `DSN-05` | PRODUCT_SPEC §13 Diseño visual y accesibilidad | Objetivo de accesibilidad WCAG 2.2 nivel AA. | `proposal` | Auditoría | TEC-15 |
| `DSN-06` | PRODUCT_SPEC §13 Diseño visual y accesibilidad | Fórmulas y ecuaciones con KaTeX y mhchem, compiladas en la fase de construcción. | `proposal` | Auditoría | TEC-05, TEC-15 |
| `DSN-07` | PRODUCT_SPEC §13 Diseño visual y accesibilidad | Estructuras moleculares y esquemas como SVG con texto alternativo. | `proposal` | Auditoría | TEC-05 |
| `NFR-01` | PRODUCT_SPEC §14 Requisitos no funcionales | PWA principalmente móvil y adaptable a escritorio. | `approved` | Noa | TEC-02 |
| `NFR-02` | PRODUCT_SPEC §14 Requisitos no funcionales | Modo offline completo. | `open` | Auditoría (O-01) | TEC-02 |
| `NFR-03` | PRODUCT_SPEC §14 Requisitos no funcionales | Sin telemetría ni scripts de terceros en tiempo de ejecución. | `proposal` | Auditoría | TEC-14 |
| `NFR-04` | PRODUCT_SPEC §14 Requisitos no funcionales | Stack previsto: React, TypeScript y Vite, con CSS propio. Se define en `TECHNICAL_PLAN.md`. | `proposal` | Auditoría | TEC-01 |
| `DAT-01` | PRODUCT_SPEC §15 Datos y sincronización | Arquitectura local-first con IndexedDB. | `approved` | Noa | TEC-04 |
| `DAT-02` | PRODUCT_SPEC §15 Datos y sincronización | Exportación e importación del progreso. | `approved` | Noa | — / textual |
| `DAT-03` | PRODUCT_SPEC §15 Datos y sincronización | Acceso a los datos personales mediante una interfaz `ProgressRepository`. | `approved` | Noa | TEC-04 |
| `DAT-04` | PRODUCT_SPEC §15 Datos y sincronización | La sincronización móvil-ordenador es necesaria para la versión final y se desplaza a una fase posterior. | `approved` | Noa | TEC-14, TEC-16 |
| `DAT-05` | PRODUCT_SPEC §15 Datos y sincronización | Firebase Auth y Firestore como candidatos para esa fase posterior. El backend definitivo se confirma entonces. | `approved` | Noa | TEC-17 |
| `DAT-06` | PRODUCT_SPEC §15 Datos y sincronización | El registro de eventos incluye identificador único y de dispositivo, para sincronizar sin reescribir el modelo. | `proposal` | Auditoría | TEC-16 |
| `DAT-07` | PRODUCT_SPEC §15 Datos y sincronización | Solicitar almacenamiento persistente y recordar la copia de seguridad, porque en algunos sistemas el almacenamiento local puede purgarse. | `proposal` | Auditoría | — / textual |
| `DAT-08` | PRODUCT_SPEC §15 Datos y sincronización | El contenido académico no se sincroniza: solo el progreso personal. | `proposal` | Auditoría | — / textual |
| `CUR-01` | PRODUCT_SPEC §16 Relación con el paquete curricular | El estado curricular del contenido es visible para la estudiante. | `proposal` | Derivación documental de PROJECT_BRIEF v1 §2; aprobación explícita pendiente | TEC-19 |
| `CUR-02` | PRODUCT_SPEC §16 Relación con el paquete curricular | El contenido asociado a una regla `EXCLUDED_2027` no se presenta a la estudiante ni se utiliza para generar ejercicios o sesiones; solo puede conservarse como referencia interna de calibración. | `proposal` | Derivación documental de TEMARI_OFICIAL §1.4; aprobación explícita pendiente | TEC-19, V-C22 |
| `CUR-03` | PRODUCT_SPEC §16 Relación con el paquete curricular | Etiquetas propuestas en catalán: «Confirmat PAU 2027» (`CONFIRMED_2027`), «Referència 2025 (no ratificada per al 2027)» (`REFERENCE_2025`), «Exclòs de la PAU 2027» (`EXCLUDED_2027`), «Pendent de verificació» (`PENDING_VERIFICATION`), «Amb matisos» (`scope_condition`) y «Material de pràctica (examen 2026)» (`calibration`). | `proposal` | Auditoría | — / textual |
| `CUR-04` | PRODUCT_SPEC §16 Relación con el paquete curricular | Tratamiento de teoría, recursos y tarjetas vinculados a reglas `PENDING_VERIFICATION`; los ejercicios quedan bloqueados por defecto (`TST-03`). | `open` | Auditoría (O-05) | — / textual |
| `PHS-01` | PRODUCT_SPEC §17 Fases y criterios de aceptación | Hito 0 (piloto técnico): valida el sistema de contenidos, los identificadores y las reglas de alcance con un bloque pequeño y bien delimitado (la formulación de `SRC-QUI-03`). No define el alcance de la primera versión útil. | `approved` | Noa | — / textual |
| `PHS-02` | PRODUCT_SPEC §17 Fases y criterios de aceptación | Fases propuestas tras el hito 0. Cada fase termina con una versión utilizable; el orden y alcance de la primera versión útil se deciden en `O-02`. | `proposal` | Auditoría | — / textual |

## 4. Reglas de alcance — Química y Biología

Las reglas se enumeran por ID canónico. Las filas `H` del temario se registran como `rule_provenance = inherited_v1`; las demás, como `new` según la auditoría actual. `last_checked_on` no se deduce de la fecha de acceso a la fuente.

| `canonical_id` | Definido en | Resumen / modo | `verification_status` | `scope_condition` | `rule_provenance` | Función → fuente | Localizador | `last_checked_on` | `generator_ref` |
|---|---|---|---|---|---|---|---|---|
| `QUI-B1-CONF-ELEC` | TEMARI §3 | Configuraciones electrónicas; ubicación en grupo, periodo y bloque ($s, p, d, f$); series isoelectrónicas (`identify_from_given`, `compute`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B1-PROP-PER` | TEMARI §3 | Propiedades periódicas: radio atómico e iónico, energía de ionización (definición, signo positivo y justificación por nivel energético, apantallamiento y carga nuclear efectiva), afinidad electrónica y electronegatividad (`justify`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B1-FOTON` | TEMARI §3 | Relación entre la energía del fotón, la frecuencia y la longitud de onda (`compute`). | `CONFIRMED_2027` | `partial` | `new` | defines_scope → `SRC-QUI-01` | §1.1.2, p. 11 | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B1-BORN-HABER` | TEMARI §3 | Enlace iónico y ciclo de Born-Haber: identificación, definición y signos de energía de ionización, afinidad electrónica y energía reticular (`identify_from_given`, `justify`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B1-LEWIS` | TEMARI §3 | Estructuras de Lewis de moléculas y iones, con los pares no enlazantes de los átomos centrales y adyacentes (`compute`, `justify`). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B1-LEWIS-RESON-EXCL` | TEMARI §3 | Estructuras de Lewis con formas resonantes. | `EXCLUDED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C4, V-C7 |
| `QUI-B1-RPECV-GEO` | TEMARI §3 | Teoría RPECV: predecir la geometría a partir de estructuras de Lewis en moléculas con uno o varios átomos centrales (p. ej., $\text{H}_2\text{O}$, $\text{CH}_2=\text{CH}_2$). Geometrías incluidas: lineal $\text{AB}_2$, plana trigonal $\text{AB}_3$ y tetraédrica $\text{AB}_4$, más las derivadas expresamente recogidas: $\text{AB}_2\text{E}_1$ angular (como $\text{SO}_2$), $\text{AB}_3\text{E}_1$ piramidal trigonal (como $\text{NH}_3$) y $\text{AB}_2\text{E}_2$ angular (como $\text{H}_2\text{O}$) (`predict_geometry_from_lewis`). | `CONFIRMED_2027` | `task_dependent` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C8 |
| `QUI-B1-RPECV-EXCL` | TEMARI §3 | Geometrías $\text{AB}_5$ y $\text{AB}_6$. | `EXCLUDED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C4, V-C7 |
| `QUI-B1-POLARIDAD` | TEMARI §3 | Polaridad de enlace y polaridad molecular por simetría (`justify`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B1-FUERZAS-INTERMOL` | TEMARI §3 | Fuerzas de Van der Waals (dispersión, dipolo-dipolo) y enlaces de hidrógeno ($\text{O}-\text{H}$, $\text{N}-\text{H}$, $\text{F}-\text{H}$); relación con propiedades físicas (puntos de fusión y ebullición de $\text{H}_2\text{O}$, $\text{NH}_3$, $\text{HF}$ frente a $\text{CH}_4$; propiedades mecánicas de polímeros como el Kevlar) (`justify`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B1-DETALLE-CUANTICO` | TEMARI §3 | Detalle cuántico adicional e hibridación de orbitales. | `PENDING_VERIFICATION` | `none` | `new` | — → `—` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C10 |
| `QUI-B2-TERMOQ` | TEMARI §4 | Entalpía estándar de reacción a partir de entalpías estándar de formación ($\Delta H^\circ_{\text{reacció}} = \sum n_p \Delta H^\circ_{f,p} - \sum n_r \Delta H^\circ_{f,r}$); relación con el calor a presión constante ($q_p = \Delta H$); estequiometría energética (`compute`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B2-GIBBS` | TEMARI §4 | Entropía estándar de reacción, energía libre de Gibbs ($\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$), criterio de espontaneidad ($\Delta G^\circ < 0$) e intervalo de temperaturas de espontaneidad con $\Delta H^\circ$ y $\Delta S^\circ$ constantes (`compute`, `justify`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B2-CIN-COLISIONES` | TEMARI §4 | Teoría de colisiones (`justify`). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | §2.2.1 | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B2-CIN-FACTORES` | TEMARI §4 | Factores que modifican la velocidad de reacción (temperatura, concentración de reactivos, catalizadores y enzimas); distinción entre el efecto cinético del catalizador y parámetros termodinámicos como la entalpía (`justify`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B2-CIN-ORDENES` | TEMARI §4 | Ley diferencial de velocidad y órdenes de reacción 0, 1 y 2 a partir de datos experimentales (`compute`, `interpret_data`). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | p. 11 | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B2-CIN-ARRHENIUS-EXCL` | TEMARI §4 | Ecuación de Arrhenius. | `EXCLUDED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C4, V-C7 |
| `QUI-B2-CIN-ESTADO-TRANS-EXCL` | TEMARI §4 | Justificaciones mediante el modelo de estado de transición. | `EXCLUDED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C4, V-C7 |
| `QUI-B3-EQ-KC` | TEMARI §5 | Equilibrio químico homogéneo: constante $K_c$; concentraciones iniciales y de equilibrio tras una perturbación (ecuación de segundo grado); variación de $K_c$ con la temperatura; principio de Le Châtelier frente a cambios de presión y concentración (`compute`, `justify`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B3-SOL-RELACION` | TEMARI §5 | Relación entre solubilidad y $K_{ps}$ (`interpret_solubility_kps_relation`). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | p. 12 | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B3-SOL-CALC` | TEMARI §5 | Cálculo concreto de la solubilidad molar ($s$) a partir de $K_{ps}$ (`compute_molar_solubility_from_kps`). | `PENDING_VERIFICATION` | `none` | `new` | — → `SRC-QUI-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C10 |
| `QUI-B3-SOL-LECHATELIER` | TEMARI §5 | Predicción de la solubilidad según Le Châtelier: efecto del ion común, efecto salino y disolución de precipitados (`predict_solubility_le_chatelier`, `justify`). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | p. 12 | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B3-SOL-PRECIP-EXCL` | TEMARI §5 | Predecir la formación de precipitados al mezclar dos disoluciones comparando $Q_{ps}$ con $K_{ps}$. | `EXCLUDED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | p. 12 | PENDIENTE | V-C1, V-C2, V-C3, V-C4, V-C7 |
| `QUI-B3-AB-EQUILIBRIOS` | TEMARI §5 | Equilibrios de ácidos y bases débiles: $K_a$, $K_w = 1{,}0 \times 10^{-14}$ a $25\,^\circ\text{C}$, $\text{pH}$, $[\text{H}_3\text{O}^+]$, $[\text{OH}^-]$ y concentraciones en equilibrio con o sin aproximación (`compute`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B3-AB-HIDROLISIS` | TEMARI §5 | Hidrólisis de sales ($\text{CH}_3\text{COONa}$, $\text{NH}_4\text{NO}_3$) y carácter ácido, básico o neutro de sus disoluciones (`justify`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B3-AB-VALORACIONES` | TEMARI §5 | Valoraciones ácido-base: ecuación de neutralización, reactivo valorante, $\text{pH}$ cualitativo en el punto de equivalencia, elección de indicador por su intervalo de viraje, procedimiento y material (bureta, pipeta aforada, Erlenmeyer, indicador) y cálculos de concentración (`compute`, `justify`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B3-REDOX` | TEMARI §5 | Ajuste de semirreacciones; oxidante y reductor; $E^\circ_{\text{redox}} = E^\circ_{\text{red}} - E^\circ_{\text{ox}}$ y criterio de espontaneidad ($E^\circ_{\text{redox}} > 0$) (`compute`, `justify`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B3-ELECTROQ` | TEMARI §5 | Celdas electroquímicas y biopilas (ánodo, cátodo, semirreacciones) y estequiometría electroquímica con la ley de Faraday ($F = 96\,500\text{ C}\cdot\text{mol}^{-1}$, $1\text{ A} = 1\text{ C}\cdot\text{s}^{-1}$) (`compute`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B4-GF-IDENT` | TEMARI §6 | Reconocimiento y conteo de grupos funcionales en moléculas orgánicas y biomoléculas proporcionadas, incluidas moléculas multifuncionales (aspirina, paracetamol, eugenol, isoeugenol, ácido salicílico, monómeros de polímeros, sacarosa, glucosa, fructosa, ácido oleico, ácido 3-hidroxibutanoico) (`identify_from_given`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B4-ISOM-ESTRUCT` | TEMARI §6 | Isomería constitucional: de cadena, de posición y de función (`identify_from_given`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B4-ISOM-GEOM` | TEMARI §6 | Estereoisomería geométrica (*cis/trans*) en alquenos: sustituyentes distintos en cada carbono del doble enlace; ausencia en anillos aromáticos deslocalizados (`identify_from_given`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B4-ISOM-OPT` | TEMARI §6 | Quiralidad e isomería óptica: identificación de carbonos asimétricos o estereocentros (carbono tetraédrico con cuatro grupos distintos) (`identify_from_given`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B4-REACT-TIPO` | TEMARI §6 | Reactividad orgánica: reconocer el tipo de reacción a partir de una reacción dada (`recognize_reaction_type`). | `CONFIRMED_2027` | `depth_unspecified` | `new` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C6 |
| `QUI-B4-REACT-PRODUCTOS-EXCL` | TEMARI §6 | Predecir los productos de una reacción o la reacción que sufrirían unos reactivos determinados (`predict_products`); la formulación positiva «solo se pide reconocer…» aún requiere cita literal y localizador para demostrar una exclusión expresa. | `PENDING_VERIFICATION` | `none` | `new` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B4-POLIM-TIPO` | TEMARI §6 | Tipos de polimerización: por adición (sin subproducto) y por condensación (con subproducto, p. ej., $\text{H}_2\text{O}$); el nylon como ejemplo de condensación entre un diácido y una diamina; poliamidas (`identify_from_given`, `justify`). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B4-POLIM-CLASIF` | TEMARI §6 | Clasificación de polímeros: poliolefinas o polialquenos, poliésteres y poliamidas; homopolímero frente a copolímero; reticulación química; termoplásticos, termoestables y elastómeros (`identify_from_given`). | `CONFIRMED_2027` | `none` | `inherited_v1` | defines_scope → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B4-POLIM-NL6-PHA` | TEMARI §6 | Nilón-6 y PHA como ejemplos de condensación, y el modelo de monómero del Nilón-6. | `PENDING_VERIFICATION` | `none` | `new` | — → `SRC-QUI-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C10 |
| `QUI-B4-IR` | TEMARI §6 | Espectroscopia IR: fundamento de absorción (transiciones vibracionales) e interpretación de espectros con la tabla de intervalos de número de onda ($\text{cm}^{-1}$) para identificar o descartar grupos funcionales (`interpret_spectrum_simple`). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | p. 11 | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B4-EM` | TEMARI §6 | Espectrometría de masas: interpretación de espectros sencillos ($m/z$ en abscisas, pico base, pico del ion molecular) (`interpret_spectrum_simple`). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | p. 11 | PENDIENTE | V-C1, V-C2, V-C3 |
| `QUI-B4-UV-RMN-EXCL` | TEMARI §6 | Espectroscopia UV y resonancia magnética nuclear (RMN). | `EXCLUDED_2027` | `none` | `new` | defines_scope → `SRC-QUI-01` | p. 11 | PENDIENTE | V-C1, V-C2, V-C3, V-C4, V-C7 |
| `QUI-F-INORG-ANION` | TEMARI §7 | Lista oficial de aniones (§7.1.A). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-03` | p. 1 | PENDIENTE | V-C1, V-C2, V-C3, V-C9 |
| `QUI-F-INORG-CATION` | TEMARI §7 | Cationes de estado de oxidación único y cationes con varios estados de oxidación (§7.1.B). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-03` | p. 1 | PENDIENTE | V-C1, V-C2, V-C3, V-C9 |
| `QUI-F-INORG-SIMPLES` | TEMARI §7 | Sustancias simples contempladas (§7.1.C). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-03` | p. 1 | PENDIENTE | V-C1, V-C2, V-C3, V-C9 |
| `QUI-F-INORG-FAMILIAS` | TEMARI §7 | Familias de compuestos inorgánicos contempladas (§7.1.D). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-03` | p. 1 | PENDIENTE | V-C1, V-C2, V-C3, V-C9 |
| `QUI-F-ORG-HC` | TEMARI §7 | Hidrocarburos alifáticos y benceno (§7.2.A). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-03` | p. 2 | PENDIENTE | V-C1, V-C2, V-C3, V-C9 |
| `QUI-F-ORG-GF` | TEMARI §7 | Compuestos con un solo grupo funcional de la tabla oficial, con posibles enlaces $\text{C}-\text{C}$ múltiples (§7.2.B). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-03` | p. 2 | PENDIENTE | V-C1, V-C2, V-C3, V-C9 |
| `QUI-F-ORG-IUPAC` | TEMARI §7 | IUPAC 2021 recomendada; IUPAC 1993 y 1979 aceptadas (§7.2.C). | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-QUI-03` | pp. 2–3 | PENDIENTE | V-C1, V-C2, V-C3, V-C9 |
| `QUI-F-ORG-AROM-EXCL` | TEMARI §7 | Formular o nombrar aromáticos distintos del benceno; falta verificar y localizar la frase literal «solo el benceno». | `PENDING_VERIFICATION` | `none` | `new` | defines_scope → `SRC-QUI-03` | p. 2 | PENDIENTE | V-C1, V-C2, V-C3, V-C9 |
| `QUI-F-ORG-MULTIGF-EXCL` | TEMARI §7 | Formular o nombrar compuestos con más de un grupo funcional; falta verificar y localizar la frase literal «un solo grupo funcional». | `PENDING_VERIFICATION` | `none` | `new` | defines_scope → `SRC-QUI-03` | p. 2 | PENDIENTE | V-C1, V-C2, V-C3, V-C9 |
| `BIO-B1` | TEMARI §8 | 1. Les biomolècules i el metabolisme | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `BIO-B2` | TEMARI §8 | 2. Genètica i cicle cel·lular | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `BIO-B3` | TEMARI §8 | 3. Els microorganismes i les formes acel·lulars | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `BIO-B4` | TEMARI §8 | 4. Immunologia | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `BIO-B5` | TEMARI §8 | 5. Biotecnologia | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `BIO-B6` | TEMARI §8 | 6. Evolució | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `BIO-B7` | TEMARI §8 | 7. Disseny experimental | `CONFIRMED_2027` | `none` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3 |
| `BIO-X-PEDIGRI` | TEMARI §8 | Interpretación y elaboración de pedigrís (`interpret_pedigree`, `build_pedigree`). | `CONFIRMED_2027` | `depth_unspecified` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C6 |
| `BIO-X-CLAVES` | TEMARI §8 | Uso de claves dicotómicas para identificar especies (`use_dichotomous_key`). | `CONFIRMED_2027` | `depth_unspecified` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C6 |
| `BIO-X-GRAFICOS` | TEMARI §8 | Interpretación y elaboración de gráficos, tablas y esquemas (`interpret_graph_table_scheme`, `build_graph_table_scheme`). | `CONFIRMED_2027` | `depth_unspecified` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C6 |
| `BIO-X-RESULTADOS` | TEMARI §8 | Interpretación de resultados experimentales (`interpret_experimental_results`). | `CONFIRMED_2027` | `depth_unspecified` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C6 |
| `BIO-X-DISENO` | TEMARI §8 | Diseño de experimentos (`design_experiment`). | `CONFIRMED_2027` | `depth_unspecified` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C6 |
| `BIO-X-TEXTOS` | TEMARI §8 | Competencia comunicativa: comentar, interpretar y redactar textos científicos, y detectar errores en textos y esquemas (`comment_scientific_text`, `detect_errors`). | `CONFIRMED_2027` | `depth_unspecified` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C6 |
| `BIO-X-CALCULOS` | TEMARI §8 | Pequeños cálculos numéricos (`compute_small_numeric`). | `CONFIRMED_2027` | `depth_unspecified` | `new` | defines_scope → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C3, V-C6 |
| `BIO-B1-DETALLE` | TEMARI §8 | Agua y sales; glúcidos; lípidos; proteínas (estructura primaria a cuaternaria, enlace peptídico, cargas de los radicales, enzimas y cofactores); ácidos nucleicos (nucleótidos, ribosa y desoxirribosa, puentes de hidrógeno, uracilo y timina). Anabolismo y catabolismo; glucólisis; fermentaciones; respiración celular (Krebs, cadena de transporte electrónico, fosforilación oxidativa y ATP sintasa); fotosíntesis y quimiosíntesis (ciclo de Calvin). El esquema general del metabolismo de la UB (`SRC-BIO-03`, `located_documentarily`) no está inspeccionado: no se fija un listado cerrado de intermediarios. | `REFERENCE_2025` | `none` | `inherited_v1` | reference_scope → `SRC-BIO-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C11 |
| `BIO-B2-DETALLE` | TEMARI §8 | Ciclo celular; mitosis y meiosis; regulación del ciclo y cáncer (genes supresores como *TP53*, apoptosis); genética mendeliana y no mendeliana (dominancia incompleta, codominancia, alelismo múltiple, interacción génica, letalidad); replicación, transcripción, traducción y código genético; mutaciones puntuales, germinales y somáticas; regulación de la expresión génica (operones procariotas, expresión diferencial en tejidos eucariotas). Los árboles genealógicos se tratan en `BIO-X-PEDIGRI`. | `REFERENCE_2025` | `none` | `inherited_v1` | reference_scope → `SRC-BIO-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C11 |
| `BIO-B3-DETALLE` | TEMARI §8 | Célula procariota frente a eucariota; pared bacteriana Gram positiva y Gram negativa y tinción de Gram; virus; transferencia genética vertical y horizontal (conjugación, transformación, transducción). | `REFERENCE_2025` | `none` | `inherited_v1` | reference_scope → `SRC-BIO-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C11 |
| `BIO-B4-DETALLE` | TEMARI §8 | Inmunidad innata (inflamación, vasodilatación y permeabilidad vascular) y adaptativa (antígenos, anticuerpos, linfocitos T $\text{CD4}^+$ y $\text{CD8}^+$, memoria); clasificación de la inmunidad (activa y pasiva, natural y artificial); vacunas. | `REFERENCE_2025` | `none` | `inherited_v1` | reference_scope → `SRC-BIO-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C11 |
| `BIO-B5-DETALLE` | TEMARI §8 | PCR (cebadores); DNA recombinante; edición génica CRISPR-Cas9; fermentaciones industriales. | `REFERENCE_2025` | `none` | `inherited_v1` | reference_scope → `SRC-BIO-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C11 |
| `BIO-B6-DETALLE` | TEMARI §8 | Selección natural (las explicaciones lamarckianas no son válidas); concepto biológico de especie; convergencia evolutiva; órganos homólogos frente a análogos; interpretación de árboles filogenéticos y homología molecular. | `REFERENCE_2025` | `none` | `inherited_v1` | reference_scope → `SRC-BIO-01` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C11 |
| `BIO-B3-VIROIDES-RNA` | TEMARI §8 | Viroides y entidades de RNA (RNA circular, obeliscos). | `PENDING_VERIFICATION` | `none` | `new` | — → `SRC-BIO-06` | §8.4 | PENDIENTE | V-C1, V-C2, V-C10 |
| `BIO-B4-MASTOCITOS-HISTAMINA` | TEMARI §8 | Mastocitos e histamina en la inmunidad innata. | `PENDING_VERIFICATION` | `none` | `new` | — → `SRC-BIO-06` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C10 |
| `BIO-B4-VACUNAS-MRNA` | TEMARI §8 | Vacunas de mRNA. | `PENDING_VERIFICATION` | `none` | `new` | — → `SRC-BIO-05` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C10 |
| `BIO-B5-RTQPCR` | TEMARI §8 | RT-qPCR (retrotranscripción y transcriptasa inversa). | `PENDING_VERIFICATION` | `none` | `new` | — → `SRC-BIO-06` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C10 |
| `BIO-B5-PHA` | TEMARI §8 | Bioplásticos microbianos (PHA). | `PENDING_VERIFICATION` | `none` | `new` | — → `SRC-BIO-05` | PENDIENTE | PENDIENTE | V-C1, V-C2, V-C10 |
### Política editorial (no curricular)

| `canonical_id` | Definido en | Política | Evidencia | Estado curricular |
|---|---|---|---|---|
| `QUI-B4-POLIM-EJEMPLOS` | TEMARI §6 | Los polímeros concretos citados en los ejemplos solo se utilizan como contexto con estructura o monómeros proporcionados; no se exige memorizarlos como lista. | Fuentes de contexto: `SRC-QUI-05`, `SRC-QUI-06` y `SRC-QUI-07` (no crean vínculo definitorio) | No tiene `verification_status`; `EditorialConstraint`. |

## 5. Reglas de examen (`ExamRule`)

| `canonical_id` | Definido en | Regla | `verification_status` | Evidencia definitoria/calibración | Localizador | `last_checked_on` | `generator_ref` |
|---|---|---|---|---|---|---|---|
| `EXA-QUI-STRUCT` | TEMARI §2 | `structure` — Cuatro ejercicios obligatorios de $2{,}5$ puntos. En el ejercicio 4 se eligen dos tareas entre cuatro. | `CONFIRMED_2027` | defines_exam_rule → `SRC-QUI-02` | PENDIENTE | PENDIENTE | V-C1, V-C18 |
| `EXA-QUI-SCORE-FORM` | TEMARI §2 | `scoring` — Penalización de $0{,}5$ puntos por una fórmula química incorrecta en la subpregunta correspondiente. | `CONFIRMED_2027` | defines_exam_rule → `SRC-QUI-02` | PENDIENTE | PENDIENTE | V-C1, V-C18 |
| `EXA-QUI-CONV-UNITS-KP` | TEMARI §2 | `answer_conventions` — Uso de unidades en los cálculos de $K_p$. | `CONFIRMED_2027` | defines_exam_rule → `SRC-QUI-02` | PENDIENTE | PENDIENTE | V-C1, V-C18 |
| `EXA-QUI-SCORE-UNITS` | TEMARI §2 | `scoring` — Penalización de $0{,}10$ puntos por omitir o errar las unidades de un resultado numérico relevante. | `PENDING_VERIFICATION` | calibrates_exam_rule → `SRC-QUI-06` | PENDIENTE | PENDIENTE | V-C1 , calibración |
| `EXA-QUI-SCORE-NODOBLE` | TEMARI §2 | `scoring` — No doble penalización: si un cálculo depende de un resultado previo erróneo, se valora el procedimiento posterior salvo valores absurdos. | `PENDING_VERIFICATION` | calibrates_exam_rule → `SRC-QUI-06` | PENDIENTE | PENDIENTE | V-C1 , calibración |
| `EXA-QUI-DATA` | TEMARI §2 | `provided_data` — Formato de datos y constantes que se entregarán en 2027. | `PENDING_VERIFICATION` | — → `—` | PENDIENTE | PENDIENTE | V-C1 |
| `EXA-BIO-STRUCT` | TEMARI §2 | `structure` — Cuatro ejercicios obligatorios de $2{,}50$ puntos, con subapartados y una posible optatividad de hasta un punto. La redacción literal de la optatividad se transcribe sin interpretar. | `CONFIRMED_2027` | defines_exam_rule → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C18 |
| `EXA-BIO-TYPES` | TEMARI §2 | `structure` — Tipologías de pregunta: cerradas, semiconstruidas, abiertas, comentarios científicos y detección de errores. | `CONFIRMED_2027` | defines_exam_rule → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C18 |
| `EXA-BIO-CRITERIA` | TEMARI §2 | `scoring` — Criterios generales de evaluación detallados en la ficha. | `CONFIRMED_2027` | defines_exam_rule → `SRC-BIO-07` | PENDIENTE | PENDIENTE | V-C1, V-C18 |
| `EXA-BIO-SCORE-NUM` | TEMARI §2 | `scoring` — Penalizaciones numéricas específicas, si existen más allá de los criterios generales. | `PENDING_VERIFICATION` | calibrates_exam_rule → `SRC-BIO-05` | PENDIENTE | PENDIENTE | V-C1 , calibración |
| `EXA-GEN-CAL` | TEMARI §2 | `calendar` — Fechas y horarios de la convocatoria PAU 2027. | `PENDING_VERIFICATION` | planned defines_exam_rule → `SRC-GEN-01` | PENDIENTE | PENDIENTE | V-C1 , calibración |

## 6. Fuentes (`REGISTRO_DE_FUENTES_Y_AUDITORIA.md`)

| `source_id` | `source_type` | `exam_cycle` | `evidence_state` | `support_only` | `direct_url` | `accessed_on` | Relaciones relevantes / nota |
|---|---|---|---|---|---|---|---|
| `SRC-GEN-01` | `official_web_fiche` | 2027 | `located_unread` | `false` | `https://universitats.gencat.cat/ca/pau/` | PENDIENTE | Marco general de las Proves d'Accés a la Universitat (PAU) y ponderaciones de acceso |
| `SRC-QUI-01` | `official_guidance` | 2027 | `verified_literal` | `false` | `https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/quimica/02_PAU27_Quimica_Orientacions.pdf` | PENDIENTE | Orientacions per a l'examen de la matèria Química de les PAU-2027 |
| `SRC-QUI-02` | `official_web_fiche` | 2027 | `verified_literal` | `false` | `https://universitats.gencat.cat/ca/pau/materies-pau/quimica/` | PENDIENTE | Ficha oficial de la matèria Química a les PAU |
| `SRC-QUI-03` | `official_guidance` | 2027 | `verified_literal` | `false` | `https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/quimica/02_PAU27_Quimica_Indicacions_formulacio_inorganicaiorganica.pdf` | PENDIENTE | Indicacions sobre formulació inorgànica i orgànica |
| `SRC-QUI-04` | `official_normative` | vigente | `located_unread` | `false` | `https://portaljuridic.gencat.cat/ca/document-del-pjur/?documentId=938056` | PENDIENTE | Currículum de Batxillerat — Matèria de Química (Decret 171/2022) |
| `SRC-QUI-05` | `official_examples` | 2027 | `verified_literal` | `false` | `https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/quimica/02_PAU27_Quimica_ExercicisEnllacOrgancia.pdf` | PENDIENTE | Exemples d'exercicis d'enllaç i d'orgànica |
| `SRC-QUI-06` | `official_prior_exam` | 2026_ORD | `verified_literal` | `true` | `https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/quimica/ord/pau_quim26o.pdf` | PENDIENTE | Proves d'accés a la universitat — Química (Sèrie 1, convocatòria ordinària 2026) + Criteri específic d'avaluació |
| `SRC-QUI-07` | `official_prior_exam` | 2026_EXT | `verified_literal` | `true` | `https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/quimica/ext/pau_quim26e.pdf` | PENDIENTE | Proves d'accés a la universitat — Química (Sèrie 2, convocatòria extraordinària 2026) + Criteri específic d'avaluació |
| `SRC-BIO-01` | `official_guidance` | 2025 | `verified_literal` | `false` | **PENDIENTE**: usar el enlace que figura en `SRC-BIO-07`. Candidato localizado por búsqueda web, a contrastar: `https://ub.edu/paubiologia/Especific2025/ORIENTACIONS_AL_CURRICULUM_DE_BIOLOGIA_2025.pdf` | PENDIENTE | Orientacions al currículum de Biologia (ciclo PAU 2025) |
| `SRC-BIO-02` | `coordination_resource` | vigente | `located_unread` | `false` | `https://web.ub.edu/es/web/pau-biologia` | PENDIENTE | Guia per a les PAU de Biologia (portal de la coordinación, UB) |
| `SRC-BIO-03` | `coordination_resource` | referencia 2025 | `located_documentarily` | `false` | `https://www.ub.edu/paubiologia/Recursos/Esquema_general_metabolisme.jpg` (formato JPG, no PDF). | PENDIENTE | Esquema general del metabolisme (UB / PAU Biologia) |
| `SRC-BIO-04` | `official_normative` | vigente | `located_unread` | `false` | `https://portaljuridic.gencat.cat/ca/document-del-pjur/?documentId=938056` | PENDIENTE | Currículum de Batxillerat — Matèria de Biologia (Decret 171/2022, págs. 59–72) |
| `SRC-BIO-05` | `official_prior_exam` | 2026_ORD | `verified_literal` | `true` | `https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/biologia/ord/pau_biol26o.pdf` | PENDIENTE | Proves d'accés a la universitat — Biologia (Sèrie 1, convocatòria ordinària 2026) + Criteri específic d'avaluació |
| `SRC-BIO-06` | `official_prior_exam` | 2026_EXT | `verified_literal` | `true` | `https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/biologia/ext/pau_biol26e.pdf` | PENDIENTE | Proves d'accés a la universitat — Biologia (Sèrie 2, convocatòria extraordinària 2026) + Criteri específic d'avaluació |
| `SRC-BIO-07` | `official_web_fiche` | 2027 (ficha vigente) | `verified_literal` | `false` | `https://universitats.gencat.cat/ca/pau/materies-pau/biologia/` | PENDIENTE | Ficha oficial de la matèria Biologia a les PAU |

### Fuentes con relación todavía no asignada

- `SRC-QUI-04` y `SRC-BIO-04` apuntan al mismo Decret 171/2022; debe mantenerse `same_document_as` y definirse si existe una relación `frames` útil para alguna regla concreta. No deben introducirse como definitorias del alcance específico PAU 2027.
- `SRC-BIO-02` es un portal de coordinación y no la ficha oficial de la Generalitat; no debe sustituir a `SRC-BIO-07`.
- `SRC-BIO-03` está `located_documentarily`: la dirección del JPG aparece en las orientaciones, pero la imagen no se ha inspeccionado.
- Las fuentes `verified_literal` con `accessed_on` pendiente no superan V-S1. Las fechas `portal_updated_on` no sustituyen esa fecha.

## 7. Decisiones abiertas (`PRODUCT_SPEC.md` §18)

| `canonical_id` | Decisión | Estado |
|---|---|---|
| `O-01` | Modo offline completo (`NFR-02`). | `open` |
| `O-02` | Alcance y orden de la primera versión útil. | `open` |
| `O-03` | Backend definitivo de sincronización (`DAT-05`). | `open` |
| `O-04` | Algoritmo SRS (SM-2 adaptado, sin límite diario ni cola obligatoria). | `closed` (2026-11-29) |
| `O-05` | Tratamiento de contenido `PENDING_VERIFICATION` para teoría y recursos (tarjetas visibles en catálogo, excluidas de recomendaciones SRS). | `open` |
| `O-06` | Fuentes y alcance de Matemáticas (`SUB-03`). | `open` |
| `O-07` | Flujo de redacción y validación de contenido. | `open` |
| `O-08` | Tipografías concretas y modo oscuro. | `open` |
| `O-09` | Estados de progreso por tema. | `open` |
| `O-10` | Licencia de textos y figuras oficiales. | `open` |
| `O-11` | Fecha de examen y calendario (`EXA-GEN-CAL`). | `open` |

## 8. Decisiones técnicas y validaciones (`TECHNICAL_PLAN.md`)

| Identificador | Definición | Estado |
|---|---|---|
| `TEC-01` | Aplicación de página única en React + TypeScript + Vite, con CSS propio y tokens de diseño. | Propuesta |
| `TEC-02` | PWA instalable, móvil primero y adaptable a escritorio. | Aprobada |
| `TEC-03` | Contenido académico en ficheros versionados del repositorio (Markdown o JSON con metadatos), validado en la construcción. La distribución offline o bajo demanda depende de `O-01`. | Propuesta |
| `TEC-04` | Datos personales en IndexedDB, detrás de la interfaz `ProgressRepository`. | Aprobada |
| `TEC-05` | Fórmulas con KaTeX y mhchem compilados en la construcción; estructuras moleculares y esquemas como SVG estáticos con texto alternativo. | Propuesta |
| `TEC-06` | Alojamiento estático gratuito e integración continua gratuita; sin servidor propio en la primera versión local. | Propuesta |
| `TEC-07` | Interfaz pura `Scheduler` (independiente de React e IndexedDB) que, dado el estado, valoración y fecha local (`YYYY-MM-DD`), devuelve el siguiente estado y `due_date`. Implementación aprobada: SM-2 adaptado. | Aprobada (2026-11-29) |
| `TEC-08` | El estado SRS de cada tarjeta se reconstruye de forma determinista desde eventos `card_reviewed` (`review_date` local o derivada de `timestamp`), con control intradiario (`last_review_date` + `last_day_outcome`). | Aprobada (2026-11-29) |
| `TEC-09` | Escala de valoración de cuatro niveles con correspondencia SM-2: `Oblidada→2`, `Difícil→3`, `Bé→4`, `Fàcil→5`. | Aprobada (2026-11-29) |
| `TEC-10` | Evaluación automática solo en formatos cerrados aprobados; el resto, por autoevaluación con rúbrica. | Propuesta |
| `TEC-11` | Constructor guiado de fórmulas y nombres, o resolución en papel. | Propuesta |
| `TEC-12` | Planificador determinista con pesos configurables y motivo visible por sugerencia. | Propuesta |
| `TEC-13` | Compositor de sesiones con estimación de duración basada en el historial. | Propuesta |
| `V-C1` | Integridad de enumerados y campos de valor único. | Hay un valor fuera de su enumerado o una etiqueta compuesta. |
| `V-C2` | Cada `EvidenceLink` usa una función permitida por el tipo de fuente (`REGISTRO` §1.5). | Un examen define o referencia alcance. |
| `V-C3` | Puerta de validación/publicación para reglas clasificadas `CONFIRMED_2027` o `EXCLUDED_2027`: exige vínculo definitorio a fuente `verified_literal`, URL, fecha de acceso y localizador tipado completos. | Falta cualquiera de esos elementos; se bloquea la validación/publicación, pero no cambia el estado curricular. |
| `V-C4` | `EXCLUDED_2027` exige `exclusion_basis = express_statement`. | La exclusión se deduce únicamente de una ausencia. |
| `V-C5` | `illustrates` y `calibrates` nunca elevan un estado. | Una regla confirmada/excluida solo se apoya en vínculos ilustrativos o de calibración. |
| `V-C6` | Una regla `depth_unspecified` tiene tope de dificultad. | No lo tiene o es `intermediate` sin decisión registrada. |
| `V-C7` | Aislamiento de ítems según `item_role`. | Un `training` apunta a una regla excluida o pendiente; un `calibration` aparece en contenido de estudiante, API, generador o sesiones; un `archived` se publica o se selecciona para sesiones. |
| `V-C8` | Se respetan las restricciones de ejemplo por característica de tarea/representación. | Un ítem utiliza una característica bloqueada (por ejemplo, pide dibujar resonancia de SO₂), no simplemente porque mencione la molécula. |
| `V-C9` | Todo ítem de Química orgánica declara un modo válido. | Falta `assessment_mode` o el modo no pertenece a `assessment_modes[]`; `formulate_name` incumple los límites de `SRC-QUI-03`. |
| `V-C10` | Bloqueo de generación de ejercicios `PENDING_VERIFICATION`. | Se crea o publica cualquier ejercicio basado en una regla pendiente, incluso con aviso. No decide teoría, recursos o tarjetas (`O-05`). |
| `V-C11` | Las reglas `REFERENCE_2025` tienen un vínculo `reference_scope` a una fuente de 2025. | Su único apoyo es un examen anterior. |
| `V-C12` | Una regla no se sustenta solo en `SRC-QUI-05`. | Su único vínculo definitorio es esa fuente de ejemplos. |
| `V-C13` | `support_only = true` limita las funciones según el tipo de relación: para alcance, `illustrates`/`calibrates`; para `ExamRule`, `calibrates_exam_rule`. | Una fuente de apoyo define o enmarca el alcance, o define una regla de examen. |
| `V-C14` | Integridad referencial e inmutabilidad de identificadores. | Falta una referencia, se reutiliza/renumera un ID o cambia contenido sin subir `content_version`. |
| `V-C15` | Elementos retirados con `deprecated_by` en lugar de borrarse si tienen progreso asociado. | Desaparece un elemento con progreso asociado. |
| `V-C16` | Los activos tienen `alt_text` en catalán y `license_status`. | Falta alguno. El estado de licencia puede estar pendiente, pero debe registrarse. |
| `V-C17` | Todo contenido publicado declara `lang` y es `ca`. | Falta `lang` o no es catalán. |
| `V-C18` | Las reglas de examen `CONFIRMED_2027` tienen un vínculo `defines_exam_rule` a una fuente verificada que supera V-S1. | Solo tienen `calibrates_exam_rule`/`frames_exam_rule` o falta metadato obligatorio. |
| `V-C19` | Separación de vocabularios. | `workflow_status` usa un valor curricular, o un requisito técnico/producto recibe un estado curricular. |
| `V-C20` | Integridad de `ScopeRule.assessment_modes[]`; un ejercicio debe seleccionar un modo incluido en esa lista. | Valores duplicados/no permitidos, modo de ítem no incluido o generación para una regla sin modos asignados. **Pendiente de implementación y prueba.** |
| `V-C21` | Coherencia de `scope_condition` y de la insignia derivada `REQUIRES_NUANCE`. | Restricción explícita sin condición tipada, condición incoherente o estado derivado almacenado como estado curricular. **Pendiente de implementación y prueba.** |
| `V-C22` | Aislamiento de `EXCLUDED_2027` y `calibration` en repositorio interno de QA. | Aparición en interfaz/API de estudiante, generador o sesiones. **Pendiente de implementación y prueba.** |
| `V-C23` | Bloqueo extremo a extremo de generación a partir de reglas `PENDING_VERIFICATION`. | Cualquier ruta del generador crea, publica o selecciona un ejercicio pendiente, incluso con aviso. **Pendiente de implementación y prueba.** |
| `V-C24` | Puerta de publicación separada de la clasificación curricular. | Contenido presentado como `CONFIRMED_2027` sin metadatos ni evidencia localizable; debe bloquearse publicación sin mutar el estado. No crear perfiles de publicación paralelos `draft/release`; mantener separado el estado interno `workflow_status` (que conserva sus valores propios, como `draft`, `review` y `ready`). **Pendiente de implementación y prueba.** |
| `TEC-19` | Mostrar el estado curricular asociado a cada pieza de contenido (`CUR-01`) y excluir las reglas `EXCLUDED_2027` de los contextos de estudio (`CUR-02`). La presentación visual concreta se decide en diseño. | Propuesta derivada de `CUR-01` y `CUR-02`, ambos propuestos |
| `TEC-20` | Proporcionar proyecciones de progreso por tema y un registro consultable de errores, manteniendo sus datos vinculados a reglas e ítems cuando existan esas relaciones. | Aprobada como consecuencia técnica de requisitos aprobados; el esquema detallado sigue propuesto |
| `TEC-14` | Política de seguridad de contenido restrictiva y ausencia de llamadas externas no imprescindibles en la fase local; se permiten las conexiones requeridas si se aprueba descarga bajo demanda o sincronización. | Propuesta |
| `TEC-15` | Accesibilidad WCAG 2.2 AA como objetivo, con tokens de color y fórmulas accesibles. | Propuesta |
| `TEC-16` | Sincronización por unión de eventos, con ajustes por última escritura. | Propuesta |
| `TEC-17` | Firebase Auth y Firestore como candidatos; backend definitivo por confirmar. | Aprobada como candidato |
| `TEC-18` | Modo offline completo. | Abierta (`O-01`) |

## 9. Comprobaciones cruzadas y hallazgos

| Comprobación | Estado | Acción / evidencia |
|---|---|---|
| Los requisitos de producto aparecen todos en la matriz. | Comprobable por conteo. | Ver §3; comparar 73 IDs únicos con `PRODUCT_SPEC.md`. |
| Los `rule_id` de alcance están individualizados. | Parcial. | Ver §4; la política `QUI-B4-POLIM-EJEMPLOS` se separa de `ScopeRule`. |
| Las reglas de examen están separadas de reglas curriculares. | Sí en el modelo; evidencia con metadatos incompletos. | Ver §5; `ExamRule` usa vínculos `defines_exam_rule`/`calibrates_exam_rule`. |
| `V-C7` distingue training, calibration y archived. | Definido en TECH v3. | `calibration` y las referencias `EXCLUDED_2027` quedan confinadas al repositorio interno de QA: no se muestran, no se exponen mediante API, no se generan ni se incorporan a sesiones. |
| `V-C13` admite calibración de reglas de examen. | Definido en TECH v3. | Se permite `calibrates_exam_rule` para fuentes `support_only = true`. |
| `O-05` se mantiene abierto. | Sí. | La decisión queda abierta para teoría, recursos y tarjetas; la generación de ejercicios de reglas `PENDING_VERIFICATION` está bloqueada por defecto. |
| Fechas de acceso y comprobación no se confunden. | Sí en el modelo; faltan valores. | `accessed_on` y `last_checked_on` se mantienen como campos separados; no se fabrican valores. |
| Restricción SO₂. | Más precisa. | Se bloquean tareas que exigen dibujar/justificar resonancia, no toda mención de SO₂. |
| Reglas heredadas de Química con localizador. | Pendiente parcial. | Las 19 reglas heredadas confirmadas deben localizarse o pasar a `PENDING_VERIFICATION`. |
| `verified_literal` y V-S1. | Metadatos incompletos. | `verified_literal` acredita inspección directa con evidencia localizable, sin exigir segunda persona; la falta de URL/fecha/localizador bloquea validación/publicación sin cambiar la clasificación curricular. |
| `TRACEABILITY_MATRIX` es fuente de verdad curricular. | No. | Prevalece `TEMARI_OFICIAL.md`; la matriz refleja su estado y señala discrepancias. |

## 10. Pendientes residuales de contenido y documentación

| Pendiente | Qué falta | Regla/fuente |
|---|---|---|
| Localizadores de `SRC-QUI-01`. | Página y apartado individual para reglas H y exclusiones sin localizador. | `QUI-B1-*` a `QUI-B4-*`. |
| Solubilidad molar desde Kps. | Localizador literal que respalde cálculo concreto. | `QUI-B3-SOL-CALC`. |
| Tabla de datos y constantes de Química. | Formato de entrega para 2027. | `EXA-QUI-DATA`. |
| Penalización por unidades y no doble penalización. | Confirmación para 2027. | `EXA-QUI-SCORE-UNITS`, `EXA-QUI-SCORE-NODOBLE`. |
| SO₂ en RPECV. | Comprobar representación exacta en el PDF. | `QUI-B1-RPECV-GEO`. |
| Hibridación y detalle cuántico. | Comprobar si se exigen. | `QUI-B1-DETALLE-CUANTICO`. |
| Nilón-6 y PHA. | Confirmar alcance como ejemplo y modelo de monómero. | `QUI-B4-POLIM-NL6-PHA`. |
| Esquema metabólico JPG. | Inspección manual. | `SRC-BIO-03`, `BIO-B1-DETALLE`. |
| Detalle de Biología 2025. | URL, título, paginación y localizadores individuales. | `SRC-BIO-01`, `BIO-B*-DETALLE`. |
| Penalizaciones y optatividad de Biología. | Transcripción literal de optatividad y comprobación de penalizaciones numéricas. | `EXA-BIO-STRUCT`, `EXA-BIO-SCORE-NUM`. |
| Calendario PAU 2027. | Fechas y horarios. | `SRC-GEN-01`, `EXA-GEN-CAL`. |
| Licencia de figuras y textos. | Condiciones de reproducción. | `O-10`. |

## 11. Conteos y limitaciones de esta versión

- Requisitos de producto extraídos: **73** (approved: 28, proposal: 43, open: 2).
- Reglas de alcance curriculares: **74**; se lista aparte **1 política editorial** que no es ScopeRule.
- Reglas de examen: **11** (confirmed: 6, pending: 5).
- Fuentes en el inventario: **15**.
- Las fechas `accessed_on` y `last_checked_on` permanecen pendientes cuando no constan en la documentación proporcionada. La matriz no las inventa.
- Los localizadores pendientes no se sustituyen por números de página aproximados. La matriz debe regenerarse después de cerrar Prompt A/B o cambiar una regla.
