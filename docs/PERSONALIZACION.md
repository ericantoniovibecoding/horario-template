# Personalización

## Zona horaria

Detección automática del navegador, sin GPS:

```js
Intl.DateTimeFormat().resolvedOptions().timeZone
```

También se podrá elegir otra zona horaria, como `Europe/Madrid`, `America/Mexico_City` o `Asia/Tokyo`.

## Archivos previstos

| Archivo | Qué editar |
| --- | --- |
| `assets/css/styles.css` | Diseño y colores |
| `assets/logo/` | Iconos |
| HTML y manifiesto PWA | Nombre |
| `sw.js` | Versión de caché |

Al cambiar la caché, actualiza también las referencias de versión.

[Volver](../README.md)
