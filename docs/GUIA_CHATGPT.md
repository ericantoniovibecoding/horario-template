# Guía general de personalización

Puedes adaptar el horario con ChatGPT sin empezar a programar desde cero. Elige el método que tengas disponible: [con GitHub](CHATGPT_GITHUB.md) o [sin conector](CHATGPT_ARCHIVOS.md). Los dos utilizan la misma plantilla.

## 1. Empieza con la plantilla

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

El ZIP incluye el horario, el calendario y todos sus archivos. Incluye el tema CMD actualizado, con paneles rectos y barra de progreso continua. No contiene la documentación ni el modo simulación. Conserva una copia original para recuperar los cambios si algo falla.

Puedes cambiar las asignaturas, las horas, las vacaciones, los colores, la zona horaria, los botones y los atajos. Explica a ChatGPT qué quieres modificar y qué quieres conservar.

![Captura real: vista diaria de la demostración con datos ficticios](capturas/02-dia.png)

## 2. Prepara la información

Adjunta una foto legible de tu horario semanal en la que se vean los días, las horas y las asignaturas. Para el calendario, prepara una foto del calendario completo del centro, con todos los meses del curso, los festivos, las vacaciones y la leyenda de colores. Si tiene varias páginas, adjunta todas las necesarias.

Oculta nombres, identificadores, nombre del centro y otros datos que no hagan falta para configurar las clases y las fechas. Si no puedes adjuntar las fotos, escribe los datos.

![Ilustración: las dos fotos adjuntas a ChatGPT](capturas/ui-chat-fotos.svg)

## 3. Copia un mensaje para empezar

Después de conectar tu repositorio o adjuntar el ZIP, copia este mensaje en ChatGPT y añade las fotos. En cada tutorial encontrarás también un mensaje adaptado a ese método.

```text
Personaliza mi copia del horario.

Mi horario: (Enviar foto de tu horario)
Mi calendario: (Enviar foto de tu calendario completo del centro)

Nombre: [nombre que quieras]
Zona horaria: [automática o tu zona]
Diseño y funciones: [describe los cambios]

Respeta las horas, días y fechas de las fotos.
Revisa la leyenda del calendario y no inventes datos.
Si algo no se lee bien, pregúntame.
Conserva las funciones que no te pida cambiar.
No añadas el blog ni la simulación.
Dime qué has cambiado y cómo comprobarlo.
```

Para cambiar una sola cosa basta con indicar qué quieres modificar. No tienes que rellenar todos los campos. Hay más ejemplos en [Prompts de referencia](IA.md).

## 4. Comprueba el resultado

Revisa las asignaturas en la vista semanal, las vacaciones en el calendario y el funcionamiento del reloj. Si algo no coincide, describe el error a ChatGPT y pide un cambio pequeño.

![Captura real: vista semanal de ejemplo](capturas/03-semana.png)

![Captura real: calendario de ejemplo](capturas/04-vacaciones.png)

Para abrirlo desde otros dispositivos, consulta [Publicación privada](VERCEL.md). Comprueba la protección con datos ficticios antes de subir información real. Si quieres modificar el código a mano, consulta [Edición manual](MANUAL.md).

[Volver a elegir método](../README.md)
