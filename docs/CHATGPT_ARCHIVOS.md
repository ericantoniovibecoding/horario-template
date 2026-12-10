# Crea tu horario con ChatGPT

Personaliza tus clases, tu calendario y el diseño de tu horario sin programar. Si quieres, podrás abrirlo desde el móvil con Vercel.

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

Si no puede abrirlo, extrae una copia y envía los archivos necesarios. Las herramientas de archivos pueden variar según tu cuenta.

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
- Ponle un nombre, por ejemplo mi-horario.
- Selecciona **Private** y pulsa Create repository.

![Ejemplo: crea un repositorio privado](capturas/ui-github-privado.svg)

Guarda tu ZIP personalizado para el último paso. Primero, extrae el ZIP original de la plantilla y sube sus archivos a tu repositorio con Upload files (o Add file → Upload files). Pulsa Commit changes.

Comprueba que index.html y calendar.html están en la raíz y que las carpetas data, assets, src y pwa siguen intactas. Conserva LICENSE. No subas fotos originales ni contraseñas.

La plantilla original sirve para comprobar que la web es privada sin exponer tu horario real. No tendrás que volver a personalizar nada.

## 5. Publica con Vercel

- Entra en [Vercel](https://vercel.com/) con tu cuenta de GitHub.
- Pulsa Add New → Project e importa tu repositorio privado.
- Selecciona Other en Framework Preset. Si te pide un comando de compilación, déjalo vacío. La carpeta de salida es la raíz (.).
- Pulsa Deploy con la plantilla original. Vercel te dará el enlace de tu horario.

### Haz que sea privado

En el menú del proyecto, abre Security → Deployment Protection. Activa Vercel Authentication y selecciona All Deployments, incluida producción, si está disponible en tu cuenta.

![Ejemplo: protege tu web en Vercel](capturas/ui-vercel-privacidad.svg)

Abre el enlace en una ventana de incógnito. Comprueba que pide iniciar sesión, también al abrir calendar.html, data/schedule.js y data/calendar.js. Comprueba todos los dominios del proyecto.

**Si la web no está protegida, no subas datos reales.** Cuando compruebes que es privada, sube tu ZIP personalizado (extraído) a GitHub y revisa que Vercel lo actualiza sin perder la protección.

Guarda el enlace en favoritos o en la pantalla de inicio de tu móvil personal. Evita instalarlo en equipos compartidos.

Las capturas muestran datos ficticios. Los botones de otros servicios son orientativos.
