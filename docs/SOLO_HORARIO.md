# Usar solo el horario

Si vas a utilizar el proyecto para tus clases, no necesitas tener el blog ni los tutoriales en tu web. Puedes hacer que el horario sea la página principal de tu copia privada. No cambies la plantilla pública.

## 1. Abrir el horario directamente

Si prefieres no tocar archivos, guarda la dirección de tu web terminada en `/demo.html` como favorito. El horario se abrirá directamente, aunque la documentación seguirá existiendo en la raíz y aparecerá un enlace para volver a ella.

![Horario con clase en curso](capturas/02-dia.png)

## 2. Quitar la documentación

Para dejar únicamente la aplicación, abre tu copia del repositorio y sigue este orden:

- Borra el `index.html` original (es la portada del blog).
- Renombra `demo.html` a `index.html`.
- En el nuevo `index.html`, elimina el enlace `← Documentación` y el texto `DEMO · HORARIO FICTICIO` de la barra superior.
- En `calendar.html`, cambia `href="./demo.html"` por `href="./index.html"` y elimina el texto `DEMO · FECHAS FICTICIAS`.

Ya puedes borrar las carpetas `docs/`, `.github/workflows/` y `scripts/`, además de `src/docs.js` y `assets/css/docs.css`. Si quieres conservar las guías para consultarlas, guárdalas fuera de los archivos que publiques.

Conserva `LICENSE` y un README sencillo si quieres documentar tu copia. El README no se muestra como página principal cuando existe el nuevo `index.html`.

## 3. Archivos necesarios

La aplicación puede quedar así:

```text
mi-horario/
├── index.html
├── calendar.html
├── assets/
│   ├── css/styles.css
│   └── logo/terminal.svg
├── data/
│   ├── schedule.js
│   └── calendar.js
├── src/
│   ├── app.js
│   ├── calendar.js
│   ├── rest.js
│   └── timezone.js
├── pwa/manifest.webmanifest
├── sw.js
└── LICENSE
```

Con esos archivos conservas el reloj, las vistas de día y semana, el calendario, las zonas horarias, el reposo y los atajos. Puedes conservar los tests fuera de los archivos publicados; la prueba del blog en `tests/template.test.js` necesita `src/docs.js`, así que ya no se puede ejecutar entera si lo eliminas.

## 4. Adaptar la PWA

En `pwa/manifest.webmanifest`, sustituye los campos que apuntaban a la demostración:

```json
"id": "../",
"start_url": "../",
"scope": "../"
```

Es un fragmento del manifiesto: conserva los demás campos. Puedes cambiar también su nombre y descripción.

En `sw.js`, reemplaza el array `FILES` por los recursos que siguen existiendo:

```js
const FILES = [
  "./", "./index.html", "./calendar.html",
  "./assets/css/styles.css",
  "./assets/logo/terminal.svg",
  "./data/schedule.js", "./data/calendar.js",
  "./src/app.js", "./src/calendar.js",
  "./src/rest.js", "./src/timezone.js",
  "./pwa/manifest.webmanifest"
];
```

Busca también la línea `const page=` dentro de la gestión de navegación sin conexión. Sustituye solo esa declaración por esta:

```js
const page = /\/calendar(?:\.html)?\/?$/.test(path)
  ? './calendar.html'
  : path.endsWith('/') || path.endsWith('/index.html')
    ? './index.html' : null;
```

No borres el resto del código de `sw.js`. Si dejas archivos eliminados en la lista, la instalación de la caché puede fallar. Cambia la versión `template-5` por otra nueva, por ejemplo `personal-1`, en los dos HTML y en el service worker (tanto el nombre de caché como las referencias de versión). Conserva el prefijo `horario-template-` en el nombre de caché, o ajusta también el filtro de limpieza de cachés antiguas.

Si ya habías instalado la demostración como PWA, desinstálala y vuelve a instalar el horario personal: su dirección de inicio ha cambiado.

## 5. Quitar la simulación (opcional)

Si no necesitas el modo de prueba, elimina del nuevo `index.html` el botón con id `simulation-button`, el aviso `simulation-notice`, el diálogo completo `simulation-dialog` y el indicador `rest-simulation` del reposo. El código comprueba si existen estos elementos antes de utilizarlos, por lo que no es necesario borrar la lógica de simulación de JavaScript.

Los atajos normales seguirán funcionando. Consulta [Controles](CONTROLES.md) para personalizarlos.

## 6. Publicar

Prueba primero la raíz en localhost. Abre el calendario, cambia de día y comprueba el reposo. Si utilizas Vercel, sigue la guía [Horario privado con Vercel](VERCEL.md) y despliega la rama con estos cambios.

Al entrar al dominio se abrirá el horario, sin pasar por la documentación. Mantén activada la protección del despliegue si contiene datos reales.

[Volver](../README.md)
