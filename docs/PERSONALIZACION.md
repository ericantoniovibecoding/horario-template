# Personalización

Puedes adaptar el nombre, los colores y la zona horaria sin cambiar la lógica del horario. Los pasos de esta guía sirven para editar el código a mano; en [Prompts de referencia](IA.md) encontrarás los equivalentes para ChatGPT.

## 1. Zona horaria

Para empezar, abre data/schedule.js y busca timezone con Ctrl + F. No tienes que modificar nada más si solo quieres cambiar la zona inicial.

En `data/schedule.js`, deja `timezone: "auto"` para utilizar la zona configurada en el navegador. No se solicita acceso al GPS.

```js
timezone: "auto",
```

También puedes establecer una zona concreta, por ejemplo `Europe/Madrid` o `America/Mexico_City`. Utiliza un identificador de zona horaria válido, no una diferencia fija de horas: así se tienen en cuenta los cambios de hora.

Desde la barra superior del horario puedes elegir otra zona. La preferencia se guarda en el navegador, de modo que puede tener prioridad sobre lo que cambies en el archivo. Selecciona Automática para utilizar de nuevo la zona horaria del navegador. Si quieres que nadie pueda cambiar esa zona desde la pantalla, sigue el apartado siguiente.

![Selector de zona horaria con una zona manual seleccionada](capturas/06-zona.png)

### Dejar una sola zona horaria y quitar el selector

Si siempre vas a utilizar el horario en la misma zona, no necesitas tener toda la lista de ciudades en pantalla. Estos cambios se hacen en tu copia personal, no en la demostración pública.

**1. Elige la zona.** En `data/schedule.js`, sustituye la propiedad `"timezone": "auto"` por el identificador de tu zona. Por ejemplo:

```js
"timezone": "Atlantic/Canary",
```

Para la España peninsular utiliza `Europe/Madrid`; para Ciudad de México, `America/Mexico_City`. Si quieres que la hora siga automáticamente la del dispositivo, conserva `"auto"`.

**2. Evita que una preferencia anterior cambie esa zona.** En `src/timezone.js`, busca esta declaración:

```js
const selectedZone=resolveZone(typeof SCHEDULE!=='undefined'?SCHEDULE.timezone:'auto',readZonePreference(),detectedZone);
```

Sustitúyela por:

```js
const selectedZone=resolveZone(
  typeof SCHEDULE!=='undefined'?SCHEDULE.timezone:'auto',
  null,
  detectedZone
);
```

El valor `null` hace que se ignore la zona guardada anteriormente en el navegador. Así se utiliza la zona configurada en el archivo de datos, o la detección automática si has elegido `auto`. No borres el archivo `src/timezone.js`: el horario, el calendario y el modo reposo siguen necesitando la zona seleccionada.

**3. Elimina el desplegable.** En `index.html` y `calendar.html`, busca `zone-control` y elimina su bloque completo (puede estar escrito en una sola línea en el archivo):

```html
<div class="zone-control">
  <label for="timezone-select">
    Zona horaria
  </label>
  <select id="timezone-select"
    aria-label="Zona horaria"></select>
</div>
```

En el horario personal, si la barra superior queda vacía, puedes borrar también su contenedor `<div class="demo-topbar"></div>`. En el calendario conserva el enlace de vuelta al horario.

Si prefieres que se vea el nombre de la zona sin poder cambiarla, sustituye el bloque del selector por un texto fijo en ambos HTML, por ejemplo:

```html
<span>Hora de Canarias</span>
```

Usa el nombre que corresponda a tu configuración. Si eliges `auto`, es mejor escribir «Hora local».

**4. Comprueba el resultado.** Guarda los archivos, actualiza la versión de caché siguiendo el apartado de PWA y recarga el horario. Comprueba que coinciden la hora, la fecha y las cuentas atrás del horario, el calendario y el reposo. No hace falta modificar `src/app.js` ni cambiar la hora del ordenador.

## 2. Cambiar el diseño

En el ZIP personal, `assets/css/styles.css` controla el horario y el calendario. El tema CMD utiliza fondo negro, texto monoespaciado y paneles rectos. Para personalizar sus colores, añade tus ajustes al final del archivo.

```css
:root {
  --bg: #080808;
  --panel: #101010;
  --ink: #e7e7e7;
  --muted: #a7a7a7;
}
```

Estos son los colores del tema CMD actual. La barra de progreso del horario y la del reposo son líneas continuas de 5 px, con fondo #252525 y relleno #d3d3d3. Si quieres cambiar su color, modifica las reglas de `.track`, `#bar`, `.rest-track` y `#rest-bar`.

La demo pública utiliza hojas de estilo independientes para el horario y el calendario. En el ZIP personal no hay CSS de la documentación.

![Aspecto de la plantilla de horario con estilo CMD](capturas/02-dia.png)

## 3. Nombre, iconos y PWA

Si quieres que aparezca tu propio nombre para el horario, abre `index.html` y utiliza Ctrl + F para buscar Horario CMD. Cambia el título visible y el texto de la etiqueta `title`. Haz lo mismo en `calendar.html` para mantener los nombres relacionados. En la demostración pública, el horario se llama `demo.html`.

| Archivo | Qué editar |
| --- | --- |
| `assets/logo/terminal.svg` | Icono |
| `pwa/manifest.webmanifest` | Nombre de la aplicación instalada |
| `sw.js` | Versión de caché y archivos sin conexión |

Si cambias archivos, incrementa la versión actual (por ejemplo, de `personal-4` a `personal-5`) en los dos HTML y en `sw.js`, tanto en el nombre de caché como en las referencias `?v=...`. Mantén el prefijo `horario-personal-` para que se limpien las cachés antiguas. Recarga la página para comprobar los cambios.

## Si no aparece un cambio

Comprueba que has guardado el archivo y que estás abriendo la copia correcta. En una web publicada, revisa que el último despliegue haya terminado. Prueba Ctrl + F5 o una ventana privada para descartar una versión antigua en caché.

Si compartes el ordenador, recuerda que la PWA puede guardar archivos del horario para usarlos sin conexión. No instales una copia con datos personales en un dispositivo compartido; borra sus datos del navegador si dejas de utilizarlo.

[Volver](../README.md)
