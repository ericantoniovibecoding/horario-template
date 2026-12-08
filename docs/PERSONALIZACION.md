# Personalización

## Zona horaria

En `data/schedule.js`, usa `timezone: "auto"` para detectar la zona del navegador, sin GPS:

```js
Intl.DateTimeFormat().resolvedOptions().timeZone
```

También puedes elegir otra zona horaria, como `Europe/Madrid`, `America/Mexico_City` o `Asia/Tokyo`.

## Archivos

| Archivo | Qué editar |
| --- | --- |
| `assets/css/styles.css` | Diseño y colores |
| `assets/logo/` | Iconos |
| HTML y manifiesto PWA | Nombre |
| `sw.js` | Versión de caché |

Al cambiar la caché, actualiza también las referencias de versión.

[Volver](../README.md)
