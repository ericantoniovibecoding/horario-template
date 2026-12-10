# Crea tu horario con ChatGPT

Personaliza tus clases, tu calendario y el diseño de tu horario sin programar. Podrás publicarlo en privado con Vercel y tenerlo siempre a mano en Chrome.

**Qué necesitas:** el ZIP de la plantilla, ChatGPT con acceso a archivos y, para publicar, un ordenador, GitHub y Vercel.

## 1. Envía el ZIP

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Abre [ChatGPT](https://chatgpt.com/) y pulsa + para adjuntar el ZIP. Envíalo sin descomprimir y conserva una copia original.

![Ejemplo: adjunta el ZIP en ChatGPT](capturas/ui-chat-zip.svg)

```text
Te envío una plantilla de horario escolar.
Abre el ZIP y confirma si puedes modificarlo
y devolverme un ZIP actualizado.
```

Si no puede abrirlo, extrae una copia y envía los archivos necesarios para los cambios. Las herramientas de archivos pueden variar según tu cuenta.

## 2. Añade tu horario y calendario

Envía dos fotos en el mismo chat:

- Tu horario semanal, con asignaturas, horas y recreos.
- Tu calendario escolar, con todos los meses, festivos, vacaciones y fechas importantes.

Usa tus asignaturas, horas y fechas reales desde el principio. No necesitas incluir nombres ni otros datos que identifiquen a personas o al centro. En el paso 5 veremos cómo proteger tu horario para que solo tú puedas acceder.

![Ejemplo: adjunta las dos fotos](capturas/ui-chat-fotos.svg)

```text
Personaliza el ZIP con estas fotos de mi horario y calendario.
Respeta las clases, las horas, los recreos y las fechas.
Distingue los días sin clase de los eventos normales.
Si falta información, pregúntame. No inventes datos.
Conserva las funciones originales y el modo reposo.
```

Pide un resumen y comprueba que todo coincide con tus datos.

![Vista semanal de ejemplo con datos ficticios](capturas/03-semana.png)

## 3. Cambia el diseño a tu gusto

Puedes cambiar el fondo, los colores, la letra, el tamaño del reloj, los botones o la distribución. Pide un cambio cada vez.

```text
Quiero un diseño nuevo con este estilo: [describe tu idea].
Adáptalo a móvil y ordenador.
Conserva mis clases, fechas y funciones.
```

### Modo reposo

Pulsa la luna junto al reloj o la tecla R. Pulsa S para activarlo, N para cancelar y Esc para salir.

![Modo reposo de la plantilla](capturas/08-reposo.png)

```text
Personaliza el modo reposo.
Quiero que muestre [indica qué información].
Usa este diseño: [describe tu idea].
Mantén el reloj, las cuentas atrás y la opción de salir.
```

También puedes pedir una zona horaria fija, nuevos atajos o un nombre para tu horario. Guarda una copia que funcione antes de hacer más cambios.

## 4. Descarga el resultado y súbelo a GitHub

Cuando tengas todo a tu gusto, pide el ZIP completo.

```text
Dame el ZIP final con todos los cambios.
Conserva los archivos, carpetas y licencia originales.
No añadas el blog ni la simulación.
Si no puedes crear el ZIP, entrega los archivos
modificados completos e indica sus rutas.
```

Descarga el archivo. Esta vez sí debes descomprimirlo. En Windows, haz clic derecho y elige Extraer todo; en Mac, haz doble clic.

Abre index.html en la carpeta extraída. Revisa las clases en Semana, las fechas en Calendario y el modo reposo. Si algo falla, pide a ChatGPT que lo corrija.

### Crea un repositorio privado

Un repositorio es una carpeta de archivos en GitHub.

- Abre [Nuevo repositorio](https://github.com/new).
- Ponle un nombre.
- Selecciona **Private** y pulsa Create repository.

![Ejemplo: crea un repositorio privado](capturas/ui-github-privado.svg)

Sube los archivos extraídos del ZIP que te dio ChatGPT con tu horario a ese repositorio privado. Pulsa Upload files y después Commit changes. En el siguiente paso veremos cómo convertirlo en una web privada a la que solo tengas acceso tú.

## 5. Publica con Vercel

- Entra en [Vercel](https://vercel.com/) con tu cuenta de GitHub.
- Antes de importar tu repositorio, abre los ajustes de tu equipo en Vercel. En Deployment Protection, selecciona Vercel Authentication y All Deployments como protección predeterminada.
- Pulsa Add New → Project e importa tu repositorio privado.
- Selecciona Other en Framework Preset. Deja vacío el comando de compilación y usa la raíz (.) como carpeta de salida.
- Cuando la protección esté configurada para todos los despliegues, pulsa Deploy. Vercel te dará el enlace de tu horario.

### Haz que sea privado

En Security → Deployment Protection, comprueba que Vercel Authentication y All Deployments están activos. No concedas acceso a otras personas si quieres usarlo solo tú.

![Protección de acceso en Vercel (ilustración)](capturas/ui-vercel-privacidad.svg)

Con esta opción, Vercel pedirá iniciar sesión con una cuenta autorizada. Comprueba en incógnito que la web y sus archivos están protegidos. Si no puedes activar la protección antes del primer despliegue, no publiques tu horario real.

## 6. Cómo tenerlo a mano

Abre el enlace de tu horario en Chrome desde el ordenador e inicia sesión si es necesario.

### Guarda la página

Pulsa la estrella situada a la derecha de la barra de direcciones.

![Pulsa la estrella de Chrome (ilustración)](capturas/chrome-01-estrella.svg)

Ponle un nombre al marcador, elige Barra de marcadores como carpeta y pulsa Listo.

![Elige la carpeta y guarda el marcador (ilustración)](capturas/chrome-02-guardar.svg)

### Abre el horario con un clic

Si no ves la barra de marcadores, pulsa Ctrl + Mayús + B en Windows o Linux, o Cmd + Mayús + B en Mac.

![Abre tu horario desde la barra de marcadores (ilustración)](capturas/chrome-03-barra.svg)

Ya puedes abrir tu horario con un clic. El marcador no elimina la protección: utiliza tu perfil personal de Chrome.
