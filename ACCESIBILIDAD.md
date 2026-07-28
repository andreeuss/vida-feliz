# Accesibilidad

## Controles aprobados

- `lang="es"`, landmarks, encabezados y enlace de salto.
- nombres accesibles en botones, enlaces, imágenes, navegación, búsquedas y preferencias.
- foco visible y traslado al `h1` tras navegar.
- estados con `aria-pressed`, `aria-busy` y región `aria-live`.
- fallback alt: “Imagen de Instante espírita número {n}”.
- controles principales y segmentados de al menos 44 px.
- sin reflow horizontal a 320, 768 y 1280 px en las vistas muestreadas.
- modos oscuro/claro, tres tamaños de texto y reducción de movimiento.
- 40 combinaciones principales de texto/fondo verificadas con ratio ≥ 4,5:1.
- voz sin reproducción automática, con pausa, reanudación y detención.

## Foco y navegación

Al cambiar el hash, la aplicación conserva la posición de la ruta saliente, renderiza la nueva vista y enfoca el título principal sin forzar un salto adicional. La vista no encontrada tiene `h1`.

## Contenido visual

Las imágenes usan dimensiones declaradas, relación de aspecto conservada, carga diferida y texto alternativo no interpretativo. No se publican descripciones generadas automáticamente.

## Límites de la auditoría

No se ejecutaron:

- NVDA, JAWS, TalkBack o VoiceOver en dispositivo físico;
- recorrido exhaustivo solo con teclado en varios motores;
- zoom manual al 200 % en todos los estados;
- contraste de cada píxel resultante de gradientes/transparencias;
- auditoría formal completa de conformidad WCAG 2.2.

Estas pruebas deben completarse en el despliegue final; la aprobación documentada se limita a los aspectos aplicables y verificables del alcance.
