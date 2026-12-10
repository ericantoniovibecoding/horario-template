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

Oculta el nombre del centro, nombres de personas y otros datos personales. También puedes escribir las fechas y las clases. Usa datos ficticios para las primeras pruebas.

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

En tu repositorio, pulsa Upload files (o Add file → Upload files). Sube los archivos y carpetas extraídos, no el ZIP. Pulsa Commit changes.

Comprueba que index.html y calendar.html están en la raíz y que las carpetas data, assets, src y pwa siguen intactas. Conserva LICENSE. No subas fotos originales ni contraseñas.

Usa una copia con datos ficticios para el primer despliegue.

## 5. Publica con Vercel

Entra en [Vercel](https://vercel.com/). Pulsa Add New → Project, conecta GitHub y selecciona tu repositorio privado.

| Ajuste | Valor |
| --- | --- |
| Framework Preset | Other |
| Root Directory | Raíz del repositorio |
| Build Command | Sin comando |
| Output Directory | Raíz (.) |

Pulsa Deploy con datos ficticios. Vercel te dará una dirección terminada en .vercel.app.

### Protege tu horario

Un repositorio privado no hace que la web sea privada automáticamente.

En los ajustes del proyecto, abre Deployment Protection. Activa Vercel Authentication y elige All Deployments, incluida producción, si tu cuenta lo permite.

![Ejemplo: protección de acceso en Vercel](capturas/ui-vercel-privacidad.svg)

Abre una ventana de incógnito sin iniciar sesión. Comprueba que tu web y las rutas /calendar.html, /data/schedule.js y /data/calendar.js piden autorización. Revisa también los demás dominios y despliegues.

**Si la protección no está disponible o los archivos se pueden ver sin iniciar sesión, no publiques tus datos reales.** Puedes usar el horario en tu ordenador.

### Abre tu horario cada día

Una vez comprobada la protección, sube tu versión personalizada al repositorio privado. Vercel actualizará la web si el despliegue automático está activo. Comprueba que sigue protegida.

Guarda la dirección en los favoritos del navegador o añádela a la pantalla de inicio del móvil. Evita instalarla en dispositivos compartidos: puede guardar archivos para funcionar sin conexión.

Para actualizar el horario, envía el último ZIP a ChatGPT, pide el cambio y sustituye los archivos correspondientes en GitHub.

Las capturas del horario contienen datos ficticios. Las imágenes de otros servicios son ilustraciones; sus botones pueden variar.
