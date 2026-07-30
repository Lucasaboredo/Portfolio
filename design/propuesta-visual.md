# Propuesta visual — Portfolio de Luca Saboredo

Estado: propuesta para revisión. No implementada.

Fuente principal de contenido: `informacion.md`.

## Idea rectora

**Expediente de producto** presenta el portfolio como una bitácora editorial de productos reales. La narrativa se organiza alrededor de una secuencia verificable:

`problema → decisión → implementación → resultado funcional → aprendizaje`

La estética combina edición contemporánea y documentación técnica. Usa líneas de construcción, numeración marginal, jerarquía tipográfica y cambios de ritmo entre secciones. No usa la estética habitual de portfolio oscuro, terminal ficticia, bento grid, glassmorphism ni gradientes violetas.

## Láminas de referencia

1. `01-hero.png`
2. `02-proyectos-comerciales.png`
3. `03-proceso.png`
4. `04-proyectos-tecnicos.png`
5. `05-perfil-formacion.png`
6. `06-contacto.png`
7. `07-responsive-mobile.png`

Las seis primeras láminas definen el recorrido desktop. La séptima fija el comportamiento y la identidad en mobile.

## Sistema visual

### Paleta

| Token | Valor | Uso |
| --- | --- | --- |
| Papel | `#F2EFE7` | Fondo principal y superficies abiertas |
| Tinta | `#172126` | Texto principal, reglas y símbolos |
| Azul técnico | `#24577A` | Navegación activa, bandas y enlaces |
| Rojo señal | `#E34B32` | Acción primaria y momentos de énfasis |
| Línea mineral | `#CBC5B8` | Divisores y guías |
| Blanco | `#FFFFFF` | Texto sobre azul y contraste puntual |

Los colores son planos. No se usan gradientes, resplandores ni transparencias decorativas.

### Tipografía

- Titulares: Instrument Serif o una serif editorial equivalente, con contraste marcado y composición compacta.
- Texto y navegación: Instrument Sans.
- Metadatos, tecnologías y etapas: IBM Plex Mono.
- Titular hero desktop: escala fluida aproximada de 72–104 px.
- Titular de sección desktop: 52–68 px.
- Titular mobile: 44–56 px según longitud.
- Texto base: 18–20 px desktop; 16–18 px mobile.
- Metadatos: 12–14 px, siempre legibles.

### Geometría y composición

- Retícula desktop de 12 columnas con márgenes amplios.
- Flujo mobile de una columna.
- Radios mínimos: 0–4 px. Los botones no son píldoras.
- Sombras casi inexistentes; la jerarquía se construye con color, escala, reglas y espacio.
- Separación mediante líneas finas y bandas abiertas, no mediante tarjetas repetitivas.
- Iconos lineales de trazo uniforme, geométricos y con `currentColor` durante la implementación.
- Monograma `LS` tipográfico y austero.

## Estructura

### 01 — Inicio

- Encabezado simple: `LS`, Proyectos, Proceso, Perfil y Contacto.
- Titular: “Del problema real al producto publicado.”
- Presentación breve basada en `informacion.md`.
- CTA primario: “VER PROYECTOS”.
- CTA obligatorio: “VER MI GITHUB”.
- Diagrama abierto: Problema, Decisión, Implementación y Producto.
- Anticipo visible de la siguiente sección.

### 02 — Proyectos comerciales

- Andrea Duré Inmobiliaria como caso principal.
- Xeneize Regalería como banda contrastante.
- Uruguai como caso editorial compacto.
- Las capturas dibujadas en la propuesta son reservas de espacio. Durante la implementación se reemplazan por capturas reales verificadas.
- Cada caso comunica problema, contribución, tecnologías y enlace sin métricas ni resultados inventados.

### 03 — Proceso

- Secuencia abierta de cinco etapas: Entender, Revisar, Implementar, Validar y Documentar.
- Una línea técnica conecta todo el recorrido.
- La etapa Implementar usa la banda roja como cambio de ritmo.
- Cita principal: “Un producto no termina cuando el código funciona.”

### 04 — Proyectos técnicos

- Web Sentinel funciona como proyecto destacado y explica su flujo sin una terminal falsa.
- SentinelFIM, Sistema de Eventos Bancarios, Know A Human y Mate Único forman un índice interactivo.
- El índice usa filas, no tarjetas.
- El estado activo cambia el esquema técnico mostrado sin inventar salidas o métricas.

### 05 — Perfil, experiencia y formación

- Presentación profesional.
- Experiencia en desarrollo freelance y producción/edición audiovisual.
- Formación en UADER y título intermedio.
- Cursos de 2023, 2024 y 2025 sobre una línea temporal real.
- Tecnologías agrupadas por contexto de uso: Interfaz, Servicios, Datos, Infraestructura y Seguridad.
- No hay logos, barras de habilidad, porcentajes ni niveles arbitrarios.

### 06 — Contacto

- Cierre con fondo azul técnico y un único riel rojo.
- Correo profesional y GitHub como acciones principales.
- Sin teléfono, formulario, LinkedIn inventado ni estado de disponibilidad no confirmado.
- Footer en papel con navegación y regreso al inicio.

## Interacciones

- La navegación fija marca la sección actual con una regla breve.
- Una línea de proceso se dibuja progresivamente con el scroll.
- Los casos comerciales revelan problema, decisión y resultado funcional sin ocultar información esencial.
- Los proyectos técnicos cambian la vista esquemática al recibir hover, foco o toque.
- Los enlaces extienden su flecha o subrayado entre 2 y 4 px.
- Las entradas de sección combinan opacidad y desplazamiento vertical corto.
- Las capturas de proyectos tienen un desplazamiento máximo de 3 px; no usan tilt 3D.
- `prefers-reduced-motion` elimina trazados animados y desplazamientos, conservando estados visibles.

## Responsive

- La barra lateral numerada se transforma en una regla de progreso superior.
- La navegación pasa a menú compacto.
- El hero conserva el titular como foco y apila los CTA.
- Los casos se vuelven secuenciales; ninguna interacción depende sólo de hover.
- El índice técnico se convierte en una lista con selección por toque.
- La matriz de tecnologías funciona como acordeón de líneas abiertas, no como tarjetas.
- Contacto mantiene email, GitHub y ubicación visibles sin scroll horizontal.
- Objetivo mínimo de toque: 44 × 44 px.

## Restricciones de contenido

- No inventar clientes, empresas, fechas, métricas, usuarios, facturación, testimonios, resultados o tecnologías.
- No afirmar seniority, especialización o expertise no documentados.
- Distinguir proyectos comerciales, académicos, personales y colaborativos.
- No publicar el teléfono.
- Usar capturas reales al implementar los proyectos publicados.
- Verificar README y código antes de ampliar proyectos secundarios.

## Criterio de aprobación

Si se aprueba esta propuesta, estas láminas y este documento pasan a ser la especificación visual activa. La implementación deberá mantener estructura, copy, jerarquía, paleta, tipografía, geometría, ritmo, interacciones y comportamiento responsive sin reinterpretaciones.
