# Personalización

Puedes adaptar el nombre, los colores y la zona horaria sin cambiar la lógica del horario.

## 1. Zona horaria

En `data/schedule.js`, deja `timezone: "auto"` para utilizar la zona configurada en el navegador. No se solicita acceso al GPS.

```js
timezone: "auto",
```

También puedes establecer una zona concreta, por ejemplo `Europe/Madrid` o `America/Mexico_City`. Utiliza un identificador de zona horaria válido, no una diferencia fija de horas: así se tienen en cuenta los cambios de hora.

Desde la barra superior del horario puedes elegir otra zona. La preferencia se guarda en el navegador. Selecciona Automática para volver a la detección local.

![Selector de zona horaria con una zona manual seleccionada](capturas/06-zona.png)

## 2. Cambiar el diseño

El archivo `assets/css/styles.css` controla el horario y el calendario. En él encontrarás variables de color y las reglas de las tarjetas, los botones y las franjas.

```css
:root {
  --bg: #080808;
  --ink: #e7e7e7;
  --muted: #a7a7a7;
}
```

Puedes editar estas variables o añadir tus propias reglas al final del archivo. En el ZIP personal no hay CSS del blog.

![Aspecto de la plantilla de horario con estilo CMD](capturas/02-dia.png)

## 3. Nombre, iconos y PWA

Cambia el título visible y la etiqueta `title` de `index.html` y `calendar.html` en tu copia personal. En la demostración pública, el horario se llama `demo.html`.

| Archivo | Qué editar |
| --- | --- |
| `assets/logo/terminal.svg` | Icono |
| `pwa/manifest.webmanifest` | Nombre de la aplicación instalada |
| `sw.js` | Versión de caché y archivos sin conexión |

Al cambiar recursos, actualiza la versión de caché y las referencias `?v=...` de los HTML. En el ZIP personal la versión inicial es `personal-1`; puedes pasarla a `personal-2` sin cambiar el prefijo del nombre de caché. Recarga la página para comprobar los cambios.

## Si no aparece un cambio

Comprueba que has guardado el archivo y que estás abriendo la copia correcta. En una web publicada, revisa que el último despliegue haya terminado. Prueba Ctrl + F5 o una ventana privada para descartar una versión antigua en caché.

Si compartes el ordenador, recuerda que la PWA puede guardar archivos del horario para usarlos sin conexión. No instales una copia con datos personales en un dispositivo compartido; borra sus datos del navegador si dejas de utilizarlo.

[Volver](../README.md)
