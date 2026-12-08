# PRODUCT_SPEC — Nivell PAU 2027

**Versión 2 · última actualización: 2026-11-28**

Especificación de producto de **Nivell PAU 2027**: qué aplicación se quiere construir, para quién y con qué restricciones. Recupera los requisitos aprobados anteriormente y separa con claridad lo aprobado, lo propuesto y lo que sigue abierto.

`TECHNICAL_PLAN.md` se deriva de este documento, no al revés. El alcance curricular vive en `TEMARI_OFICIAL.md`, y la evidencia en `REGISTRO_DE_FUENTES_Y_AUDITORIA.md`.

---

## §0. Convenciones

Cada requisito tiene un identificador estable (`REQ`), que se usa como `canonical_id` en `TRACEABILITY_MATRIX.md`, y un estado:

| Estado | Significado |
|---|---|
| **Aprobado** | Requisito aprobado por Noa. |
| **Propuesta** | Propuesta de diseño que **no es un requisito** hasta que se apruebe. |
| **Abierta** | Decisión sin tomar (ver §18). |

Las propuestas no amplían el alcance. Solo pasan a ser requisitos cuando se aprueban y se anotan en §19. Las decisiones abiertas no se resuelven por inferencia en `TECHNICAL_PLAN.md`.

## §1. Propósito y no-objetivos

**Propósito:** herramienta de estudio personal, inicialmente para una única estudiante, para preparar **Química y Biología** de las PAU de Cataluña de 2027, con **Matemáticas como apoyo**. Cada explicación, ejercicio y criterio de autoevaluación debe poder rastrearse a una fuente oficial clasificada y a una regla curricular o de examen cuando corresponda.

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `PRD-01` | Es una herramienta personal, inicialmente para una única estudiante. | Aprobado | Noa |
| `PRD-02` | No es una plataforma comercial multiusuario. | Aprobado | Noa |
| `PRD-03` | No es un chatbot ni un dashboard genérico. | Aprobado | Noa |
| `PRD-04` | No depende de APIs de IA en producción. | Aprobado | Noa |
| `PRD-05` | Coste inicial cero. | Aprobado | Noa |
| `PRD-06` | Los apuntes extensos y la resolución de ejercicios se siguen haciendo preferentemente en papel: la aplicación los apoya, no los sustituye. | Aprobado | Noa |

## §2. Usuaria y contexto de uso

- **Usuaria:** una estudiante de las PAU 2027, con una dedicación de **4 a 6 horas semanales** (`PLN-02`).
- **Dispositivos:** uso principalmente en móvil, con adaptación a escritorio (`NFR-01`).
- **Flujo de trabajo:** estudia en la aplicación (teoría, tarjetas y sesiones cortas) y resuelve ejercicios y toma apuntes extensos en papel (`PRD-06`). La aplicación presenta enunciados, soluciones y rúbricas, y recoge el resultado de la autoevaluación.

## §3. Materias y prioridades

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `SUB-01` | Biología y Química son las materias prioritarias. | Aprobado | Noa |
| `SUB-02` | Matemáticas es una materia de apoyo. | Aprobado | Noa |
| `SUB-03` | No se crean nodos curriculares de Matemáticas hasta registrar fuentes oficiales en `REGISTRO_DE_FUENTES_Y_AUDITORIA.md`. El paquete curricular actual solo cubre Química y Biología. | Propuesta | Auditoría |

**Situación actual:** no hay fuentes oficiales de Matemáticas registradas en este paquete; por tanto, el paquete no define todavía nodos curriculares de esa materia. Esta descripción del estado documental no convierte `SUB-03` en requisito aprobado.

## §4. Principios de producto

1. **Fidelidad al marco oficial:** ningún contenido académico se publica sin trazabilidad a una fuente y a una regla del temario o de examen.
2. **Estudio activo, no consulta pasiva:** la aplicación debe ayudar a organizar y ejecutar sesiones, no limitarse a ser un buscador de apuntes.
3. **Papel primero para lo extenso:** la aplicación no obliga a teclear apuntes ni soluciones largas en el móvil (`PRD-06`).
4. **Personal y simple:** no se requieren cuentas ni infraestructura remota para el trabajo local inicial. La sincronización se incorpora en una fase posterior conforme a `DAT-04`.

## §5. Navegación: las cinco secciones

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `NAV-01` | La navegación principal tiene cinco secciones: **Inici, Temari, Estudi ràpid, Targetes y Progrés**. | Aprobado | Noa |
| `NAV-02` | Cada función tiene un único punto de entrada, para no duplicar caminos de repaso. | Propuesta | Auditoría |

Reparto propuesto de funciones aprobadas entre secciones (`NAV-03` a `NAV-07`, todas propuestas):

| ID | Sección | Propósito propuesto | Contenido propuesto |
|---|---|---|---|
| `NAV-03` | **Inici** | Responder «¿qué toca hoy?». | Sesión recomendada del día, repasos pendientes, horas de la semana frente al objetivo de 4–6 h y acceso para continuar donde se dejó. |
| `NAV-04` | **Temari** | Estudiar teoría por materia, bloque y tema. | Teoría, explicaciones, esquemas, imágenes, recursos y ejercicios del tema, con el estado curricular visible (§16). |
| `NAV-05` | **Estudi ràpid** | Lanzar sesiones cortas de 3, 5, 10 o 15 minutos. | Selector de tiempo y sesión compuesta (§11). |
| `NAV-06` | **Targetes** | Repasar y gestionar tarjetas de repetición espaciada. | Cola de repaso, tarjetas por tema y estado de cada tarjeta. |
| `NAV-07` | **Progrés** | Ver avance por tema y gestionar errores. | Progreso por tema, registro de errores y copia de seguridad (exportar e importar). |

## §6. Contenido de estudio

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `CNT-01` | Contenido con teoría completa, explicaciones, esquemas, imágenes, recursos y ejercicios. | Aprobado | Noa |
| `CNT-02` | Cada pieza de contenido es rastreable a `SRC-*` y a una regla (`rule_id`) de `TEMARI_OFICIAL.md`. | Propuesta | Derivación documental de PROJECT_BRIEF v1; aprobación explícita pendiente |
| `CNT-03` | Todo modelo de respuesta se redacta completo y riguroso, no como esquema mínimo. | Propuesta | Derivación documental de PROJECT_BRIEF v1 §4.2; aprobación explícita pendiente |
| `CNT-04` | El contenido se produce y valida antes de publicarse. No se genera en producción (consecuencia de `PRD-04`). | Propuesta | Derivado técnicamente de PRD-04; aprobación explícita pendiente |
| `CNT-05` | El `Temari` se organiza como en `TEMARI_OFICIAL.md`: Química (cuatro bloques y formulación) y Biología (siete bloques y procedimientos transversales). | Propuesta | Auditoría |
| `CNT-06` | Flujo de ejercicio: enunciado, resolución en papel, revelar solución o rúbrica y autoevaluación. | Propuesta | Auditoría |

## §7. Repetición espaciada

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `SRS-01` | Repetición espaciada automática. | Aprobado | Noa |
| `SRS-02` | Cada repaso se guarda como evento `card_reviewed` (tarjeta, `review_date` local `YYYY-MM-DD`, `timestamp` y valoración); el estado SRS de cada tarjeta se reconstruye de forma determinista desde ese registro (eventos históricos sin `review_date` derivan la fecha local de su `timestamp`). | Aprobado | Noa (2026-11-29) |
| `SRS-03` | Algoritmo SM-2 adaptado a 4 niveles (`Oblidada→2`, `Difícil→3`, `Bé→4`, `Fàcil→5`), intervalos iniciales `1` y `6` días, `EF` inicial `2.5` (mín. `1.3`, sin techo, 2 decimales), fechas locales `YYYY-MM-DD`, acceso libre al catálogo sin límite diario ni cola obligatoria, y exclusión de tarjetas `PENDING_VERIFICATION` de recomendaciones SRS. | Aprobado | Noa (2026-11-29) |
| `SRS-04` | Las tarjetas tienen identificador estable y versión de contenido, para que editar una tarjeta no rompa el progreso. | Propuesta | Auditoría |

## §8. Tests y ejercicios

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `TST-01` | Tests de distintos formatos. | Aprobado | Noa |
| `TST-02` | No hay autocorrección de texto libre; las respuestas abiertas se autoevalúan con rúbrica. No se depende de una API de IA. | Propuesta | Derivado técnicamente de PRD-04; aprobación explícita pendiente |
| `TST-03` | Cada ítem lleva el `rule_id` de la regla que practica y un único modo de evaluación incluido en `assessment_modes[]` de esa regla. Nunca se genera un ítem de una regla `EXCLUDED_2027`; por defecto tampoco se generan ejercicios de reglas `PENDING_VERIFICATION`. | Propuesta | Derivación del modelo curricular y decisión de seguridad; aprobación como requisito pendiente |
| `TST-04` | Formatos propuestos: opción múltiple, numérico con valor, tolerancia y unidad, ordenación, emparejamiento y autoevaluación con rúbrica. | Propuesta | Auditoría |
| `TST-05` | La entrada de fórmulas y nombres químicos es guiada (selección o construcción), o se resuelve en papel y se autoevalúa; no depende del teclado libre del móvil. | Propuesta | Auditoría |
| `TST-06` | Los ejercicios derivados de exámenes de 2026 se marcan como material de práctica (`calibration`) y nunca como definición de alcance. Se conservan solo como referencia interna de QA/calibración; no se muestran a la estudiante ni se utilizan en generación o sesiones. | Propuesta | Derivación de TEMARI_OFICIAL §1.2; aprobación explícita pendiente |
| `TST-07` | Los ejercicios sobre reglas con `depth_unspecified` respetan su tope de dificultad (`basic` por defecto). | Propuesta | Derivación de TEMARI_OFICIAL §1.3; aprobación explícita pendiente |

## §9. Planificador

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `PLN-01` | Planificador adaptable. | Aprobado | Noa |
| `PLN-02` | Pensado para una dedicación de 4 a 6 horas semanales. | Aprobado | Noa |
| `PLN-03` | Reglas deterministas y explicables, sin aprendizaje automático. | Propuesta | Auditoría |
| `PLN-04` | La fecha de examen es configurable mientras el calendario oficial siga pendiente (`EXA-GEN-CAL`). | Propuesta | Auditoría |
| `PLN-05` | Entradas propuestas: capacidad semanal, fecha de examen, prioridad de materias (Biología y Química sobre Matemáticas), repasos pendientes y temas con más errores. | Propuesta | Auditoría |

## §10. Progreso y registro de errores

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `PRG-01` | Progreso por tema. | Aprobado | Noa |
| `PRG-02` | Registro de errores. | Aprobado | Noa |
| `PRG-03` | La unidad de «tema» es la regla curricular (`rule_id`) o su bloque. | Propuesta | Auditoría |
| `PRG-04` | Cada error registra el ítem, la regla, un tipo de error, una nota breve, la fecha y si está resuelto, y puede enlazarse a una tarjeta. | Propuesta | Auditoría |
| `PRG-05` | Tipos de error propuestos: concepto, cálculo, unidades, formulación, terminología y lectura de datos. | Propuesta | Auditoría |

## §11. Microestudio

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `MIC-01` | Sesiones de microestudio de 3, 5, 10 y 15 minutos. | Aprobado | Noa |
| `MIC-02` | Composición propuesta: 3 min, solo repasos pendientes; 5 min, repasos más un ejercicio breve; 10 y 15 min, repasos, un tema con errores recientes y ejercicios. | Propuesta | Auditoría |

## §12. Idioma y terminología

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `LNG-01` | La interfaz y los materiales están en catalán. | Aprobado | Noa |
| `LNG-02` | La terminología oficial es la catalana. Los equivalentes en castellano de `TEMARI_OFICIAL.md` son material de trabajo interno, no contenido del producto. | Propuesta | Derivado de LNG-01; aprobación explícita pendiente |
| `LNG-03` | Cada contenido declara su idioma (`lang`) para accesibilidad y corrección ortográfica. | Propuesta | Auditoría |

Los documentos de trabajo del proyecto están en español. El catalán es la fuente de verdad terminológica del producto.

## §13. Diseño visual y accesibilidad

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `DSN-01` | Diseño editorial científico. | Aprobado | Noa |
| `DSN-02` | Marfil como fondo; verde claro para Biología, verde oscuro para Química y azul para Matemáticas. | Aprobado | Noa |
| `DSN-03` | Tipografía combinada. Las fuentes concretas están abiertas (§18). | Aprobado | Noa |
| `DSN-04` | El verde claro de Biología se usa como relleno o acento, no como color de texto sobre marfil, por contraste. | Propuesta | Auditoría |
| `DSN-05` | Objetivo de accesibilidad WCAG 2.2 nivel AA. | Propuesta | Auditoría |
| `DSN-06` | Fórmulas y ecuaciones con KaTeX y mhchem, compiladas en la fase de construcción. | Propuesta | Auditoría |
| `DSN-07` | Estructuras moleculares y esquemas como SVG con texto alternativo. | Propuesta | Auditoría |

## §14. Requisitos no funcionales

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `NFR-01` | PWA principalmente móvil y adaptable a escritorio. | Aprobado | Noa |
| `NFR-02` | **Modo offline completo.** | Abierta | Auditoría (`O-01`) |
| `NFR-03` | Sin telemetría ni scripts de terceros en tiempo de ejecución. | Propuesta | Auditoría |
| `NFR-04` | Stack previsto: React, TypeScript y Vite, con CSS propio. Se define en `TECHNICAL_PLAN.md`. | Propuesta | Auditoría |

El modo offline completo no está aprobado como requisito de la primera versión. El progreso personal se almacena localmente conforme a `DAT-01`; el alcance offline del catálogo académico depende de `O-01`.

## §15. Datos y sincronización

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `DAT-01` | Arquitectura local-first con IndexedDB. | Aprobado | Noa |
| `DAT-02` | Exportación e importación del progreso. | Aprobado | Noa |
| `DAT-03` | Acceso a los datos personales mediante una interfaz `ProgressRepository`. | Aprobado | Noa |
| `DAT-04` | La sincronización móvil-ordenador es necesaria para la versión final y se desplaza a una fase posterior. | Aprobado | Noa |
| `DAT-05` | Firebase Auth y Firestore como candidatos para esa fase posterior. El backend definitivo se confirma entonces. | Aprobado como candidato | Noa |
| `DAT-06` | El registro de eventos incluye identificador único y de dispositivo, para sincronizar sin reescribir el modelo. | Propuesta | Auditoría |
| `DAT-07` | Solicitar almacenamiento persistente y recordar la copia de seguridad, porque en algunos sistemas el almacenamiento local puede purgarse. | Propuesta | Auditoría |
| `DAT-08` | El contenido académico no se sincroniza: solo el progreso personal. | Propuesta | Auditoría |

La necesidad de sincronización de `DAT-04` sí está aprobada; `DAT-05` aprueba Firebase solo como candidato. Los detalles de implementación de `DAT-06` a `DAT-08` siguen siendo propuestas hasta que se aprueben.

## §16. Relación con el paquete curricular

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `CUR-01` | Se propone mostrar a la estudiante el estado curricular del contenido, sin confundir la clasificación curricular con la validación de metadatos ni con la autorización de publicación. | Propuesta | Derivación documental de PROJECT_BRIEF v1 §2; aprobación explícita pendiente |
| `CUR-02` | El contenido asociado a una regla `EXCLUDED_2027` no se presenta a la estudiante ni se utiliza para generar ejercicios o sesiones; solo puede conservarse como referencia interna de calibración. | Propuesta | Derivación documental de TEMARI_OFICIAL §1.4; aprobación explícita pendiente |
| `CUR-03` | Etiquetas propuestas en catalán: «Confirmat PAU 2027» (`CONFIRMED_2027`), «Referència 2025 (no ratificada per al 2027)» (`REFERENCE_2025`), «Exclòs de la PAU 2027» (`EXCLUDED_2027`), «Pendent de verificació» (`PENDING_VERIFICATION`), «Amb matisos» (`scope_condition`) y «Material de pràctica (examen 2026)» (`calibration`). | Propuesta | Auditoría |
| `CUR-04` | Tratamiento de la teoría, los recursos y las tarjetas vinculados a reglas `PENDING_VERIFICATION`: decidir si se muestran con aviso, se mantienen ocultos o se aplican otras condiciones. La generación de ejercicios queda bloqueada por defecto (`TST-03`). | Abierta | Auditoría (`O-05`) |

La etiqueta de exclusión, si se aprueba, es informativa y de gobernanza del temario; no habilita a mostrar el contenido excluido como material de estudio.

## §17. Fases y criterios de aceptación

| ID | Requisito | Estado | Origen |
|---|---|---|---|
| `PHS-01` | **Hito 0 (piloto técnico):** valida el sistema de contenidos, los identificadores y las reglas de alcance con un bloque pequeño y bien delimitado (la formulación de `SRC-QUI-03`). **No define el alcance de la primera versión útil.** | Aprobado | Noa |
| `PHS-02` | Fases propuestas tras el hito 0. Cada fase termina con una versión utilizable; el orden y alcance de la primera versión útil se deciden en `O-02`. | Propuesta | Auditoría |

| Fase | Contenido | Criterios de aceptación propuestos |
|---|---|---|
| F1 | `Temari` (lector) con estado curricular visible y un `Inici` mínimo. | El contenido carga desde el repositorio; cada pieza muestra su estado; el validador de reglas pasa. |
| F2 | `Targetes` con repetición espaciada local. | Los repasos se registran; el estado deriva del registro (`SRS-02`); el progreso persiste y se exporta. |
| F3 | Ejercicios y tests. | Cada ítem tiene `rule_id` y modo válido; la autoevaluación se registra. |
| F4 | `Progrés` y registro de errores. | El progreso se calcula por tema; los errores se pueden registrar y enlazar a tarjetas. |
| F5 | `Estudi ràpid`. | Las sesiones de 3, 5, 10 y 15 minutos se componen conforme a la composición que se apruebe. |
| F6 | Planificador. | El plan semanal respeta la capacidad de 4–6 h y la fecha configurable, si se aprueba ese comportamiento. |
| F7 | Sincronización móvil-ordenador. | El progreso converge entre dispositivos sin perder eventos. |

> **Estado de validación F2 — Persistencia local (29/11/2026):** La subfase de persistencia local con IndexedDB (`ProgressRepository`, `DAT-01`, `DAT-02`, `DAT-03`) ha superado las pruebas automáticas y la validación manual en navegador (conservación tras recarga y cierre/reapertura de error de prueba, objetivo semanal y valoración de tarjeta, sin errores). El diseño del algoritmo SRS (`O-04`, `SRS-02`, `SRS-03`) queda aprobado el 29/11/2026 y **pendiente de implementación en código**.

El hito 0 es técnico: no limita ni sustituye la decisión de alcance de la primera versión útil (`O-02`).

## §18. Decisiones abiertas

| ID | Decisión | Impacto |
|---|---|---|
| `O-01` | Modo offline completo (`NFR-02`). | Precachear todo el contenido o descargarlo bajo demanda; afecta al tamaño y a las actualizaciones. |
| `O-02` | Alcance y orden de la primera versión útil. | Qué materias y bloques se publican primero. |
| `O-03` | Backend de sincronización definitivo (`DAT-05`). | Fase F7. |
| `O-04` | Algoritmo de repetición espaciada (`SRS-03`). | **Cerrada (2026-11-29):** SM-2 adaptado a 4 niveles, acceso libre sin límite diario ni cola obligatoria (`SRS-02`, `SRS-03`). Pendiente de implementación. |
| `O-05` | Tratamiento de contenido `PENDING_VERIFICATION` (`CUR-04`). | Sigue abierto para teoría y recursos. Las tarjetas `PENDING_VERIFICATION` permanecen visibles en catálogo pero excluidas de recomendaciones SRS; la generación de ejercicios sigue bloqueada por defecto. |
| `O-06` | Fuentes y alcance de Matemáticas (`SUB-03`). | Contenido de apoyo. |
| `O-07` | Flujo de redacción y validación del contenido, dado que no hay IA en producción. | Quién produce la teoría, tarjetas y ejercicios, y cómo se revisan. |
| `O-08` | Tipografías concretas (`DSN-03`) y modo oscuro. | Diseño y licencias. |
| `O-09` | Definición de los estados de progreso por tema (`PRG-01`). | Cálculo de Progrés. |
| `O-10` | Licencia de reutilización de textos y figuras de exámenes oficiales. | Qué material se puede reproducir. |
| `O-11` | Fecha de examen y calendario (`EXA-GEN-CAL`). | Planificador. |

## §19. Registro de decisiones

| Fecha | Decisión | Justificación | Origen |
|---|---|---|---|
| 2026-11-27 | Herramienta personal para una única estudiante; no plataforma comercial. | Alcance inicial acotado. | Noa |
| 2026-11-27 | Arquitectura local-first con exportación e importación y `ProgressRepository`; Firebase Auth y Firestore en una fase posterior como candidatos. | Evita complejidad de cuentas y reglas de seguridad en la v1, sin perder la sincronización futura. | Noa, tras la auditoría |
| 2026-11-27 | La sincronización móvil-ordenador sigue siendo necesaria para la versión final. | Uso en varios dispositivos. | Noa |
| 2026-11-27 | El modo offline completo no es requisito aprobado de la primera versión: queda abierto. | No estaba aprobado. | Auditoría |
| 2026-11-27 | El piloto de formulación es un hito técnico, no el límite de la primera versión útil. | Valida el sistema de contenidos sin condicionar el alcance. | Noa |
| 2026-11-27 | Sin APIs de IA en producción; sin autocorrección de texto libre. | Coste cero y control del contenido. | Noa |
| 2026-11-27 | Interfaz y materiales en catalán. | Idioma del examen. | Noa |
| 2026-11-28 | Creación de `PRODUCT_SPEC.md` con requisitos aprobados, propuestas y decisiones abiertas separados. | Los requisitos no figuraban en el paquete documental. | Auditoría |
| 2026-11-28 | El reparto de funciones entre las cinco secciones (`NAV-02` a `NAV-07`) queda como propuesta. | Mantiene la navegación pendiente de aprobación. | Auditoría |
| 2026-11-28 | `SUB-03`, `DAT-06` a `DAT-08`, `CUR-03` y `PHS-02` siguen siendo propuestas; no amplían el alcance aprobado. | Gobernanza de requisitos. |
| 2026-11-28 | Se aclara que `CONFIRMED_2027` es clasificación curricular y no certificación de metadatos; las reglas con evidencia incompleta no superan la puerta de publicación. Se bloquea por defecto la generación de ejercicios `PENDING_VERIFICATION`; `EXCLUDED_2027` y `calibration` quedan confinados a referencias internas de QA. Se mantiene `assessment_modes[]` por regla, se incorporan `scope_condition` donde corresponde y se deja constancia de los requisitos derivados que siguen como propuestas. | Decisiones Q1–Q10 y conservación de la trazabilidad; los requisitos derivados no se atribuyen a aprobación explícita de Noa. | Auditoría |
| 2026-11-29 | Cierre de diseño SRS (`O-04`, `SRS-02`, `SRS-03`): SM-2 adaptado a 4 niveles (`2/3/4/5`), intervalos `1` y `6` días, `EF` inicial `2.5` (mín. `1.3`, 2 decimales), fechas locales `YYYY-MM-DD`, acceso libre al catálogo sin límite diario ni cola obligatoria, repasos anticipados/tardíos desde fecha del repaso, eventos `card_reviewed` con `review_date` (y derivación desde `timestamp` en históricos) y exclusión de tarjetas `PENDING_VERIFICATION` de recomendaciones SRS. | Estudio libre sin imposiciones y comportamiento determinista, predecible y fácil de mantener. | Noa |
