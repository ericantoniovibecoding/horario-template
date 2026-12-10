# Crea tu horario con ChatGPT

En seis pasos tendrás tu propio horario escolar, con tus clases, calendario y diseño. No necesitas saber programar.

**Qué necesitas:** el ZIP de la plantilla, ChatGPT con acceso a archivos y, si quieres publicar tu horario, un ordenador, GitHub y Vercel.

## 1. Envía el ZIP a ChatGPT

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Un ZIP es un archivo que contiene todos los archivos del horario. Descárgalo y no lo descomprimas todavía.

Abre [ChatGPT](https://chatgpt.com/), crea un chat y pulsa + para adjuntar el ZIP.

![Adjunta el ZIP en ChatGPT (ilustración)](capturas/ui-chat-zip.svg)

Copia este mensaje y envíalo junto con el archivo:

```text
Te envío una plantilla de horario escolar.
¿Puedes abrir este ZIP, modificar sus archivos
y devolverme un ZIP actualizado?
```

Si ChatGPT no puede abrirlo, descomprime una copia y adjunta los archivos que te pida. Guarda el ZIP original.

## 2. Añade tu horario y calendario

En el mismo chat, envía dos fotos:

- Una de tu horario, donde se vean las clases, las horas y los recreos.
- Otra del calendario escolar, con las vacaciones, los festivos y las fechas importantes.

Puedes usar tus asignaturas, horas y fechas reales. No hace falta incluir datos que identifiquen a personas o al centro.

![Adjunta las dos fotos (ilustración)](capturas/ui-chat-fotos.svg)

```text
Adapta la plantilla a estas dos fotos.
La primera es mi horario y la segunda mi calendario.
Respeta las clases, las horas y las fechas.
Distingue los días sin clase de los eventos normales.
Pregúntame si hay algún dato que no se entiende.
Conserva las funciones originales y el modo reposo.
```

Pide un resumen de los cambios y comprueba que las clases y las fechas sean correctas.

![Vista semanal con clases de muestra](capturas/03-semana.png)

## 3. Cambia el diseño a tu gusto

Ahora puedes pedirle a ChatGPT que cambie los colores, la letra, el reloj o la distribución del horario.

```text
Quiero cambiar el diseño de mi horario.
Me gustaría que tuviera este estilo: [describe tu idea].
Haz que se vea bien en móvil y ordenador.
Mantén mis clases, fechas y funciones.
```

### Modo reposo

El modo reposo muestra el reloj y la información de la clase actual en una pantalla más sencilla. Pulsa la luna o la tecla R para abrirlo. Pulsa S para activarlo, N para cancelar y Esc para salir.

![Vista del modo reposo](capturas/08-reposo.png)

```text
Quiero personalizar el modo reposo.
Quiero ver [indica qué información].
El diseño debe ser [describe cómo lo quieres].
Mantén el reloj, las cuentas atrás y la opción de salir.
```

Puedes pedir más cambios hasta que el horario quede a tu gusto.

## 4. Descarga el horario y súbelo a GitHub

Cuando hayas terminado, pide a ChatGPT todos los archivos actualizados.

```text
Dame el ZIP completo de mi horario con todos los cambios.
Conserva los archivos necesarios y la licencia.
No añadas el tutorial ni la simulación.
Si no puedes darme un ZIP, entrega los archivos
modificados completos e indica dónde colocarlos.
```

Descarga el ZIP y descomprímelo. En Windows, haz clic derecho y pulsa Extraer todo. En Mac, haz doble clic.

Si recibes archivos sueltos, descomprime una copia del ZIP original y sustituye los archivos correspondientes.

Abre index.html y comprueba que el horario, el calendario y el modo reposo funcionan.

### Crea un repositorio privado

Un repositorio es una carpeta de archivos que se guarda en GitHub.

- Abre [Nuevo repositorio](https://github.com/new).
- Escribe un nombre.
- Selecciona **Private** (privado) y pulsa Create repository (crear repositorio).

![Selecciona Private en GitHub (ilustración)](capturas/ui-github-privado.svg)

Pulsa Upload files (subir archivos) y sube el contenido de la carpeta que has extraído, no el ZIP cerrado. El archivo index.html debe quedar en la raíz del repositorio. Pulsa Commit changes (guardar cambios).

Ya tienes tu horario en un repositorio privado. Ahora vamos a convertirlo en una web privada.

## 5. Publica con Vercel

Vercel convierte los archivos de GitHub en una página web que puedes abrir desde el navegador.

### Crea tu proyecto

Entra en [Vercel](https://vercel.com/) e inicia sesión con tu cuenta de GitHub.

- Pulsa Add New → Project (nuevo proyecto).
- Conecta GitHub si todavía no lo has hecho.
- Selecciona tu repositorio y pulsa Import.
- En Framework Preset, elige Other. Deja Root Directory en la raíz y el comando de compilación vacío. Si te pide Output Directory, indica un punto (.).

Pulsa Deploy (publicar) para crear el proyecto. Si todavía no tienes activada la protección para todos los despliegues, crea primero el proyecto con una copia de la plantilla original, sin tus datos personales.

### Haz que tu web sea privada

Desde el panel de Vercel, entra en el proyecto que acabas de crear.

- Abre Security → Deployment Protection.
- Activa Vercel Authentication.
- Selecciona All Deployments (todos los despliegues) y guarda los cambios.

![Protección de acceso en Vercel (ilustración)](capturas/ui-vercel-privacidad.svg)

Con esta opción, Vercel pedirá iniciar sesión con una cuenta autorizada para entrar en tu horario. No concedas acceso a otras personas si quieres utilizarlo solo tú.

Comprueba en incógnito que la web y sus archivos piden iniciar sesión. Si creaste el proyecto con la plantilla original, conecta ahora tu repositorio personalizado desde Settings → Git. Si la protección no está disponible, no publiques tu horario real.

### Abre tu horario

Pulsa Visit para abrir tu web. Guarda esa dirección: es el enlace de tu horario, no el del panel de Vercel.

Cuando guardes cambios en el repositorio de GitHub, Vercel normalmente actualizará la web de forma automática.

## 6. Cómo tenerlo a mano

Abre tu horario en Chrome desde el ordenador.

### Guarda la página

Pulsa la estrella que aparece a la derecha de la barra de direcciones.

![Estrella de Chrome (ilustración)](capturas/chrome-01-estrella.svg)

Escribe un nombre, selecciona Barra de marcadores y pulsa Listo.

![Guardar el marcador (ilustración)](capturas/chrome-02-guardar.svg)

### Abre el horario con un clic

Si no ves los marcadores, pulsa Ctrl + Mayús + B en Windows o Linux, o Cmd + Mayús + B en Mac.

![Barra de marcadores de Chrome (ilustración)](capturas/chrome-03-barra.svg)

¡Listo! Ya puedes abrir tu horario desde los marcadores. Si Vercel te pide iniciar sesión, usa tu cuenta autorizada.
