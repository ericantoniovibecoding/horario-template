# Personalización

> Guía inicial. Las opciones descritas forman parte de la plantilla prevista.

La plantilla está pensada para poder modificarla sin tener que rehacer toda la aplicación.

## Zona horaria

Por defecto, el horario utilizará la zona horaria configurada en el navegador.

La aplicación obtendrá esta información mediante JavaScript:

```javascript
Intl.DateTimeFormat().resolvedOptions().timeZone
```

No necesita acceder al GPS ni solicitar permisos de ubicación.

También se podrá seleccionar manualmente otra zona horaria.

Algunos ejemplos:

- Atlantic/Canary
- Europe/Madrid
- Europe/London
- America/Mexico_City
- America/New_York
- America/Argentina/Buenos_Aires
- Asia/Tokyo

## Colores y diseño

El diseño de la aplicación se encontrará en `assets/css/styles.css`.

Desde ese archivo podrás cambiar los colores, la tipografía, las animaciones y el tamaño de los elementos.

## Nombre e iconos

Podrás cambiar el nombre de la aplicación en sus archivos HTML y en el manifiesto de la PWA.

Los iconos se encontrarán en `assets/logo`.

## Caché

Si modificas los recursos de la aplicación, recuerda actualizar la versión de la caché en `sw.js` y las referencias correspondientes a los archivos.

Esto permite que la PWA reciba los cambios de forma correcta.

[Volver a la documentación](../README.md)
