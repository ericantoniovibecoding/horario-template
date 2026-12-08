# Personaliza el horario por tu cuenta

No necesitas saber programar desde cero. El horario ya funciona: solo tienes que cambiar los datos que trae de ejemplo. En esta guía vamos a hacerlo desde un ordenador con Windows; los archivos son los mismos en otros sistemas.

**Qué necesitas:** un ordenador, un editor de texto como Visual Studio Code y las asignaturas y fechas que quieras introducir. No necesitas una cuenta de ChatGPT.

Las imágenes de los pasos son ilustraciones orientativas. Las capturas del horario muestran la demostración real con datos ficticios.

## 1. Descarga y abre la carpeta

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

El ZIP es una carpeta comprimida. En Descargas, haz clic derecho sobre `horario-personal.zip`, selecciona Extraer todo y pulsa Extraer. Abre la carpeta que acaba de aparecer.

![Ilustración: extraer el ZIP en el Explorador de Windows](capturas/paso-extraer.svg)

Abre Visual Studio Code. En Archivo → Abrir carpeta, selecciona la carpeta extraída. A la izquierda aparecerán los archivos del horario. No abras ni edites los archivos dentro del ZIP comprimido.

![Ilustración: localizar la carpeta data y los dos archivos de configuración](capturas/paso-carpeta.svg)

## 2. Cambia las asignaturas

En el panel izquierdo, abre la carpeta `data` y haz clic en `schedule.js`. Busca la palabra `subjects` con Ctrl + F. Ahí están los nombres de las asignaturas.

Por ejemplo, para cambiar Informática por Tecnología, busca `"name": "Informática"` y escribe `"name": "Tecnología"`. No borres las comillas. Puedes mantener el código INF.

![Ilustración: cambiar el nombre de una asignatura sin tocar su código](capturas/paso-asignaturas.svg)

Ahora busca `slots`. Cada bloque representa una franja. `start` es la hora de inicio y `end` la de fin. Los cinco códigos de `days` representan lunes, martes, miércoles, jueves y viernes, en ese orden. Si no hay clase en una posición, escribe `null` sin comillas.

![Ilustración: relación entre los códigos de days y los días de la semana](capturas/paso-franja.svg)

Pulsa Ctrl + S para guardar. Si necesitas añadir una asignatura o cambiar todas las horas, sigue [Asignaturas y horas](HORARIO.md).

## 3. Cambia las fechas del calendario

Abre `data/calendar.js`. Las fechas se escriben con el año primero, después el mes y al final el día. Por ejemplo, el 15 de septiembre de 2026 se escribe `2026-09-15`.

![Ilustración: localizar las fechas del curso y la lista de vacaciones](capturas/paso-calendario.svg)

Cambia el inicio y fin del curso. Añade las vacaciones a `breaks`, los festivos sueltos a `holidays` y los avisos a `events`. Guarda con Ctrl + S. Consulta [Calendario escolar](CALENDARIO.md) para copiar los ejemplos completos.

## 4. Abre el horario

Si solo quieres ver el resultado, haz doble clic en `index.html` desde la carpeta extraída. Para probar todas las funciones, incluida la instalación sin conexión, sigue [Pruebas en local](INSTALACION.md), que explica cómo abrir un servidor en tu equipo.

![Ilustración: abrir el horario en Chrome desde localhost](capturas/paso-local.svg)

Pulsa Semana y comprueba que cada clase aparece en el día correcto. Abre Calendario y selecciona un festivo para comprobar que no se muestran clases.

![Captura real de la vista semanal de la demostración](capturas/03-semana.png)

![Captura real del calendario de ejemplo](capturas/04-vacaciones.png)

## 5. Personalízalo a tu gusto

No es obligatorio tocar otros archivos. Si quieres quitar la lista de zonas horarias, cambiar el título o los colores, utiliza [Personalización](PERSONALIZACION.md). Los atajos de teclado ya vienen preparados; puedes consultarlos y modificarlos en [Controles](CONTROLES.md).

## 6. Guarda una copia privada en Internet

Si solo vas a utilizar el horario en tu ordenador, puedes dejarlo en local. Si quieres consultarlo también en el móvil, sigue [Publicación privada](VERCEL.md). Empieza con datos ficticios y comprueba que Vercel pide iniciar sesión antes de subir tus datos reales.

Después guarda el enlace en Chrome siguiendo [Acceso rápido](ACCESO_RAPIDO.md).

## Si algo no funciona

Comprueba que has guardado el archivo, que las comillas y comas siguen en su sitio y que estás abriendo la carpeta correcta. Si no sabes qué has cambiado, vuelve a la copia original del archivo antes de intentarlo otra vez. No sustituyas toda tu carpeta si ya has configurado otros datos.

[Elegir otro método](../README.md)
