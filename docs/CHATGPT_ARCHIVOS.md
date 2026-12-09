# Sin conector: ChatGPT y archivos

Este método es para quien quiere enviar la plantilla completa a ChatGPT y pedirle que la adapte. No necesitas conectar GitHub ni saber editar código para empezar.

**Qué necesitas:** el ZIP personal y una cuenta de ChatGPT. Puedes probar con el plan gratuito.

Si vas a hacer muchos cambios, un plan como Plus puede ser más cómodo por sus límites de uso más altos, aunque no es ilimitado ni obligatorio.

Si llegas al límite gratuito, guarda los archivos que ya tienes y continúa cuando se restablezca el acceso. También puedes hacer los cambios en pequeñas partes o seguir el tutorial manual. No necesitas pagar para usar el horario una vez descargado.

Las imágenes de GitHub, ChatGPT y Vercel son ilustraciones de las pantallas, con datos ficticios. Los nombres y la posición de los botones pueden variar. Las capturas del horario sí son de la demostración real.

Si quieres conocer primero la plantilla y las fotos que debes preparar, consulta la [guía general de personalización](GUIA_CHATGPT.md).
## 1. Descarga el ZIP personal

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Guárdalo en Descargas y conserva el original. El ZIP es una carpeta comprimida que contiene el horario, el calendario y sus funciones. No es necesario extraerlo antes de intentar enviárselo a ChatGPT. Si quieres conocer la aplicación, puedes extraer una copia y abrir `index.html`.

![Vista diaria de la demostración que sirve de referencia](capturas/02-dia.png)

## 2. Envía el ZIP a ChatGPT

Abre un chat nuevo en ChatGPT. Pulsa el botón + o la opción de adjuntar archivos que aparezca junto al cuadro de texto. En la ventana de selección, entra en Descargas y elige `horario-personal.zip`. Si tu modalidad admite el ZIP, pide primero que lo abra y compruebe su contenido.

![Ejemplo del cuadro de ChatGPT con horario-personal.zip adjunto](capturas/ui-chat-zip.svg)

Antes de pedir cambios, puedes escribir: «Revisa esta plantilla y dime si puedes leer sus archivos». Así sabrás si ChatGPT tiene acceso al proyecto completo.

Si no acepta el ZIP o no puede abrirlo, extráelo y adjunta los archivos necesarios. Para clases y fechas bastan data/schedule.js y data/calendar.js. Si tampoco acepta esos archivos, puedes pegar su código indicando la ruta. No hace falta enviar documentos personales completos.

![Si no se admite el ZIP, selecciona los archivos schedule.js y calendar.js](capturas/ui-chat-archivos.svg)

## 3. Personaliza el horario con un mensaje

Además del ZIP que has enviado en el paso anterior, prepara las fotos para que ChatGPT pueda adaptar el horario a tus datos.

Antes de enviar el mensaje, adjunta dos fotos legibles: una de tu horario semanal, donde se vean los días, horas y asignaturas, y otra de tu calendario completo del centro, con todos los meses, festivos, vacaciones y la leyenda de colores. Si tiene varias páginas, adjunta todas las necesarias.

Oculta nombres, identificadores, nombre del centro y otros datos que no hagan falta para configurar las clases y fechas. Si no puedes adjuntar las fotos, escribe los datos.

![Ejemplo: adjunta la foto del horario y la del calendario completo antes de enviar el mensaje](capturas/ui-chat-fotos.svg)

Copia este mensaje y adjunta las fotos antes de enviarlo.

```text
Te envío el ZIP de una plantilla de horario escolar.
Revisa los archivos y personaliza el horario a mi gusto.
Mantén las funciones que ya tiene y no añadas el blog
ni el modo simulación.

Quiero cambiar:
- Nombre: [nombre que quieras]
- Asignaturas y horas: (Enviar foto de tu horario)
- Calendario: (Enviar foto de tu calendario completo del centro)
- Zona horaria: [tu zona o automática]
- Otros cambios: [diseño, botones o atajos]

Lee las fotos y respeta los días, horas y asignaturas.
Revisa todos los meses y la leyenda del calendario.
Usa solo las fechas confirmadas. Si algo no se lee,
pregúntame antes de inventar datos.
Conserva las carpetas y las rutas.
Si puedes crear archivos, devuélveme un ZIP completo
con los cambios y explica cómo abrirlo.
Si no, devuelve los archivos modificados completos.
```

No tienes que rellenar todos los puntos. Puedes pedir solo un cambio.

### Cómo pedir cualquier otro cambio

Una vez que las clases y fechas estén correctas, puedes pedir cambios en el diseño, la zona horaria, los botones, el modo reposo o los atajos. Haz un cambio cada vez para poder comprobarlo. No tienes que volver a enviar las fotos si no estás modificando los datos.

```text
Quiero cambiar únicamente esta función:
[explica qué quieres modificar]

Conserva las clases, el calendario y las demás funciones.
Revisa la versión actual de mis archivos antes de cambiarla.
Explícame qué has cambiado y cómo puedo probarlo.
Si hay algo que no puedes comprobar, indícalo.
```

Por ejemplo, puedes escribir «quiero que el reloj utilice siempre la hora de Canarias», «cambia el color de fondo» o «añade un atajo para volver a hoy». Para corregir un fallo, describe qué botón pulsaste, qué pasó y qué esperabas.

En [Prompts de referencia](IA.md) hay mensajes más específicos.

## 4. Descarga el resultado o guarda los archivos

Si ChatGPT genera un ZIP nuevo, utiliza el enlace de descarga que aparezca en la conversación. En Descargas, haz clic derecho sobre el archivo y elige Extraer todo. Selecciona una carpeta diferente de la original, por ejemplo `horario-personal-editado`. Así podrás conservar las dos versiones hasta comprobar que todo funciona.

![Ejemplo de enlace al ZIP actualizado, si ChatGPT puede generarlo](capturas/ui-chat-descarga.svg)

Si devuelve código en vez de un ZIP, fíjate en el nombre del archivo. Por ejemplo, para cambiar las asignaturas debe indicarte `data/schedule.js`. Abre ese archivo dentro de tu carpeta, selecciona todo con Ctrl + A, pega el código con Ctrl + V y guarda con Ctrl + S. Si te entrega un archivo descargable, puedes sustituir el original directamente. Respeta los nombres de los archivos y sus carpetas.

El horario debe seguir teniendo index.html en la raíz. No copies las explicaciones de ChatGPT dentro de los archivos.

## 5. Abre tu horario y comprueba el resultado

Haz doble clic en index.html dentro de la carpeta extraída.

![Abre index.html en la carpeta nueva, no dentro del ZIP](capturas/ui-chat-abrir.svg)

Pulsa Semana para comprobar todas las clases. Después abre Calendario y revisa las fechas de vacaciones o festivos.

![Captura real: vista semanal de ejemplo](capturas/03-semana.png)

![Captura real: calendario de ejemplo](capturas/04-vacaciones.png)

Si el resultado no coincide con lo que pediste, vuelve al chat y explica exactamente qué día, hora o función aparece mal. No hace falta empezar de cero. Para probar todas las funciones, incluida la instalación sin conexión, consulta [Pruebas en local](INSTALACION.md).

## 6. Pide nuevos cambios si lo necesitas

Puedes volver al mismo chat y pedir otra modificación. Si la conversación no tiene la última versión, envía el ZIP actualizado o los archivos que acabas de cambiar. Así evitarás que la IA trabaje sobre una versión antigua.

No envíes nombres de alumnos, identificadores, direcciones ni contraseñas. Usa datos ficticios para las primeras pruebas. Si aparece un error, explica qué botón has pulsado y qué resultado esperabas.

## 7. Úsalo en privado desde otros dispositivos

No necesitas conectar GitHub a ChatGPT para publicar tu horario. Puedes subir tú la carpeta a un repositorio privado y conectarla a Vercel siguiendo [Publicación privada](VERCEL.md).

Comprueba la autenticación con datos de ejemplo antes de subir los reales.

![Ejemplo de protección de todos los despliegues en Vercel](capturas/ui-vercel-privacidad.svg)

Una vez publicado, [guárdalo en los marcadores de Chrome](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
