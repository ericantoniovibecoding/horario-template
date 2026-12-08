# Por mi cuenta

Cambia tus clases y fechas sin utilizar ChatGPT. El horario ya está hecho.

**Necesitas:** un ordenador y un editor de texto, como Visual Studio Code.

Las ilustraciones explican los pasos. Las capturas del horario son reales y muestran datos ficticios.

## 1. Descarga y abre el horario

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

- Abre Descargas y haz clic derecho en el ZIP.
- Pulsa Extraer todo.
- Abre Visual Studio Code y elige Archivo → Abrir carpeta.
- Selecciona la carpeta extraída. Conserva una copia original.

![Ilustración: extraer el ZIP](capturas/paso-extraer.svg)
![Ilustración: localizar los archivos](capturas/paso-carpeta.svg)

El ZIP no tiene blog ni simulación. [Qué contiene el ZIP](SOLO_HORARIO.md).

## 2. Pon tus clases

Abre la carpeta `data` y luego `schedule.js`. Busca `subjects` con Ctrl + F. Cambia los nombres de las asignaturas entre comillas.

![Ilustración: cambiar un nombre de asignatura](capturas/paso-asignaturas.svg)

Busca `slots`. Cambia la hora de inicio (start), la de fin (end) y las asignaturas de cada día (days). El orden es de lunes a viernes.

![Ilustración: horas y días de una franja](capturas/paso-franja.svg)

Guarda con Ctrl + S. [Cómo añadir asignaturas y franjas](HORARIO.md).

## 3. Pon las fechas de tu curso

Abre `data/calendar.js`. Cambia las fechas del curso, las vacaciones, los festivos y los eventos. Escribe las fechas como AAAA-MM-DD.

![Ilustración: localizar las fechas del curso](capturas/paso-calendario.svg)

Guarda con Ctrl + S. [Ejemplos de calendario](CALENDARIO.md).

## 4. Cambia lo que quieras

Puedes dejarlo tal cual. Si quieres adaptarlo, elige el cambio que necesites:

- [Cambiar nombre, colores o zona horaria](PERSONALIZACION.md).
- [Quitar el desplegable de zonas horarias](PERSONALIZACION.md).
- [Cambiar los atajos y usar el reposo](CONTROLES.md).

![Captura: selector de zona horaria de la demo](capturas/06-zona.png)

## 5. Comprueba que funciona

Haz doble clic en `index.html`. Pulsa Semana y comprueba tus clases. Abre Calendario y revisa una fecha de vacaciones.

![Captura real: horario semanal de ejemplo](capturas/03-semana.png)
![Captura real: calendario de ejemplo](capturas/04-vacaciones.png)

Para probar también la instalación y la caché, sigue [Pruebas en local](INSTALACION.md). Si algo falla, revisa las comillas, guarda los cambios y recarga.

## 6. Publícalo de forma privada (opcional)

Si quieres abrirlo desde otros dispositivos, sigue [Publicación privada con Vercel](VERCEL.md). Prueba primero con datos ficticios y comprueba que la web pide iniciar sesión antes de añadir tus datos reales.

![Ilustración: protección de acceso en Vercel](capturas/paso-proteccion.svg)

Cuando esté publicado, [guárdalo en los marcadores de Chrome](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
