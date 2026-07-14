# Vida Feliz — Un mensaje para cada día

Versión 2.0.0 desarrollada con HTML5, CSS3 y JavaScript puro. No requiere React, Vite, Node.js, npm ni compilación.

## Abrir la aplicación

1. Descomprime la carpeta completa.
2. Abre `index.html` con Chrome, Edge, Firefox o Safari.
3. Conserva juntos `index.html`, `styles.css`, `app.js`, la carpeta `data` y la carpeta `icons`.

La aplicación puede revisarse localmente con doble clic sobre `index.html`.

## Estructura

```text
vida-feliz-html-v2/
├── index.html
├── styles.css
├── app.js
├── data/
│   └── mensajes.js
├── manifest.webmanifest
├── service-worker.js
├── offline.html
├── icons/
├── README.md
├── VALIDACION_CONTENIDO.md
├── RESULTADO_PRUEBAS.md
└── RESUMEN_CAMBIOS.md
```

## Funciones principales

- Mensaje diario determinístico, con ciclo de 200 días.
- Consulta por 12 temas espirituales.
- Búsqueda por palabra, frase, número o tema.
- Favoritos guardados en el dispositivo.
- Lectura en voz alta con selección de voz y velocidad.
- Cinco ambientes visuales.
- Tres tamaños de texto con cambio inmediato.
- Modo «Lectura serena».
- Compartir mediante Web Share API o copiar al portapapeles.
- Diseño adaptable a computador, tableta y celular.
- Preparación técnica para funcionamiento sin conexión mediante Service Worker.

## Almacenamiento

Los favoritos, el historial de lectura y las preferencias se guardan mediante `localStorage`. No existen cuentas, analítica, publicidad ni envío de información a servidores.

## PWA y modo sin conexión

El manifiesto, los iconos y el Service Worker permanecen configurados. La activación del modo sin conexión requiere publicar la carpeta mediante HTTPS o ejecutarla desde `localhost`. Esta condición corresponde a las reglas de seguridad de los navegadores.
