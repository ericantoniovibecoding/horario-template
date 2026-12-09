# Con conector: ChatGPT y GitHub

Este método te permite tener tu proyecto guardado en un repositorio privado y pedir cambios sobre él. Es cómodo si vas a modificar el horario varias veces durante el curso.

**Qué necesitas:** una cuenta de GitHub, el ZIP personal y acceso a la conexión de GitHub en ChatGPT. Recomiendo ChatGPT Plus si vas a trabajar con el código con frecuencia. La disponibilidad del conector depende del plan y de la experiencia que uses; compruébala antes de pagar. Los planes de pago también tienen límites.

Las imágenes de GitHub, ChatGPT y Vercel son ilustraciones de las pantallas, con datos ficticios. Los nombres y la posición de los botones pueden variar. Las capturas del horario sí son de la demostración real.

## 1. Crea primero tu repositorio privado

Entra en [GitHub: crear repositorio](https://github.com/new). Un repositorio es como una carpeta de tu proyecto guardada en Internet.

- Escribe un nombre, por ejemplo mi-horario.
- Selecciona **Private** para que no sea público.
- Pulsa Create repository.

![Ejemplo de formulario: selecciona Private antes de crear el repositorio](capturas/ui-github-privado.svg)

Comprueba que aparece Private junto al nombre. De momento puede estar vacío: en el siguiente paso vas a subir el horario. No utilices el repositorio público de la plantilla para tus datos personales. Si ya tienes un repositorio privado con la aplicación, puedes utilizar ese.

## 2. Descarga el horario y súbelo a tu repositorio

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

En Descargas, haz clic derecho sobre el ZIP y pulsa Extraer todo. El archivo comprimido contiene únicamente la aplicación, sin blog ni simulación.

Abre tu repositorio privado. Si está vacío, busca el enlace para subir archivos. Si ya tiene archivos, pulsa Add file → Upload files. En el Explorador de Windows abre la carpeta extraída y selecciona su contenido. Arrástralo a GitHub y pulsa **Commit changes** para guardarlo.

Revisa la primera pantalla del repositorio. Deben aparecer `index.html`, `calendar.html` y las carpetas `data`, `src`, `assets` y `pwa`. No subas el ZIP como único archivo ni metas toda la aplicación dentro de otra carpeta.

![Ejemplo de GitHub: Add file, Upload files e index.html en la raíz](capturas/ui-github-archivos.svg)

Deja las clases de ejemplo por ahora. Así puedes probar la conexión y la privacidad sin compartir tu horario real.

## 3. Conecta GitHub a ChatGPT

Abre ChatGPT y entra en Configuración. Busca GitHub entre las aplicaciones o complementos y pulsa Conectar si la opción aparece. GitHub te pedirá autorización.

![Ejemplo de conexión: autoriza únicamente el repositorio de tu horario](capturas/ui-github-conectar.svg)

Selecciona solo el repositorio privado que acabas de crear y confirma los permisos. Vuelve a ChatGPT y abre un chat que tenga acceso a GitHub. No hace falta copiar todos los archivos al mensaje: primero comprueba que la conexión puede leer el proyecto. Puedes copiar este mensaje y cambiar el nombre por el tuyo:

```text
Consulta mi repositorio privado [usuario/repo].
Lee los archivos del horario y dime cómo está organizado.
No hagas cambios todavía.
```

Si no aparece el conector, revisa [la ayuda oficial de OpenAI](https://help.openai.com/es-es/articles/11145903-connecting-github-to-chatgpt). Puedes utilizar el método sin conector si tu cuenta no tiene acceso.

## 4. Personaliza el horario con un mensaje

Cuando ChatGPT haya encontrado el proyecto, ya puedes explicarle cómo quieres tu horario. No necesitas adjuntar otra vez los archivos que puede leer. Empieza con un cambio sencillo y comprueba el resultado antes de pedir otro.

Antes de enviar el mensaje, adjunta dos fotos legibles: una de tu horario semanal, donde se vean los días, horas y asignaturas, y otra de tu calendario completo del centro, con todos los meses, festivos, vacaciones y la leyenda de colores. Si tiene varias páginas, adjunta todas las necesarias. Oculta nombres, identificadores, nombre del centro y otros datos que no hagan falta para configurar las clases y fechas. Si no puedes adjuntar las fotos, escribe los datos.

![Ejemplo: adjunta la foto del horario y la del calendario completo antes de enviar el mensaje](capturas/ui-chat-fotos.svg)

```text
Trabaja únicamente en mi repositorio privado [usuario/repo].
Quiero adaptar las clases y el calendario a mis datos.
Mantén el diseño y las funciones originales.
No añadas simulación ni documentación.
No inventes fechas ni asignaturas.

Mi horario: (Enviar foto de tu horario)
Mi calendario: (Enviar foto de tu calendario completo del centro)
Otras preferencias: [nombre, diseño, zona horaria o atajos]

Lee las fotos para configurar data/schedule.js y data/calendar.js.
Respeta los días, horas, asignaturas y fechas señalados.
Revisa la leyenda del calendario. No inventes días libres.
Si una fecha o asignatura no se lee bien, pregúntame.

Si tienes escritura, prepara los cambios en una rama.
Si solo puedes leer, devuélveme los archivos completos.
Dime qué has cambiado y cómo comprobarlo.
```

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

Para más ejemplos, consulta [Prompts de referencia](IA.md).

La conexión habitual de GitHub permite leer el código. Para guardar cambios directamente necesitas una herramienta con permisos de escritura, como Codex. Si solo tienes lectura, guarda los archivos que te entregue ChatGPT y súbelos tú. Por ejemplo, si devuelve un nuevo `schedule.js`, sustituye `data/schedule.js` dentro de tu copia privada. No cambies la visibilidad del repositorio para resolver problemas de permisos.

## 5. Revisa los cambios

En GitHub, abre la propuesta de cambios si ChatGPT o Codex la ha creado. Revisa los archivos modificados antes de incorporarlos a `main`, que es la versión principal del proyecto. Si has recibido archivos completos, puedes subirlos a sus rutas originales mediante Upload files y confirmar el cambio.

![Ejemplo de revisión: Files changed muestra los archivos modificados](capturas/ui-github-revisar.svg)

Para probarlo en tu ordenador, descarga tu repositorio privado con Code → Download ZIP, extráelo y abre `index.html`. Conserva una copia del estado anterior por si quieres deshacer alguna modificación.

Abre el horario y comprueba la vista semanal, el calendario y el reloj. Si un cambio no funciona, pide que revise el problema sin modificar otras funciones. [Cómo probarlo en tu ordenador](INSTALACION.md).

![Captura real: resultado de ejemplo en la vista semanal](capturas/03-semana.png)

## 6. Publica el horario y mantenlo privado

Para abrirlo desde el móvil y el ordenador, entra en Vercel, conecta GitHub e importa tu repositorio privado. Sigue [Publicación privada](VERCEL.md) para configurar el proyecto y proteger el acceso. La conexión de GitHub con ChatGPT sirve para trabajar con el código; Vercel es lo que permite acceder al horario desde el navegador.

Cuando lo tengas publicado, abre su dirección en una ventana de incógnito. Si la web muestra los datos sin pedir autorización, todavía no está protegida.

![Ejemplo de Vercel: Vercel Authentication y All Deployments](capturas/ui-vercel-privacidad.svg)

Comprueba con datos ficticios que la web solicita iniciar sesión antes de añadir tus datos reales. Evita compartir contraseñas, tokens o documentos que identifiquen a otras personas.

Después guarda el enlace del horario en [los marcadores de Chrome](ACCESO_RAPIDO.md). Los próximos cambios los podrás pedir desde tu proyecto conectado.

[Elegir otro método](../README.md)
