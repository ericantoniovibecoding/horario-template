# Por mi cuenta

El horario ya está preparado para funcionar. Puedes cambiar las clases, las fechas y el diseño tú mismo, sin ChatGPT ni suscripciones. No hace falta aprender a crear una web desde cero: vamos a editar los archivos que trae la plantilla.

**Necesitas:** un ordenador y un editor de texto, como Visual Studio Code.

Las ilustraciones explican los pasos. Las capturas del horario son reales y muestran datos ficticios.

## 1. Descarga y abre el horario

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

- Abre Descargas y haz clic derecho en el ZIP.
- Pulsa Extraer todo.
- Abre Visual Studio Code y elige Archivo → Abrir carpeta.
- Selecciona la carpeta extraída. Conserva una copia original.

En el lado izquierdo del editor verás las carpetas del proyecto. Abre data: ahí encontrarás los dos archivos que necesitas para empezar. El resto de los archivos ya contiene las funciones del horario.

![Ilustración: extraer el ZIP](capturas/paso-extraer.svg)
![Ilustración: localizar los archivos](capturas/paso-carpeta.svg)

El ZIP no tiene blog ni simulación. [Qué contiene el ZIP](SOLO_HORARIO.md).

## 2. Pon tus clases

Abre la carpeta `data` y luego `schedule.js`. Busca `subjects` con Ctrl + F. Cambia los nombres de las asignaturas entre comillas. Por ejemplo, puedes sustituir Informática por Tecnología sin cambiar el código INF. Si añades un código nuevo, asegúrate de utilizar ese mismo código en las franjas.

![Ilustración: cambiar un nombre de asignatura](capturas/paso-asignaturas.svg)

Busca `slots`. Cambia la hora de inicio (start), la de fin (end) y las asignaturas de cada día (days). El orden es de lunes a viernes. Si el martes no tienes clase en esa franja, escribe null sin comillas en la segunda posición. No elimines esa posición, porque los siguientes días quedarían desplazados.

![Ilustración: horas y días de una franja](capturas/paso-franja.svg)

Guarda con Ctrl + S. [Cómo añadir asignaturas y franjas](HORARIO.md).

## 3. Pon las fechas de tu curso

Abre `data/calendar.js`. Cambia las fechas del curso, las vacaciones, los festivos y los eventos. Escribe las fechas como AAAA-MM-DD, por ejemplo 2026-09-15. Busca courseStart y courseEnd para el inicio y fin de curso. Las vacaciones van en breaks, los días festivos en holidays y los avisos en events. No hace falta cambiar el motor del calendario.

![Ilustración: localizar las fechas del curso](capturas/paso-calendario.svg)

Guarda con Ctrl + S. [Ejemplos de calendario](CALENDARIO.md).

## 4. Cambia lo que quieras

Cuando hayas terminado con las clases, puedes adaptar el aspecto del horario. No es obligatorio. Los atajos, el reloj y el calendario ya funcionan. Elige únicamente lo que quieras cambiar:

- [Cambiar nombre, colores o zona horaria](PERSONALIZACION.md).
- [Quitar el desplegable de zonas horarias](PERSONALIZACION.md).
- [Cambiar los atajos y usar el reposo](CONTROLES.md).

![Captura: selector de zona horaria de la demo](capturas/06-zona.png)

## 5. Comprueba que funciona

Guarda los archivos con Ctrl + S. En el Explorador de Windows abre la carpeta del horario y haz doble clic en index.html. Se abrirá en el navegador. Pulsa Semana y comprueba las asignaturas de cada día. Abre Calendario y revisa una fecha de vacaciones. Si aparece la versión anterior, guarda y recarga antes de hacer otro cambio.

![Captura real: horario semanal de ejemplo](capturas/03-semana.png)
![Captura real: calendario de ejemplo](capturas/04-vacaciones.png)

Para probar también la instalación y la caché, sigue [Pruebas en local](INSTALACION.md). Si algo falla, revisa las comillas, guarda los cambios y recarga.

## 6. Publícalo de forma privada (opcional)

Si solo vas a utilizarlo en tu ordenador, puedes quedarte con esa carpeta. No necesitas una cuenta de GitHub. Si quieres abrirlo desde otros dispositivos, sigue [Publicación privada con Vercel](VERCEL.md), donde se explica cómo crear un repositorio privado, publicar y proteger la web. Prueba primero con datos ficticios y comprueba que la web pide iniciar sesión antes de añadir tus datos reales.

![Ilustración: protección de acceso en Vercel](capturas/paso-proteccion.svg)

Cuando esté publicado, [guárdalo en los marcadores de Chrome](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
