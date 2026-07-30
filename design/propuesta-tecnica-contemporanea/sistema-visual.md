# Sistema visual — Portfolio técnico contemporáneo

Estado: propuesta visual en revisión. No implementada ni bloqueada.

Fuente exclusiva de contenido: `informacion.md`.

## Dirección

Portfolio técnico contemporáneo, limpio y orientado a producto digital. La interfaz comunica desarrollo frontend y full stack mediante proyectos reales, capturas grandes, jerarquía clara y detalles técnicos breves. El fondo es principalmente claro; el azul profundo se reserva para diferenciar proyectos técnicos.

## Tipografías

- **Geist Sans:** interfaz, navegación, cuerpo, botones y títulos principales.
- **Bricolage Grotesque:** algunos nombres de proyectos y títulos seleccionados. No se usa en párrafos ni controles.
- **IBM Plex Mono:** etiquetas técnicas pequeñas, categorías y tecnologías.
- Escala desktop orientativa: hero 56–64 px; título de sección 40–48 px; proyecto 28–36 px; cuerpo 17–18 px; etiqueta 12–13 px.
- Escala mobile orientativa: hero 34–40 px; título de sección 28–32 px; proyecto 22–26 px; cuerpo 16–17 px; etiqueta 12 px.

## Paleta

| Uso | Color |
| --- | --- |
| Fondo principal | `#F8F9FA` |
| Superficie secundaria | `#EDF1F4` |
| Texto principal | `#15222C` |
| Azul profundo | `#0D263A` |
| Acento principal | `#0E9F9A` |
| Coral puntual | `#F05A47` |
| Borde neutro | `#D9E0E5` |
| Blanco | `#FFFFFF` |

Distribución orientativa: 80–85 % superficies claras, 10–15 % azul profundo y menos del 5 % reservado para acentos. El coral no compite con el teal y se limita a estados o detalles excepcionales.

## Grilla, ancho y espaciado

- Ancho máximo de contenido: **1200 px**.
- Retícula desktop: 12 columnas.
- Gutter desktop: 32 px; tablet: 24 px; mobile: 20 px.
- Escala de espacio: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px.
- Separación de secciones: 120–144 px desktop; 88–104 px tablet; 64–80 px mobile.
- Separación entre casos destacados: 96–128 px desktop; 64–80 px mobile.
- Los layouts se resuelven con grilla y flujo normal. No dependen de posicionamiento absoluto para funcionar.

## Botones y enlaces

- Altura mínima: 48 px desktop y mobile.
- Radio: 8–10 px.
- Primario: fondo `#0D263A`, texto blanco; hover con desplazamiento máximo de 2 px y ajuste sutil hacia `#0E9F9A`.
- Secundario: enlace de texto con subrayado corto o flecha simple.
- El coral no se usa como color principal de todos los botones.
- Foco visible de alto contraste y objetivo táctil mínimo de 44 × 44 px.

## Tratamiento de imágenes

- Las capturas reales son el principal recurso visual.
- Sin overlays de color, mockups de dispositivos, logos flotantes ni marcos decorativos.
- Radio: 12–16 px desktop; 10–12 px mobile.
- Borde neutro de 1 px.
- Sombra muy suave sólo cuando una captura se superpone en el hero desktop.
- Andrea Duré funciona como captura dominante; Xeneize y Uruguai alternan composiciones sin repetir el mismo módulo.
- Mobile utiliza una captura legible a ancho completo por proyecto.
- Las capturas del concepto provienen de los sitios confirmados en `informacion.md`; no son placeholders.

## Navegación

- Header superior sticky, compacto y de fondo claro casi opaco.
- Altura orientativa: 68–72 px desktop; 60–64 px mobile.
- Desktop: Luca Saboredo o LS, Proyectos, Experiencia, Perfil, Formación, Contacto y GitHub.
- Mobile: LS y botón MENÚ. El menú se despliega en una capa simple, sin navegación lateral permanente.
- Un borde inferior discreto aparece al hacer scroll. No hay índices numéricos ni barras de progreso.

## Proyectos

- Los proyectos comerciales son el núcleo del recorrido.
- Andrea Duré, Xeneize Regalería y Uruguai usan composiciones diferentes con la captura ocupando más superficie que el texto.
- Contexto, problema, solución, participación, tecnologías, estado y enlaces se mantienen como texto HTML durante la implementación.
- Los proyectos técnicos se agrupan en una banda azul profunda limitada, con categorías claras: comercial, personal, académico o colaborativo.
- Los diagramas sólo se contemplan cuando explican una arquitectura o flujo real y verificable.

## Mobile

- Orden del hero: identidad, rol, presentación, CTA, enlaces y captura.
- Una columna, sin collages superpuestos.
- Detalles secundarios de casos mediante acordeones sencillos.
- Imágenes a ancho completo y títulos moderados.
- La sección técnica conserva contraste y lectura sin convertirse en una pantalla oscura extensa.

## Animaciones

- Entrada de secciones: opacidad y desplazamiento vertical de 8–12 px, 320–420 ms.
- Revelado de imágenes: máscara o clip discreto, 400–500 ms.
- Hover de captura: elevación máxima de 2 px o escala máxima de 1.01.
- Enlaces: subrayado o flecha con transición de 160–220 ms.
- Transición entre capturas desktop/mobile: 200–280 ms.
- No se controla, bloquea ni ralentiza el scroll.
- `prefers-reduced-motion` elimina desplazamientos, escalas y revelados; mantiene estados instantáneos y accesibles.

## Restricciones

No usar terminales falsas, código decorativo, cuadrículas técnicas visibles, líneas conectivas, navegación lateral, numeraciones permanentes, estética de plano, glassmorphism, gradientes violetas, fondos negros, logos flotantes, efectos 3D excesivos, métricas inventadas o contenido no respaldado por `informacion.md`.
