# Project Brief — Nivell PAU 2027

**Versión 3 · última actualización: 2026-11-28**

> **Naturaleza de este documento:** definición estratégica, editorial y de alcance del proyecto. No usa estados curriculares para reglas internas. Los estados curriculares (`CONFIRMED_2027`, `REFERENCE_2025`, `EXCLUDED_2027`, `PENDING_VERIFICATION`) se reservan a reglas académicas de `TEMARI_OFICIAL.md` y reglas de examen. `SUPPORT_ONLY` es una insignia derivada para fuentes o ejercicios de calibración.
>
> **Dónde está cada cosa:** el producto se define en `PRODUCT_SPEC.md`; la arquitectura, en `TECHNICAL_PLAN.md`; el alcance curricular, en `TEMARI_OFICIAL.md`; la evidencia, en `REGISTRO_DE_FUENTES_Y_AUDITORIA.md`; y la comprobación cruzada, en `TRACEABILITY_MATRIX.md`.

---

## 1. Propósito del proyecto

**Nivell PAU 2027** es una herramienta de estudio personal, inicialmente para una única estudiante, para preparar las materias de modalidad **Química** y **Biología** de las PAU 2027 de Cataluña, con **Matemáticas como apoyo**.

El principio fundacional es la **fidelidad al marco oficial** del Consell Interuniversitari de Catalunya (CIC) y de Canal Universitats: cada explicación, ejercicio y criterio de autoevaluación debe poder rastrearse a una fuente clasificada y a una regla. El objetivo es evitar tanto lagunas respecto a lo evaluable como ampliaciones no respaldadas.

## 2. Usuaria y propuesta de valor

- **Usuaria inicial:** una estudiante que se presenta a Química y Biología en las PAU 2027, con una dedicación de 4 a 6 horas semanales. El proyecto no es, en esta fase, una plataforma multiusuario ni comercial.
- **Propuesta de valor:**
  1. **Trazabilidad documental visible:** distinguir qué está confirmado para 2027, qué es referencia no exhaustiva de 2025, qué está pendiente y qué es material de calibración.
  2. **Alineación con criterios observados:** integrar los criterios y pautas de corrección de 2026 como calibración, sin convertirlos en requisitos confirmados para 2027.
  3. **Separación de competencias en Química:** formular y nombrar no es lo mismo que identificar grupos funcionales o analizar estructuras proporcionadas.
  4. **Estudio activo y breve:** repetición espaciada automática, sesiones de 3, 5, 10 y 15 minutos y planificador adaptable.
  5. **Papel donde corresponde:** los apuntes extensos y la resolución de ejercicios se hacen preferentemente en papel; la aplicación organiza, explica, presenta y registra la autoevaluación.
  6. **Coste inicial cero y sin APIs de IA en producción.**

## 3. Alcance curricular y estado de fuentes

### 3.1. Química

- **Alcance de PAU 2027:**
  - Orientaciones de la materia (`SRC-QUI-01`, 16 páginas), fuente rectora del alcance.
  - Ficha oficial de la materia (`SRC-QUI-02`, actualizada en el portal el 12/11/2026), que define la estructura del examen y algunas convenciones.
  - Indicaciones de formulación inorgánica y orgánica (`SRC-QUI-03`, 3 páginas), que acotan lo que se puede exigir formular y nombrar.
- **Resumen de límites que ya se han trasladado al temario** (los localizadores individuales siguen pendientes en la matriz):
  - RPECV: geometrías AB₂, AB₃, AB₄ y derivadas AB₂E₁, AB₃E₁ y AB₂E₂; predicción desde estructuras de Lewis con uno o varios átomos centrales. Se excluyen AB₅, AB₆ y las estructuras de Lewis con formas resonantes. SO₂ no se usa en tareas que exijan dibujar o justificar resonancia hasta revisar cómo aparece en la orientación.
  - Espectrometría de masas (espectros sencillos) e IR incluidos; UV y RMN excluidos.
  - Cinética: teoría de colisiones y órdenes 0, 1 y 2 a partir de datos experimentales; Arrhenius y las justificaciones mediante el modelo de estado de transición excluidos.
  - Solubilidad: relación con `Kps` y efectos según Le Châtelier; excluida la predicción de precipitados comparando `Qps` con `Kps` al mezclar disoluciones. El cálculo concreto de solubilidad molar desde `Kps` sigue pendiente.
  - Reactividad orgánica: reconocer el tipo de reacción a partir de una reacción dada; no predecir productos ni la reacción de unos reactivos.
  - Polimerización: tipos genéricos y nylon como ejemplo genérico de poliamida/condensación; ejemplos concretos como Nilón-6 y PHA no se elevan a alcance confirmado sin evidencia específica.
- **Formulación:** `SRC-QUI-03` permite formular y nombrar hidrocarburos alifáticos, solo benceno en aromáticos, y compuestos con un solo grupo funcional de la tabla oficial (con posibles enlaces C–C múltiples); IUPAC 2021 recomendada y 1979/1993 aceptadas. Esta limitación no prohíbe identificar grupos funcionales en estructuras multifuncionales proporcionadas.
- **Ejemplos oficiales:** colección de enlace y química orgánica (`SRC-QUI-05`, 18 páginas). Solo ilustra; no define alcance y no es una lista exhaustiva.
- **Estructura del examen (ficha `SRC-QUI-02`):** cuatro ejercicios obligatorios de 2,5 puntos; en el ejercicio 4 se eligen dos tareas entre cuatro; penalización de 0,5 puntos por una fórmula química incorrecta en la subpregunta correspondiente; uso de unidades en los cálculos de `Kp`.
- **Calibración (`SRC-QUI-06` y `SRC-QUI-07`, exámenes 2026):** muestran tipología, integración de bloques y criterios observados. La penalización de 0,10 puntos por unidades y la regla de no doble penalización no están confirmadas para 2027. Los exámenes pueden incluir ítems fuera del alcance 2027.

### 3.2. Biología

- **Estructura confirmada (`SRC-BIO-07`, ficha vigente actualizada el 16/11/2026):**
  - Siete bloques: *Les biomolècules i el metabolisme*; *Genètica i cicle cel·lular*; *Els microorganismes i les formes acel·lulars*; *Immunologia*; *Biotecnologia*; *Evolució*; *Disseny experimental*.
  - Procedimientos transversales: interpretación y elaboración de pedigrís; uso de claves dicotómicas para identificar especies; interpretación y elaboración de gráficos, tablas y esquemas; interpretación de resultados experimentales y diseño de experimentos; comentar, interpretar y redactar textos y detectar errores en textos y esquemas; pequeños cálculos numéricos.
  - Estructura: cuatro ejercicios obligatorios de 2,50 puntos, con subapartados y una posible optatividad de hasta un punto. La redacción literal de esa optatividad debe transcribirse desde la ficha sin reinterpretarla.
- **Detalle temático de referencia (`REFERENCE_2025`):** las orientaciones de 2025 (`SRC-BIO-01`), enlazadas desde la ficha, son no exhaustivas y no ratifican específicamente el detalle para PAU 2027. Cada elemento debe localizarse individualmente en el documento antes de publicarse como referencia.
- **Esquema metabólico de la UB (`SRC-BIO-03`):** recurso JPG cuya URL aparece en las orientaciones de 2025; no está inspeccionado. No se fija un listado cerrado de intermediarios hasta comprobarlo.
- **Temas vistos en exámenes de 2026 pero pendientes de localizar en las orientaciones de 2025:** viroides y entidades de RNA, mastocitos e histamina, vacunas de mRNA, RT-qPCR y PHA. No se presentan como `REFERENCE_2025` hasta localizar evidencia.
- **Calibración (`SRC-BIO-05` y `SRC-BIO-06`, exámenes 2026):** ejercicios integradores y criterios específicos de corrección. Sirven para calibrar práctica, no para definir alcance. La ficha confirma que existen procedimientos como pedigrís y claves, pero no delimita su nivel de dificultad. El tope `basic` es una política conservadora interna del proyecto, no un techo oficial de la Generalitat.
- **Reglas de examen:** la estructura y los criterios generales constan en la ficha; las penalizaciones numéricas adicionales siguen pendientes de comprobación.

### 3.3. Matemáticas (apoyo)

Matemáticas es una materia de apoyo aprobada como prioridad secundaria, pero el paquete actual no tiene fuentes oficiales registradas para ella. Por tanto, en esta versión documental no se define su temario. La condición formal de no crear nodos hasta incorporar fuentes figura como propuesta `SUB-03`, no como requisito aprobado.

## 4. Reglas editoriales y restricciones de gobernanza

Estas reglas fijan límites curriculares y editoriales para el trabajo del proyecto. No convierten automáticamente en requisitos aprobados las decisiones de producto relacionadas: el estado de cada requisito se conserva en `PRODUCT_SPEC.md`.

1. **Matiz obligatorio en Química orgánica (formular frente a identificar):**
   - Para **formular y nombrar**, el contenido se ciñe a `SRC-QUI-03`: hidrocarburos alifáticos, solo benceno en aromáticos y compuestos con un solo grupo funcional de la tabla oficial (con posibles enlaces C–C múltiples); IUPAC 2021 recomendada y 1979/1993 aceptadas.
   - Para **identificar grupos funcionales y analizar isomería sobre estructuras proporcionadas**, pueden usarse moléculas multifuncionales reales con estructura dada (aspirina, paracetamol, eugenol e isoeugenol, ácido salicílico, monómeros poliméricos, glúcidos cíclicos o ácido 3-hidroxibutanoico), sin convertir los ejemplos en una lista curricular exhaustiva.
   - En **reactividad**, solo se entrena el reconocimiento del tipo de reacción a partir de una reacción dada; no se piden productos ni que se deduzca una reacción para unos reactivos.
2. **Uso disciplinado de `SRC-QUI-05`:** ilustra el enfoque y el nivel orientativo en enlace y orgánica, pero nunca define alcance, funciona como lista exhaustiva ni contradice las exclusiones de `SRC-QUI-01`. Sus soluciones pueden mostrar solo ideas básicas; los modelos de respuesta del proyecto se redactan completos y rigurosos.
3. **Uso disciplinado de los exámenes de 2026:**
   - Sirven para diseñar tipología de ítems, integración entre bloques y rúbricas de autoevaluación.
   - No prueban por sí solos inclusión curricular en PAU 2027 ni modifican el alcance confirmado.
   - Los ítems de calibración pueden conservarse aunque estén fuera del alcance únicamente en el repositorio interno de QA/calibración. No se muestran a la estudiante, no se exponen mediante APIs de contenido y no se utilizan en el generador ni en sesiones ordinarias.
4. **Criterios observados en 2026 (calibración, sin confirmar para 2027):**
   - **Química:** verificación de formulación y unidades en cálculos; la penalización concreta por unidades sigue pendiente.
   - **Biología:** alertar contra explicaciones lamarckianas; comparar rendimientos energéticos en respiración y fermentación; exigir precisión terminológica y localización subcelular; mostrar procedimiento y unidades en micrografías. Son pautas de rúbrica observadas, no reglas automáticas confirmadas para 2027.
5. **Contenido producido y validado antes de publicarse:** la aplicación no genera contenido con IA en producción. Las respuestas abiertas se autoevalúan con rúbrica y no se corrigen automáticamente como texto libre.
6. **Clasificación y publicación:** `verification_status` es una clasificación curricular, no una certificación de metadatos ni una autorización de publicación. La propuesta de mostrar ese estado a la estudiante está registrada como `CUR-01` y sigue siendo propuesta. Las reglas `EXCLUDED_2027` solo se conservan como referencias internas de QA/calibración; los ejercicios de reglas `PENDING_VERIFICATION` quedan bloqueados de generación por defecto. El tratamiento de teoría, recursos y tarjetas pendientes continúa abierto en `PRODUCT_SPEC.md` (`O-05`).
7. **Dificultad de procedimientos transversales de Biología:** los procedimientos están confirmados; la fuente no delimita el nivel. `basic` se usa como tope conservador interno mientras no exista evidencia que justifique un nivel superior. No se presenta como límite oficial.
8. **La ausencia no es exclusión:** solo se asigna `EXCLUDED_2027` cuando la fuente contiene una exclusión expresa, sustentada por cita literal y localizador verificable. Una formulación positiva («solo se pide…») no basta sin comprobar el contexto y registrar el pasaje exacto. Las reglas cuya exclusión aún no esté demostrada permanecen `PENDING_VERIFICATION`.

## 5. Exclusiones de esta fase y riesgos abiertos

### Qué NO incluye esta fase

- No se redactan apuntes ni unidades didácticas.
- No se generan bancos de preguntas, simulacros ni tarjetas de repaso.
- No se implementa código ni interfaz: esta fase produce la especificación documental, de producto y técnica.

### Riesgos y dependencias abiertas

| Riesgo / dependencia | Impacto | Mitigación prevista |
|---|---|---|
| Reglas de Química heredadas sin localizador en `SRC-QUI-01`. | Medio en la teoría de Química. | Asignar página y apartado a cada regla; degradar a `PENDING_VERIFICATION` las que no puedan localizarse. |
| Detalle de Biología apoyado en orientaciones de 2025 no exhaustivas y temas vistos solo en exámenes de 2026. | Medio en la producción de Biología. | Mantener `REFERENCE_2025`; localizar cada tema en `SRC-BIO-01`; mantener pendientes los temas sin localizador. |
| Nivel de dificultad no acotado en pedigrís, claves y otros procedimientos. | Medio en práctica. | Tope `basic` por defecto como política interna conservadora; elevarlo solo con evidencia y decisión registrada. |
| Cálculo de solubilidad desde `Kps`, tabla de datos, penalización por unidades, uso de SO₂ en RPECV, hibridación, Nilón-6 y PHA. | Medio en detalle de Química. | Mantener las reglas afectadas pendientes o restringidas; no generar ítems que dependan de ellas hasta resolverlas. |
| Esquema metabólico de la UB sin inspeccionar. | Medio en metabolismo. | No cerrar un listado de intermediarios hasta inspeccionar el recurso. |
| Flujo de producción de contenido sin definir (no hay IA en producción). | Alto en calendario. | Definir quién redacta, valida y publica teoría, tarjetas y ejercicios antes de la primera versión útil (`O-07`). |
| Alcance de la primera versión útil sin decidir. | Medio en planificación. | Resolver `O-02` antes de comprometer el calendario de desarrollo. |
| Licencia de reutilización de textos y figuras de exámenes oficiales. | Medio en contenido. | Comprobar condiciones antes de reproducir material (`O-10`). |
| Metadatos de fuentes y localizadores incompletos. | Alto para la validación. | Completar `accessed_on`, URL, paginación y `EvidenceLink.source_locator`; las reglas dependientes no superan V-S1 hasta entonces. |

## 6. Checklist de validación del Brief

- [x] Objetivos y principios de trazabilidad definidos y separados de los estados curriculares.
- [x] Alcance de Química PAU 2027 actualizado con `SRC-QUI-01` y ficha de examen `SRC-QUI-02`.
- [x] Regla de formular frente a identificar fijada como norma editorial, con reactividad limitada a reconocer el tipo de reacción.
- [x] Ficha oficial de Biología incorporada como fuente independiente (`SRC-BIO-07`), con siete bloques y procedimientos transversales.
- [x] Exámenes de 2026 incorporados como calibración, sin modificar el alcance.
- [x] Requisitos de producto recuperados en `PRODUCT_SPEC.md` y plan técnico derivado de él.
- [ ] Localizadores de las reglas de Química heredadas.
- [ ] Localización del detalle de Biología en `SRC-BIO-01` e inspección del esquema `SRC-BIO-03`.
- [ ] Resolución de los pendientes curriculares y de formato de `TEMARI_OFICIAL.md` §9.
- [ ] Decisiones abiertas de `PRODUCT_SPEC.md` §18 (alcance de primera versión, flujo de producción, modo offline y publicación general de pendientes).
- [ ] Completar metadatos de fuente y fechas reales de acceso; no inventarlas.
