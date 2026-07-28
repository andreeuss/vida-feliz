# Seguridad y privacidad

## Resultado

No se detectaron scripts externos, `eval`, `new Function`, mixed content, analítica, rastreadores, cookies publicitarias, cuentas, autenticación ni envío de datos personales.

La aplicación es estática. Favoritos, historial, apariencia, tamaño, voz y velocidad permanecen en `localStorage`; las imágenes consultadas pueden permanecer en Cache Storage. No usa IndexedDB.

## Controles v4.1

- CSP por meta limitada al mismo origen, datos/imágenes locales y necesidades de estilos estáticos.
- IDs de Instante validados con lista/formato controlados.
- hash decodificado de forma segura; entradas inválidas van a no encontrado.
- campos internos no se copian al DTO público.
- metadatos doctrinales no verificados se devuelven como `null`.
- temas públicos solo desde registros `Aprobado`.
- favoritos aceptan únicamente `vida-feliz` e `instante-espirita`.
- favoritos persistidos reducidos a `type`, `id` y `savedAt`.
- errores o JSON corrupto se sanean o recuperan desde respaldo.
- el Service Worker solo borra cachés con prefijo propio.
- no se solicitan permisos de cámara, ubicación, micrófono, notificaciones ni contactos.

## Riesgo residual

El renderizado usa plantillas con `innerHTML`. Los datos locales interpolados pasan por escape y las rutas/acciones usan listas controladas, por lo que no se identificó una vía XSS explotable en el alcance auditado. Una evolución futura con contenido remoto debería sustituir interpolaciones por construcción DOM o sanitización estricta.

La CSP incluye `'unsafe-inline'` para estilos porque la interfaz conserva atributos `style` controlados por código. No habilita scripts externos ni `unsafe-eval`.

## Retención

El usuario puede borrar historial y favoritos desde Más. Borrar datos del sitio desde el navegador elimina también preferencias y cachés. El proceso de actualización del Service Worker no borra `localStorage` ni IndexedDB.
