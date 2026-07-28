# Archivos para reemplazar en GitHub

Reemplaza el contenido actual del repositorio `andreeuss/vida-feliz` con **todo el contenido interno** de este paquete. Conserva únicamente la carpeta oculta `.git` en la copia local clonada.

| Archivo o carpeta | Acción | Motivo |
|---|---|---|
| `index.html` | Reemplazar | Entrada de Vida Feliz v4.1 Final. |
| `app.js` | Reemplazar | Ciclo de tres días, filtros temáticos y compartido optimizado. |
| `styles.css` | Reemplazar | Estilos vigentes de la versión final. |
| `service-worker.js` | Reemplazar | Cachés versionados para la publicación final. |
| `manifest.webmanifest` | Reemplazar | Metadatos de instalación PWA. |
| `offline.html` | Reemplazar | Respuesta sin conexión. |
| `data/` | Reemplazar | Mensajes, catálogo, fecha oficial, índice y clasificación temática. |
| `assets/` | Agregar o reemplazar | 263 imágenes completas y 263 miniaturas. |
| `icons/` | Reemplazar | Iconos normal y maskable. |
| `.nojekyll` | Conservar o agregar | Compatibilidad con GitHub Pages. |
| Archivos antiguos no presentes en este paquete | Eliminar | Evitar restos de la versión 3.0. |

`index.html`, `assets`, `data` e `icons` deben quedar directamente en la raíz. No subas el ZIP como archivo y no crees una carpeta contenedora adicional. Mantén GitHub Pages en `main` y `/(root)`.
