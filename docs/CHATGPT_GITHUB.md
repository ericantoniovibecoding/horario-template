# Con conector: ChatGPT y GitHub

Con este método, tu horario se queda guardado en un repositorio privado de GitHub. Si utilizas una herramienta de ChatGPT con permiso para escribir en GitHub, puedes pedirle que modifique los archivos directamente en tu repositorio, sin descargarlos ni subirlos cada vez.

Es especialmente cómodo para hacer ajustes durante el curso.

La conexión normal de GitHub en ChatGPT permite consultar archivos. Para editarlos y guardar cambios directamente, utiliza Codex u otra integración que realmente tenga permisos de escritura. Puedes comprobarlo en el paso 3.

**Qué necesitas:** una cuenta de GitHub, el ZIP personal y acceso a la conexión de GitHub en ChatGPT. Para modificar el repositorio directamente, necesitas además una experiencia con escritura habilitada.

Recomiendo ChatGPT Plus si vas a trabajar con el código con frecuencia. La disponibilidad del conector depende del plan y de la experiencia que uses; compruébala antes de pagar. Los planes de pago también tienen límites.

Las imágenes de GitHub, ChatGPT y Vercel son ilustraciones de las pantallas, con datos ficticios. Los nombres y la posición de los botones pueden variar. Las capturas del horario sí son de la demostración real.

Si quieres conocer primero la plantilla y las fotos que debes preparar, consulta la [guía general de personalización](GUIA_CHATGPT.md).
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

### Comprueba si puedes hacer cambios directamente

Si ChatGPT ha encontrado el repositorio, pídele que indique si puede modificar archivos y guardar un commit (una versión de los cambios). Poder leer el código no significa poder escribirlo. Si solo tiene lectura, abre Codex si está disponible en tu cuenta y autoriza el repositorio allí.

```text
¿Puedes leer y editar mi repositorio privado [usuario/repo]?
¿Puedes guardar cambios en GitHub y crear una rama o commit?
Comprueba las herramientas y permisos que tienes disponibles.
No hagas cambios todavía.
```

Si la herramienta admite escritura, continúa con el paso siguiente. Si no, puedes pedirle los archivos modificados y subirlos tú. No conviertas tu repositorio en público para intentar conseguir acceso. Consulta [la ayuda oficial de OpenAI](https://help.openai.com/es-es/articles/11145903-connecting-github-to-chatgpt) o utiliza el método sin conector.

## 4. Pide los cambios directamente en GitHub

Cuando tu herramienta tenga acceso de escritura al repositorio, basta con explicar qué quieres cambiar en el chat. Puede leer los archivos actuales, modificarlos y preparar una nueva versión en GitHub. No necesitas escribir código ni volver a subir el ZIP para cada modificación.

Indica siempre el nombre de tu repositorio privado. Pide primero los cambios en una rama de trabajo (una copia de la versión principal) para poder revisarlos antes de publicarlos. Si ya tienes un cambio aprobado, puedes pedir que lo incorpore a la rama principal.

Antes de enviar el mensaje, adjunta dos fotos legibles: una de tu horario semanal, donde se vean los días, horas y asignaturas, y otra de tu calendario completo del centro, con todos los meses, festivos, vacaciones y la leyenda de colores. Si tiene varias páginas, adjunta todas las necesarias.

Oculta nombres, identificadores, nombre del centro y otros datos que no hagan falta para configurar las clases y fechas. Si no puedes adjuntar las fotos, escribe los datos.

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

Si tienes escritura, aplica los cambios directamente
al repositorio en una rama de trabajo. Guarda un commit
y muéstrame los archivos cambiados para revisarlos.
No publiques en main hasta que apruebe los cambios.
Si solo puedes leer, devuélveme los archivos completos.
Dime qué has cambiado, qué pruebas hiciste y cómo comprobarlo.
```

### Cómo pedir cualquier otro cambio

Una vez que las clases y fechas estén correctas, puedes pedir cambios en el diseño, la zona horaria, los botones, el modo reposo o los atajos. Haz un cambio cada vez para poder comprobarlo. No tienes que volver a enviar las fotos si no estás modificando los datos.

```text
Trabaja en mi repositorio privado [usuario/repo].
Quiero cambiar únicamente esta función:
[explica qué quieres modificar]

Lee la versión más reciente de los archivos.
Conserva las clases, el calendario y las demás funciones.
Si tienes escritura, realiza el cambio y guarda un commit
en una rama para que pueda revisarlo. Si no, dame los archivos.
Explícame qué has cambiado y cómo puedo probarlo.
Si hay algo que no puedes comprobar, indícalo.
```

Por ejemplo, puedes escribir «quiero que el reloj utilice siempre la hora de Canarias», «cambia el color de fondo» o «añade un atajo para volver a hoy». Para corregir un fallo, describe qué botón pulsaste, qué pasó y qué esperabas.

Puedes seguir pidiendo ajustes en el mismo chat: por ejemplo, hacer los botones más grandes, cambiar una asignatura o corregir una fecha. Antes de cada cambio, pide que lea la versión más reciente del repositorio. Así evita trabajar sobre archivos antiguos. Si no tiene escritura, guarda los archivos que te devuelva y súbelos a sus rutas originales.

Para más ejemplos, consulta [Prompts de referencia](IA.md).

## 5. Revisa los cambios

En GitHub, abre la propuesta de cambios si la herramienta la ha creado. Pulsa Files changed para ver qué archivos ha modificado. Comprueba que coinciden con lo que pediste. Cuando estés conforme, incorpora la propuesta a `main`, la versión principal del proyecto. Si tu herramienta tiene escritura y puede integrar cambios, también puedes pedírselo desde el chat.

```text
He revisado los cambios y estoy conforme.
Incorpora esta propuesta a main de mi repositorio privado.
No modifiques otros archivos ni cambies su visibilidad.
Confirma el commit que ha quedado guardado en GitHub.
```

Si has recibido archivos completos porque tu conexión solo permite leer, súbelos a sus rutas originales mediante Upload files y confirma el cambio.

![Ejemplo de revisión: Files changed muestra los archivos modificados](capturas/ui-github-revisar.svg)

Para probarlo en tu ordenador, descarga tu repositorio privado con Code → Download ZIP, extráelo y abre `index.html`. Conserva una copia del estado anterior por si quieres deshacer alguna modificación.

Abre el horario y comprueba la vista semanal, el calendario y el reloj. Si un cambio no funciona, pide que revise el problema sin modificar otras funciones. [Cómo probarlo en tu ordenador](INSTALACION.md).

![Captura real: resultado de ejemplo en la vista semanal](capturas/03-semana.png)

## 6. Publica el horario y mantenlo privado

Para abrirlo desde el móvil y el ordenador, entra en Vercel, conecta GitHub e importa tu repositorio privado. Sigue [Publicación privada](VERCEL.md) para configurar el proyecto y proteger el acceso. La conexión de GitHub con ChatGPT sirve para trabajar con el código; Vercel es lo que permite acceder al horario desde el navegador.

Cuando lo tengas publicado, abre su dirección en una ventana de incógnito. Si la web muestra los datos sin pedir autorización, todavía no está protegida.

![Ejemplo de Vercel: Vercel Authentication y All Deployments](capturas/ui-vercel-privacidad.svg)

Comprueba con datos ficticios que la web solicita iniciar sesión antes de añadir tus datos reales. Evita compartir contraseñas, tokens o documentos que identifiquen a otras personas.

Después guarda el enlace del horario en [los marcadores de Chrome](ACCESO_RAPIDO.md).

### Sigue ajustando tu horario desde ChatGPT

Cuando quieras hacer otro cambio, vuelve al mismo proyecto conectado, indica qué quieres modificar y revisa la nueva versión. Si Vercel está conectado a `main` y tiene configurado el despliegue automático, los cambios aprobados que lleguen a esa rama pueden generar una actualización de la web. Comprueba el despliegue y recarga el horario; no hace falta volver a subir todos los archivos.

Si un cambio no te gusta, pide que revise el último commit y prepare una corrección o revierta solo ese cambio, conservando el resto de tu trabajo.

[Elegir otro método](../README.md)
