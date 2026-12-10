# Crea tu horario con ChatGPT

En este tutorial vas a convertir la plantilla en tu propio horario escolar. Empezaremos con un ZIP, añadiremos tus clases y fechas, cambiaremos el diseño y terminaremos con una web privada que puedes abrir desde el móvil. No necesitas saber programar.

**Qué necesitas:** el ZIP de la plantilla, ChatGPT con herramientas de archivos disponibles y un ordenador para subir los archivos a GitHub. Si quieres publicar el horario, necesitarás también GitHub y Vercel. Las capturas del horario muestran datos ficticios; las ilustraciones de las otras webs son orientativas.

## 1. Empezamos con el ZIP

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Guarda el archivo en Descargas. Un ZIP contiene todos los archivos del horario en un solo paquete. No lo descomprimas todavía: vamos a enviarlo directamente a ChatGPT.

Abre [ChatGPT](https://chatgpt.com/), inicia una conversación y pulsa + para adjuntar horario-personal.zip. Escribe este mensaje y envíalo junto con el archivo.

![Ilustración: el ZIP adjunto en ChatGPT](capturas/ui-chat-zip.svg)

```text
Te envío una plantilla de horario escolar en ZIP.
Revisa su contenido y confirma si puedes modificarlo
y devolverme un ZIP completo actualizado.
No cambies nada todavía.
```

El ZIP ya incluye la vista diaria y semanal, calendario, reloj, cuentas atrás, reposo y las funciones de instalación. No incluye este blog ni la simulación de la demo pública. Guarda siempre el ZIP original como copia de seguridad.

Si ChatGPT no puede abrir el ZIP, extráelo y adjunta los archivos data/schedule.js (clases) y data/calendar.js (fechas). Para cambios de diseño, adjunta también los archivos necesarios o usa una modalidad que pueda trabajar con el proyecto completo. No todas las cuentas admiten las mismas herramientas.

## 2. Añadimos tu información

Ahora necesitamos dos imágenes claras. En la primera deben verse tus clases, días, horas y recreos. En la segunda, todos los meses del calendario escolar, las vacaciones, los festivos y las fechas importantes. Si hay una leyenda de colores o varias páginas, incluye las partes necesarias.

Antes de enviarlas, oculta nombres, identificadores, nombre del centro y cualquier dato personal que no sea necesario. Puedes escribir las clases y fechas en lugar de enviar imágenes. Empieza con datos ficticios para probar la aplicación y su futura publicación.

![Ilustración: las dos imágenes adjuntas en la conversación](capturas/ui-chat-fotos.svg)

Copia este mensaje y adjunta las fotos:

```text
Personaliza el horario del ZIP con estas dos imágenes.
La primera es el horario semanal y la segunda el calendario.
Respeta las asignaturas, los días, las horas y los recreos.
Incluye el inicio y fin del curso, vacaciones y festivos.
Distingue los días sin clase de los eventos normales.
Si algo no se entiende, pregunta antes de inventar datos.
Conserva las funciones originales y el modo reposo.
No añadas documentación ni simulación.
Muéstrame un resumen para comprobarlo.
```

Las asignaturas se guardan en data/schedule.js y las fechas en data/calendar.js. No tienes que editar estos archivos personalmente. Pide a ChatGPT que revise que las horas no se solapen y que los días festivos y vacaciones no tengan clases. Un evento, como una entrega de notas, no cancela clases automáticamente.

Cuando recibas el resumen, compáralo con tus datos. Si hay un error, indica el día y la hora exactos y pide que lo corrija sin modificar lo demás.

![Captura real: la vista semanal permite revisar todas las clases de ejemplo](capturas/03-semana.png)

## 3. Lo dejamos a nuestro gusto

Una vez que las clases y fechas sean correctas, llega la parte de personalización. Puedes conservar el estilo CMD original o pedir una apariencia totalmente nueva. Haz un cambio cada vez para saber qué funciona.

### Cambia el diseño

Describe cómo te gustaría ver tu horario. Puedes elegir colores, tipografía, tamaño del reloj, distribución de las asignaturas, nombre de la aplicación o cómo se adapta a la pantalla del móvil.

```text
Rediseña mi horario y calendario con este estilo:
[describe los colores, la distribución y la apariencia].
Adáptalo a móvil y ordenador.
Conserva mis clases, fechas, reloj, cuentas atrás,
botones y funciones. No cambies nada más sin avisarme.
```

### Personaliza el reposo

Pulsa la luna junto al reloj (o R) para abrir el aviso de reposo. Pulsa S para activarlo, N para cancelar y Esc para salir. El reposo no apaga ni bloquea el dispositivo: muestra el reloj, la asignatura actual y su progreso con una interfaz sencilla.

![Captura real: modo reposo original durante una clase de ejemplo](capturas/08-reposo.png)

```text
Personaliza el modo reposo a mi gusto.
Quiero que muestre [lo que debe aparecer].
Usa este estilo: [colores, tamaño de la hora y diseño].
Mantén el reloj, las cuentas atrás y la opción de salir.
No cambies mis clases ni el calendario.
```

### Otros cambios útiles

- Zona horaria: puedes pedir que detecte automáticamente la hora del navegador o que use una zona fija, por ejemplo Atlantic/Canary o Europe/Madrid. Si quitas el selector, conserva el funcionamiento del reloj y calendario.
- Atajos: D muestra el día, S la semana, H vuelve a hoy, C abre el calendario y R activa el aviso de reposo. Puedes pedir nuevas teclas sin eliminar las anteriores.
- Calendario: puedes cambiar el aspecto de las vacaciones, festivos y eventos, conservando su significado.

Si quieres pedir cualquier otro cambio, utiliza este mensaje:

```text
Quiero cambiar únicamente [explica el cambio].
Trabaja sobre la versión más reciente de mi horario.
Conserva los datos y las demás funciones.
Dime qué archivos has cambiado y cómo probarlo.
Si has cambiado la caché, comprueba sus versiones.
```

Si empiezas una conversación nueva, adjunta la última copia de los archivos. Guarda una versión que funcione antes de seguir modificando.

## 4. Descargamos el resultado y creamos el repositorio

Cuando estés conforme con todos los cambios, pide a ChatGPT el archivo completo.

```text
Reúne todos los cambios aprobados en un ZIP actualizado.
Conserva index.html, calendar.html, LICENSE y las carpetas.
No incluyas el blog ni la simulación.
Comprueba que no faltan archivos ni se han roto las rutas.
Dame el ZIP descargable. Si no puedes generarlo,
devuélveme los archivos modificados completos con sus rutas.
```

Descarga el ZIP nuevo. Ahora sí debes descomprimirlo: en Windows, haz clic derecho y elige Extraer todo; en macOS, haz doble clic. Utiliza una carpeta nueva para conservar la original. Si solo recibes archivos por separado, sustituye los de la misma ruta dentro de una copia de la plantilla.

### Comprueba que funciona

Abre index.html en la carpeta extraída. Revisa Semana, abre Calendario y selecciona una fecha de vacaciones y una fecha normal. Comprueba el reloj, la zona horaria, las cuentas atrás y el modo reposo. La copia personal usa la hora real; fuera del horario lectivo es normal que no muestre una clase activa.

Si no aparece un cambio, comprueba que abriste la carpeta correcta y recarga. Si la página queda en blanco, recupera el archivo afectado del ZIP original o pide a ChatGPT que revise el error.

Para probar funciones sin conexión, necesitas HTTPS o un servidor local. Si ya tienes Python instalado, abre una terminal en la carpeta y ejecuta:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Abre http://localhost:8000 en el navegador y pulsa Ctrl + C en la terminal cuando acabes. En Windows, si python no funciona, prueba py en su lugar. Este paso es opcional: puedes seguir sin instalar nada.

### Crea un repositorio privado en GitHub

Un repositorio es una carpeta en internet que guarda los archivos y el historial de sus cambios.

- Inicia sesión en [GitHub](https://github.com/) y abre [Nuevo repositorio](https://github.com/new).
- Escribe un nombre genérico, como mi-horario.
- Selecciona **Private** y pulsa Create repository.
- Comprueba que el repositorio es privado.

![Ilustración: selecciona Private antes de crear el repositorio](capturas/ui-github-privado.svg)

En el repositorio vacío, pulsa el enlace para subir archivos. Si ya tiene contenido, utiliza Add file → Upload files. Arrastra los archivos y carpetas extraídos (no el ZIP) y pulsa Commit changes para guardar.

Comprueba que index.html y calendar.html aparecen en la raíz, junto con data, assets, src, pwa y LICENSE. No subas las fotos originales, contraseñas ni datos personales innecesarios. Para el primer despliegue usa una copia con datos ficticios hasta comprobar la protección de acceso.

## 5. Publicamos con Vercel y usamos el horario

Vercel convierte esos archivos en una web que puedes abrir desde cualquier dispositivo autorizado. El repositorio privado no basta para proteger la web: hay que activar también la autenticación del despliegue.

Entra en [Vercel](https://vercel.com/), inicia sesión y selecciona Add New → Project o la opción de importar un proyecto. Conecta GitHub, autoriza únicamente el repositorio necesario y elige mi-horario.

### Configura el proyecto

| Ajuste | Valor |
| --- | --- |
| Framework Preset | Other |
| Root Directory | Raíz del repositorio |
| Build Command | Sin comando |
| Output Directory | Raíz (.) |

Pulsa Deploy con datos ficticios. Vercel creará una dirección parecida a mi-horario.vercel.app.

### Protege la web antes de usar datos reales

En los ajustes del proyecto, busca Deployment Protection. Activa Vercel Authentication y elige todos los despliegues (All Deployments), incluida producción, si tu cuenta ofrece esa opción. Guarda los cambios y comprueba que no hay excepciones públicas.

![Ilustración: protección de todos los despliegues en Vercel](capturas/ui-vercel-privacidad.svg)

Abre una ventana de incógnito sin iniciar sesión. Intenta acceder a tu dominio y a las rutas /index.html, /calendar.html, /data/schedule.js y /data/calendar.js. Todas deben pedir autorización sin mostrar su contenido. Revisa también otros dominios o despliegues del proyecto.

Si cualquiera de estas rutas es pública o tu plan no ofrece protección de producción, no publiques tus datos reales. Puedes conservar el horario en tu ordenador. Una contraseña añadida solo con JavaScript no protege los archivos.

### Tenlo siempre a mano

Cuando la privacidad esté comprobada, sube tu versión personalizada al repositorio privado. Vercel suele actualizar el proyecto automáticamente si está conectado a la rama principal; verifica el nuevo despliegue y que la protección sigue activa.

Abre tu dirección de producción (no el panel de Vercel), inicia sesión y guarda la web como favorito. En Chrome, pulsa la estrella de la barra de direcciones o Ctrl + D (Cmd + D en Mac). Puedes elegir Barra de marcadores y mostrarla con Ctrl + Mayús + B (Cmd + Mayús + B en Mac). En móvil, utiliza Añadir a pantalla de inicio si el navegador lo permite.

Un marcador no elimina la autenticación. Evita instalar el horario en equipos compartidos: la aplicación puede conservar archivos para funcionar sin conexión aunque cierres sesión.

### Actualiza tu horario cuando quieras

Vuelve a ChatGPT con el ZIP más reciente, pide el cambio, descarga el resultado y sustituye los archivos correspondientes en GitHub. Espera al nuevo despliegue y comprueba que el horario sigue funcionando y protegido.

Ya tienes tu horario listo para usar cada día.
