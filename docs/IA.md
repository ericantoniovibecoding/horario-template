# Prompts de referencia

Esta colección de prompts sirve para cambiar cualquier parte del horario con ChatGPT, tanto con un repositorio conectado como enviando el ZIP o archivos. Pide un cambio cada vez, revisa el resultado y prueba la aplicación antes de seguir. Para cambiar una asignatura basta con su archivo de datos. Si todavía no sabes cómo empezar, sigue [ChatGPT con GitHub](CHATGPT_GITHUB.md) o [ChatGPT sin conector](CHATGPT_ARCHIVOS.md).

## 1. Qué archivos enviar

Un prompt es simplemente el mensaje que escribes para explicar a ChatGPT lo que quieres. Copia uno de los ejemplos y cambia los textos entre corchetes por tus preferencias. Si tienes GitHub conectado, indica el repositorio privado; si trabajas sin conector, adjunta el ZIP o los archivos de la tabla. Pide solo los cambios que quieras realizar.

| Cambio | Archivos que necesita la IA |
| --- | --- |
| Asignaturas y horas | `data/schedule.js` y foto del horario |
| Vacaciones y eventos | `data/calendar.js` y foto del calendario completo del centro |
| Zona horaria | `data/schedule.js`, `src/timezone.js`; `index.html` y `calendar.html` si quieres quitar el selector |
| Nombre o diseño | `index.html`, `calendar.html`, `assets/css/styles.css`, manifiesto si cambia el nombre |
| Atajos | `src/app.js`, `src/calendar.js`, `src/rest.js` y HTML correspondiente |
| Reposo, cuentas atrás o simulación de la demo | `src/app.js`, `src/rest.js` o `src/calendar.js`, HTML y datos necesarios |
| Revisar todo | ZIP personal sin datos confidenciales, si tu modalidad permite abrirlo |

Usa los nombres de tu copia. El ZIP personal tiene `index.html`; la demostración pública tiene `demo.html`.

Antes de enviar el mensaje, adjunta dos fotos legibles: una de tu horario semanal, donde se vean los días, horas y asignaturas, y otra de tu calendario completo del centro, con todos los meses, festivos, vacaciones y la leyenda de colores. Si tiene varias páginas, adjunta todas las necesarias. Oculta nombres, identificadores, nombre del centro y otros datos que no hagan falta para configurar las clases y fechas. Si no puedes adjuntar las fotos, escribe los datos. No envíes credenciales, tokens ni claves.

## 2. Cambiar las clases

Adjunta `data/schedule.js` (o indica su ruta si usas GitHub) y una foto legible del horario. Si no puedes enviar imágenes, escribe una tabla con las clases.

```text
Adapta data/schedule.js a la foto de mi horario.
Lee todos los días, horas y asignaturas.
Conserva subjects, slots, activeDays y timezone.
Usa un código por asignatura, horas de 24 horas y REC
para el recreo. Deja null en las franjas sin clase.
Comprueba que no hay solapamientos ni códigos desconocidos.
No cambies los demás archivos. Devuelve el archivo completo.
Si un dato no está claro, pregúntame antes de inventarlo.

Mi horario:
(Enviar foto de tu horario)
```

![Vista semanal para comprobar las asignaturas](capturas/03-semana.png)

## 3. Adaptar el calendario

Adjunta `data/calendar.js` (o indica su ruta si usas GitHub) y una foto del calendario completo del centro. Deben verse todos los meses y la leyenda; incluye las demás páginas si las hay. Oculta los datos que identifiquen al centro o a otras personas.

```text
Actualiza data/calendar.js con las fechas de la foto.
Revisa todos los meses y la leyenda de colores.
Usa solo las fechas confirmadas.
Define sourceStart, sourceEnd, courseStart y courseEnd.
Registra vacaciones en breaks, festivos en holidays
y eventos académicos en events.
No inventes fechas ni suspendas clases por un evento
si el documento no lo indica.
Mantén el formato AAAA-MM-DD. Si una fecha o color
no se distingue bien, pregúntame antes de inventarlo.
Devuelve el archivo completo sin modificar el motor.

Fechas:
(Enviar foto de tu calendario completo del centro)
```

![Detalle de las vacaciones en el calendario](capturas/04-vacaciones.png)

## 4. Funciones y diseño

Adjunta los archivos correspondientes de la primera tabla o indica sus rutas si tienes el repositorio conectado. Puedes copiar estos prompts y adaptarlos.

### Zona horaria automática

```text
Configura el horario para detectar la zona horaria del
navegador sin pedir ubicación. Conserva la opción manual,
el cambio de fecha, la cuenta atrás y el modo reposo.
Revisa qué pasa al cambiar de día y de zona.
```

### Dejar una sola zona horaria

```text
Fija la zona horaria de mi copia personal a [zona IANA].
Elimina el selector de index.html y calendar.html.
Ignora la preferencia anterior guardada en el navegador.
Conserva el reloj, las cuentas atrás, el calendario,
el enlace de vuelta, el modo reposo y los atajos.
No elimines src/timezone.js. Actualiza la caché y prueba
que todas las pantallas usan la zona configurada.
```

Por ejemplo, sustituye el marcador por `Atlantic/Canary` o `Europe/Madrid`. Puedes seguir los pasos manuales en [Personalización](PERSONALIZACION.md).

### Atajos

```text
Añade un atajo para [acción] con la tecla [tecla].
Reutiliza shortcutAction y los eventos existentes.
No elimines las teclas anteriores. Ignora los campos
de texto, Ctrl, Alt, Meta y los diálogos abiertos.
No añadas una lista de atajos a la pantalla.
Indica los archivos cambiados y cómo probarlo.
```

### Diseño

```text
Cambia el diseño del horario a [describe el estilo].
Conserva la estructura, los identificadores de los botones
y todas las funciones. Adapta CSS a móvil y ordenador.
No cambies las asignaturas ni el calendario.
```

### Modo reposo

```text
Conserva el diseño CMD. En modo reposo muestra únicamente
la hora, la clase actual y su progreso, con inicio y fin.
Mantén el aviso, S/N y Escape. Usa el mismo reloj que
el horario y no dejes temporizadores activos al salir.
```

### Quitar simulación de una copia antigua

El ZIP actual ya no incluye la simulación. Este prompt sirve únicamente para versiones anteriores o copias de la demo pública.

```text
En mi copia personal, elimina el botón, el aviso y el
diálogo de simulación, y el indicador del modo reposo.
Conserva las zonas horarias, el calendario, el reloj real,
los atajos y la PWA. Revisa las referencias que queden.
No cambies las asignaturas ni las fechas.
```

### Revisar fallos

```text
Revisa el código del horario sin cambiar el diseño.
Comprueba el cambio de día y mes, las vacaciones,
la siguiente clase, la zona horaria, la caché y los atajos.
Primero explica los errores reproducibles.
Después propón cambios pequeños y pruebas para cada fallo.
No digas que has probado el navegador si solo has leído código.
```

## 5. Usar los prompts con GitHub

Si vas a modificar el proyecto muchas veces, sigue la guía [ChatGPT con GitHub](CHATGPT_GITHUB.md) para configurar la conexión. Si prefieres no conectarlo, usa [ChatGPT sin conector](CHATGPT_ARCHIVOS.md).

En ChatGPT, busca GitHub entre las aplicaciones o complementos de Configuración y sigue la autorización de GitHub. Selecciona únicamente tu repositorio personal, no todos tus repositorios. La disponibilidad depende de la cuenta y modalidad de uso.

Con una integración que tenga escritura puedes solicitar cambios directamente desde ChatGPT: indica el repositorio, explica la modificación y pide que prepare los archivos y guarde un commit. La conexión normal de GitHub es de lectura; para editar y enviar código a GitHub utiliza Codex u otra integración autorizada con escritura. Si solo puedes leer, pide los archivos modificados y súbelos tú.

[Guía oficial de conexión de GitHub a ChatGPT](https://help.openai.com/es-es/articles/11145903-connecting-github-to-chatgpt)

## 6. Trabajar con el repositorio

Puedes usar este prompt cuando tengas una herramienta conectada.

```text
Trabaja únicamente en mi repositorio privado [usuario/repo].
Lee los archivos actuales antes de proponer cambios.
No modifiques la plantilla pública ni cambies la visibilidad.
Haz solo el cambio que te pido: [describir cambio].
Revisa las diferencias, actualiza las versiones de caché
si corresponde y ejecuta las pruebas disponibles.
Dime qué comprobaste y qué queda pendiente.
Si tienes escritura, aplica los cambios directamente
al repositorio y guarda un commit en una rama.
Muéstrame la propuesta antes de incorporar cambios a main.
Si solo puedes leer, devuelve los archivos modificados.
```

Antes de aceptar cambios, revisa los archivos modificados y conserva una copia de los datos. Revisa también los permisos de la conexión y las opciones de privacidad de la herramienta. No hagas público el repositorio para que la IA lo lea. Puedes desconectar el acceso cuando termines.

Cuando el código esté listo, sigue [Publicación privada](VERCEL.md). No hace falta pedir a la IA que haga público el horario ni que guarde contraseñas en los archivos.

[Volver](../README.md)
