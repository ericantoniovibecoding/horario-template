# Por mi cuenta

El horario ya está preparado para funcionar. Puedes cambiar las clases, las fechas y el diseño tú mismo, sin ChatGPT ni suscripciones. No hace falta aprender a crear una web desde cero: vamos a editar los archivos que trae la plantilla.

**Necesitas:** un ordenador y un editor de texto, como Visual Studio Code.

Las capturas de esta guía son de la demostración pública. Tu copia tendrá el mismo tema CMD, paneles rectos y barra de progreso continua, pero sin la documentación ni el botón Simulación.

## 1. Descarga y abre el horario

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

En Windows, abre la carpeta Descargas. Haz clic derecho en `horario-personal.zip`, selecciona **Extraer todo** y pulsa Extraer. El ordenador creará una carpeta normal con los archivos del horario. Guarda el ZIP original por si necesitas recuperar algún archivo.

Abre Visual Studio Code (o tu editor de texto habitual), selecciona Archivo → Abrir carpeta y elige la carpeta que acabas de extraer. Si no tienes un editor, puedes usar el Bloc de notas para editar los archivos de texto, pero asegúrate de conservar su extensión `.js`.

En el lado izquierdo del editor verás las carpetas del proyecto. Abre data: ahí encontrarás los dos archivos que necesitas para empezar. El resto de los archivos ya contiene las funciones del horario.

El ZIP no tiene blog ni simulación. Antes de cambiar nada, puedes abrir `index.html` para conocer la aplicación. Esta es la pantalla que tendrás al personalizarla; en la captura se muestra una clase de ejemplo.

![Vista diaria del horario de demostración](capturas/02-dia.png)

[Qué contiene el ZIP](SOLO_HORARIO.md).

## 2. Pon tus clases

Abre la carpeta `data` y después el archivo `schedule.js`. Pulsa Ctrl + F y busca `subjects`. Esa parte contiene los nombres de las asignaturas. Cada asignatura tiene un código, como INF, que sirve para identificarla en el horario.

Por ejemplo, si quieres que Informática se llame Tecnología, puedes dejar el código INF y cambiar únicamente su nombre:

```js
INF: {
  name: "Tecnología"
}
```

Estos son fragmentos para editar dentro del archivo, no para sustituirlo entero. No borres las comillas ni las comas que separan las asignaturas. Si añades una asignatura nueva, utiliza su código también en las horas en las que quieras que aparezca.

Después, busca `slots`, que es donde se indican las horas y los días. Cada bloque tiene una hora de inicio, una hora de fin y cinco posiciones que corresponden a lunes, martes, miércoles, jueves y viernes.

```js
{
  start: "08:00",
  end: "09:00",
  days: [
    "INF", // lunes
    null,  // martes
    "MAT", // miércoles
    "INF", // jueves
    "MAT"  // viernes
  ]
}
```

En este ejemplo, el lunes hay Tecnología (código INF), el martes no hay clase y el miércoles hay Matemáticas. Escribe `null` sin comillas cuando una franja esté libre. Mantén todas las posiciones de los días para que no se desordenen.

Guarda con Ctrl + S. Abre el horario y pulsa Semana para revisar los cambios. La vista semanal permite ver si has colocado bien cada asignatura.

![Vista semanal con las asignaturas distribuidas por días](capturas/03-semana.png)

[Cómo añadir asignaturas y franjas](HORARIO.md).

## 3. Pon las fechas de tu curso

Abre `data/calendar.js`. Cambia las fechas del curso, las vacaciones, los festivos y los eventos. Escribe las fechas como AAAA-MM-DD, por ejemplo 2026-09-15. Busca courseStart y courseEnd para el inicio y fin de curso. Las vacaciones van en breaks, los días festivos en holidays y los avisos en events. No hace falta cambiar el motor del calendario.

Por ejemplo, si tus vacaciones empiezan el 24 de diciembre y terminan el 6 de enero, añade un periodo en `breaks` con esas fechas y un nombre. Los dos días se incluyen en las vacaciones. Para un solo día sin clase, utiliza `holidays`.

Guarda con Ctrl + S y abre Calendario desde el horario. Selecciona una fecha para comprobar su información. La captura muestra cómo aparece un periodo de vacaciones.

![Vacaciones seleccionadas en el calendario](capturas/04-vacaciones.png)

[Ejemplos de calendario con el código que puedes adaptar](CALENDARIO.md).

## 4. Cambia lo que quieras

Cuando hayas terminado con las clases, puedes adaptar el aspecto del horario. No es obligatorio. Los atajos, el reloj y el calendario ya funcionan. Elige únicamente lo que quieras cambiar:

- [Cambiar nombre, colores o zona horaria](PERSONALIZACION.md).
- [Quitar el desplegable de zonas horarias](PERSONALIZACION.md).
- [Cambiar los atajos y usar el reposo](CONTROLES.md).

![Captura: selector de zona horaria de la demo](capturas/06-zona.png)

## 5. Comprueba que funciona

Guarda los archivos con Ctrl + S. En el Explorador de Windows abre la carpeta del horario y haz doble clic en index.html. Se abrirá en el navegador. Pulsa Semana y comprueba las asignaturas de cada día. Abre Calendario y revisa una fecha de vacaciones. Si aparece la versión anterior, guarda y recarga antes de hacer otro cambio.

Comprueba también el reloj, las cuentas atrás y el modo reposo. El horario usa la hora real de tu zona; fuera de las clases es normal que indique que no hay clase. Para probar todas las funciones, incluida la instalación sin conexión, sigue [Pruebas en local](INSTALACION.md).

Si la página queda en blanco después de editar, revisa las últimas comas y comillas que has cambiado. Puedes recuperar el archivo original del ZIP y volver a introducir ese cambio, sin borrar el resto de tu carpeta.

## 6. Publícalo de forma privada (opcional)

Si solo vas a utilizarlo en tu ordenador, puedes quedarte con esa carpeta. No necesitas una cuenta de GitHub. Si quieres abrirlo desde otros dispositivos, sigue [Publicación privada con Vercel](VERCEL.md), donde se explica cómo crear un repositorio privado, publicar y proteger la web. Prueba primero con datos ficticios y comprueba que la web pide iniciar sesión antes de añadir tus datos reales.

Cuando esté publicado, [guárdalo en los marcadores de Chrome](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
