# Crea tu horario con ChatGPT

Personaliza tu horario y calendario sin programar. Empieza con el ZIP original, adapta las clases y el diseño a tu gusto y, si quieres, publica el resultado de forma privada para acceder desde otros dispositivos.

**Qué necesitas:** una cuenta de ChatGPT con herramientas de archivos, dos imágenes legibles o datos escritos y, para publicar, un ordenador y cuentas de GitHub y Vercel. Los ejemplos y capturas del horario utilizan datos ficticios. Las ilustraciones de otros servicios son orientativas: sus botones pueden variar.

## 1. Envía el ZIP a ChatGPT sin descomprimir

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

El ZIP es una carpeta comprimida que contiene el horario, el calendario y las funciones originales. Descárgalo y guarda una copia sin modificar. No tienes que abrirlo ni instalar nada para enviarlo a ChatGPT.

### Adjunta el archivo

- Abre [ChatGPT](https://chatgpt.com/) e inicia una conversación.
- Pulsa el botón + o la opción de adjuntar archivos.
- En Descargas, selecciona horario-personal.zip, sin extraerlo.
- Envía el archivo acompañado del siguiente mensaje.

![Ilustración: ZIP original adjunto en ChatGPT](capturas/ui-chat-zip.svg)

```text
Te envío una plantilla de horario escolar en ZIP.
Abre el archivo y revisa cómo funciona.
Comprueba que contiene el horario, el calendario
y los archivos de configuración.
No cambies nada todavía. Confirma si puedes trabajar
con los archivos y devolverme un ZIP actualizado.
```

Si ChatGPT no admite el ZIP en tu modalidad, prueba adjuntando los archivos extraídos de la carpeta data (schedule.js y calendar.js). Conserva el ZIP original. No es necesario pagar para utilizar el horario; las herramientas de archivos dependen de la disponibilidad de tu cuenta.

## 2. Envía tu horario y tu calendario

Una vez que ChatGPT haya podido abrir la plantilla, envíale la información que quieres utilizar. Puedes adjuntar dos fotos o escribir los datos directamente.

### Prepara las fotos

- Horario semanal: deben verse todos los días, horas de inicio y fin, asignaturas y recreos.
- Calendario: incluye los meses del curso, inicio y fin, vacaciones, festivos y fechas importantes. Si tiene varias páginas o una leyenda de colores, incluye las partes necesarias.

Antes de subirlas, recorta u oculta nombres, identificadores, nombre del centro y cualquier dato innecesario. Para las primeras pruebas usa información ficticia.

![Ilustración: adjunta las dos imágenes en la misma conversación](capturas/ui-chat-fotos.svg)

```text
Personaliza el ZIP que te envié usando estas imágenes.
La primera es mi horario semanal y la segunda mi calendario.
Respeta los días, las horas, las asignaturas y el recreo.
Incluye las vacaciones, los festivos y los eventos.
Distingue los días sin clases de los avisos normales.
Si falta información o una fecha no se entiende, pregúntame.
Conserva las funciones originales y no añadas la simulación.
Muéstrame un resumen de los datos antes de darlo por terminado.
```

### Comprueba los datos

Lee el resumen de ChatGPT y corrige cualquier asignatura, hora o fecha que no coincida. No es necesario volver a enviar las fotos si puedes aclarar el dato con texto.

![Captura real: horario semanal con asignaturas ficticias](capturas/03-semana.png)

![Captura real: calendario con vacaciones ficticias](capturas/04-vacaciones.png)

## 3. Personaliza el diseño y las funciones

Cuando los datos sean correctos, puedes adaptar la apariencia a tus preferencias. No tienes que saber HTML, CSS ni JavaScript. Explica a ChatGPT cómo quieres que se vea el resultado.

### Pide un diseño nuevo

Puedes cambiar el tema, los colores, la tipografía, el tamaño del reloj, las tarjetas, los botones o la distribución para móvil y ordenador. También puedes conservar el estilo CMD original y modificar solo algunos detalles.

```text
Quiero un diseño nuevo para mi horario y calendario.
Estilo: [describe los colores y la apariencia].
Mantén mis clases, fechas, reloj y cuentas atrás.
Adapta la interfaz a móvil y ordenador.
Conserva el funcionamiento de los botones y las vistas.
Dime qué has cambiado y cómo puedo comprobarlo.
```

![Captura real: diseño CMD original como referencia](capturas/02-dia.png)

### Personaliza el modo reposo

El modo reposo muestra información esencial de forma sencilla. Puedes cambiar el tamaño de la hora, los colores, lo que aparece en pantalla o el aspecto de la barra de progreso.

```text
Personaliza el modo reposo de mi horario.
Quiero que muestre [reloj, clase actual, próxima clase].
El estilo debe ser [describe cómo quieres que se vea].
Mantén las cuentas atrás y la opción de salir del reposo.
No cambies mis asignaturas ni las fechas.
```

![Captura real: modo reposo de la demostración](capturas/08-reposo.png)

Pide los cambios de uno en uno. Si empiezas una conversación nueva, adjunta la última versión de los archivos. Si algo falla, explica qué aparece y qué esperabas. Conserva una versión que funcione antes de seguir modificando.

## 4. Descarga el ZIP final y súbelo a GitHub privado

Cuando el resultado esté a tu gusto, pide una copia completa que reúna todos los cambios. No necesitas conectar GitHub a ChatGPT.

```text
Reúne todos los cambios aprobados en un ZIP actualizado.
Incluye index.html, calendar.html, LICENSE y todas
las carpetas necesarias. Mantén sus rutas originales.
No incluyas el blog ni el modo simulación.
Comprueba los archivos y devuelve el ZIP descargable.
Si no puedes generarlo, dime qué archivos debo sustituir.
```

![Ilustración: descarga del ZIP actualizado](capturas/ui-chat-descarga.svg)

Descarga el archivo. Ahora sí debes descomprimirlo: en Windows, pulsa con el botón derecho y selecciona Extraer todo; en macOS, haz doble clic. Abre index.html en la carpeta extraída y revisa Semana, Calendario y modo reposo. Guarda también el ZIP original.

### Crea un repositorio privado

Un repositorio es una carpeta en GitHub que guarda archivos y su historial.

- Inicia sesión en [GitHub](https://github.com/) y abre [Nuevo repositorio](https://github.com/new).
- Escribe un nombre genérico, como mi-horario.
- Selecciona **Private** y pulsa Create repository.
- Comprueba que aparece Private junto al nombre.

![Ilustración: creación de un repositorio privado](capturas/ui-github-privado.svg)

### Sube los archivos

Abre el repositorio y utiliza el enlace de subida de archivos o Add file → Upload files. Arrastra el contenido de la carpeta extraída, incluyendo las subcarpetas. No subas el ZIP comprimido. Pulsa Commit changes para guardar.

![Ilustración: subida de archivos a GitHub](capturas/ui-github-archivos.svg)

Comprueba que index.html, calendar.html y las carpetas data, assets y src aparecen en la raíz. Conserva LICENSE. No subas las fotos originales. Si vas a publicar la web, empieza con datos ficticios hasta comprobar la protección del paso siguiente.

## 5. Publica con Vercel y protege tu horario

Vercel permite abrir tu horario desde el navegador del móvil u ordenador mediante una dirección que suele terminar en .vercel.app. Un repositorio privado no garantiza que la web sea privada: también debes proteger el despliegue.

### Importa el repositorio

- Abre [Vercel](https://vercel.com/) e inicia sesión.
- Busca Add New → Project o la opción de importar un proyecto.
- Conecta GitHub y autoriza únicamente el repositorio necesario.
- Selecciona mi-horario y revisa la configuración.

| Ajuste | Valor |
| --- | --- |
| Framework Preset | Other |
| Root Directory | Raíz del repositorio |
| Build Command | Sin comando |
| Output Directory | Raíz (.) |

Pulsa Deploy utilizando únicamente datos ficticios.

### Protege todos los despliegues

En los ajustes del proyecto, busca Deployment Protection. Activa Vercel Authentication para todos los despliegues, incluida producción, si está disponible en tu cuenta. Guarda los cambios.

![Ilustración: protección de todos los despliegues en Vercel](capturas/ui-vercel-privacidad.svg)

Abre una ventana de incógnito sin iniciar sesión y comprueba que tanto la página principal como calendar.html, data/schedule.js y data/calendar.js requieren autorización. Comprueba también otros dominios y despliegues vinculados. Si puedes ver su contenido sin autorización, no subas datos reales.

[Guía de publicación privada y resolución de problemas](VERCEL.md).

### Abre el horario y actualízalo

Una vez comprobada la protección, puedes subir los archivos personalizados a tu repositorio privado. Vercel actualizará la web automáticamente si está conectado a la rama principal. Verifica que la protección sigue activa.

Abre la dirección de producción en tu navegador, inicia sesión y guárdala como favorito. Puedes añadirla a la pantalla de inicio si el navegador lo permite. Evita instalarla en dispositivos compartidos, ya que el funcionamiento sin conexión puede conservar archivos.

Si necesitas otro cambio, adjunta a ChatGPT el ZIP más reciente, pide la modificación, descarga el nuevo ZIP y sustituye los archivos correspondientes en tu repositorio privado.

[Volver al inicio](../README.md)
