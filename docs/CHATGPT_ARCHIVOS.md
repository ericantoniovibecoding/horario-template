# Crea tu horario con ChatGPT

Puedes hacerlo sin saber programar. Sigue los pasos en orden y marca cada uno cuando lo termines.

**Qué necesitas:** el ZIP, ChatGPT y una copia de tu horario y calendario. Para publicarlo también necesitarás GitHub y Vercel.

## 1. Descarga y envía la plantilla

[Descargar plantilla (ZIP)](../descargas/horario-personal.zip)

Abre [ChatGPT](https://chatgpt.com/) y adjunta el ZIP con el botón +. No lo descomprimas todavía.

![Dónde adjuntar el ZIP (ilustración)](capturas/ui-chat-zip.svg)

Envía este mensaje:

```text
Esta es una plantilla de horario. Quiero personalizarla. ¿Puedes modificar los archivos y devolverme el ZIP completo?
```

Guarda una copia del ZIP original. Si no puede abrirlo, extrae una copia y adjunta los archivos que te pida.

## 2. Añade tus clases y fechas

En el mismo chat, adjunta dos fotos:

- Tu horario, con las asignaturas, horas y recreos.
- Tu calendario escolar, con festivos y vacaciones.

Recorta nombres, datos del centro y otra información que no haga falta.

![Cómo adjuntar las fotos (ilustración)](capturas/ui-chat-fotos.svg)

```text
Adapta la plantilla a estas fotos. Respeta las clases, las horas, los recreos y las fechas. Distingue los festivos de los eventos normales. Pregúntame si algo no se entiende y conserva las funciones originales.
```

Comprueba las clases y las fechas antes de seguir.

## 3. Elige el diseño

Dile a ChatGPT qué colores, letra y estilo quieres. Puedes dejar el diseño original si te gusta.

```text
Cambia el diseño a este estilo: [describe tu idea]. Que se vea bien en el móvil y el ordenador, sin cambiar mis clases ni las funciones.
```

### Modo reposo (opcional)

Es la pantalla sencilla con el reloj. Abre con la luna o R; pulsa S para activar, N para cancelar y Esc para salir. Si quieres cambiarlo, describe también cómo debe verse.

![Ejemplo del modo reposo](capturas/08-reposo.png)

## 4. Guarda los archivos en GitHub

Pide el ZIP final:

```text
Dame el ZIP completo con los cambios, la licencia y los archivos necesarios. No incluyas el tutorial ni la simulación. Si no puedes generar un ZIP, dame los archivos modificados completos y dime dónde van.
```

- Descarga el ZIP y extráelo. Si recibes archivos sueltos, sustitúyelos en una copia de la plantilla original.
- Prueba el horario, el calendario y el modo reposo. Si el navegador bloquea funciones al abrir index.html, pide a ChatGPT que te explique cómo abrir el horario con un servidor local.
- Abre [Nuevo repositorio](https://github.com/new). Ponle un nombre y selecciona Private.
- Usa Upload files para subir los archivos extraídos, no el ZIP. index.html debe quedar en la raíz.
- Pulsa Commit changes para guardarlos.

![Selecciona Private (ilustración)](capturas/ui-github-privado.svg)

## 5. Publica el horario (opcional)

Puedes usar el horario sin publicarlo. Si quieres abrirlo desde internet, entra en [Vercel](https://vercel.com/) con GitHub.

**Importante:** un repositorio privado no hace que la web sea privada. Antes de publicar datos reales, prueba con una copia de la plantilla que solo tenga datos ficticios.

- Crea un proyecto (Add New → Project) e importa el repositorio de prueba.
- Elige Other como framework. Deja la raíz del proyecto y la compilación sin configurar; si pide Output Directory, indica un punto (.).
- Pulsa Deploy.
- En Security → Deployment Protection, activa Vercel Authentication para All Deployments.

![Protección de acceso (ilustración)](capturas/ui-vercel-privacidad.svg)

Abre la dirección de la web y de sus archivos de datos en incógnito. Deben pedir iniciar sesión. Solo entonces conecta tu repositorio privado personalizado desde Settings → Git y vuelve a comprobarlo.

Si tu plan no permite proteger todos los despliegues, no publiques tus datos reales. Puedes seguir usando los archivos en local.

## 6. Guarda el enlace

Si has publicado el horario, abre su enlace en Chrome.

- Pulsa la estrella de la barra de direcciones.
- Ponle un nombre y elige Barra de marcadores.
- Pulsa Listo.

![Cómo guardar un marcador (ilustración)](capturas/chrome-02-guardar.svg)

Si no ves la barra, pulsa Ctrl + Mayús + B (Windows o Linux) o Cmd + Mayús + B (Mac).

Ya puedes abrir tu horario desde los marcadores. Si lo usas en local, conserva la carpeta de archivos y ábrelo desde allí.
