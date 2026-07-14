# Validación del contenido

## Resultado estructural

- Total de mensajes: **200**.
- Numeración: **continua del 1 al 200**.
- Números duplicados: **ninguno**.
- Mensajes sin texto original: **ninguno**.
- Mensajes sin texto revisado: **ninguno**.
- Mensajes sin reflexión: **ninguno**.
- Mensajes sin tema principal: **ninguno**.

## Conservación de la fuente de datos

El archivo `data/mensajes.js` de la versión 2 conserva exactamente el mismo contenido estructurado de la versión anterior.

SHA-256 del archivo:

```text
25de1750f1f810ce4e82130ad357ce3f26de0c384807b9ec9eff765a26d4c846
```

Cada registro mantiene internamente:

- `textoOriginal`;
- `textoRevisado`;
- `estadoValidacion`;
- `observacionEditorial`;
- `preguntaReflexion`;
- tema principal y temas secundarios;
- palabras clave;
- número original;
- fuente.

## Criterio aplicado

La versión 2 modifica la experiencia de uso, la navegación y la apariencia, pero no altera el archivo con los 200 mensajes.
