# Vida Feliz PWA v4.1 Final

Aplicación web progresiva estática con dos colecciones:

1. **Vida Feliz:** 200 mensajes con reflexiones, atribución, voz, favoritos y lectura serena.
2. **Instante espírita:** 263 imágenes, galería progresiva, favoritos, compartido JPEG temporal y selección destacada cada tres días.

## Configuración oficial

- Fecha base: `2026-07-28`
- Intervalo: 3 días civiles
- Zona horaria: `America/Bogota`
- Catálogo: `instantes-v1`

## Clasificación temática

La matriz temática contiene 263 registros: 109 aprobados, 107 propuestos, 44 pendientes y 3 observados. Solo los aprobados alimentan filtros y búsquedas públicas.

## Validación local

```bash
npm run validate
npm run validate:production
py -m http.server 8080
```

Abre `http://localhost:8080`. Node se utiliza únicamente para pruebas; la PWA funciona como sitio estático.

## Publicación

Consulta `INSTRUCCIONES_PUBLICACION_GITHUB_FINAL.md`. El contenido de esta carpeta debe reemplazar la versión anterior en la raíz del repositorio `andreeuss/vida-feliz`.
