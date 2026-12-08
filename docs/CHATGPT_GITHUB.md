# ChatGPT con GitHub

Este método te permite tener tu proyecto guardado en un repositorio privado y pedir cambios sobre él. Es cómodo si vas a modificar el horario varias veces durante el curso.

**Qué necesitas:** una cuenta de GitHub, el ZIP personal y acceso a la conexión de GitHub en ChatGPT. Recomiendo ChatGPT Plus si vas a trabajar con el código con frecuencia. La disponibilidad del conector depende del plan y de la experiencia que uses; compruébala antes de pagar. Los planes de pago también tienen límites.

Las ilustraciones indican dónde actuar. Las capturas reales muestran el horario de demostración, con datos ficticios.

## 1. Crea primero tu repositorio privado

Entra en [GitHub: crear repositorio](https://github.com/new). Un repositorio es como una carpeta de tu proyecto guardada en Internet.

- Escribe un nombre, por ejemplo mi-horario.
- Selecciona **Private** para que no sea público.
- Pulsa Create repository.

![Ilustración: crear un repositorio privado](capturas/paso-github.svg)

Comprueba que aparece Private junto al nombre. No uses el repositorio público de la plantilla para tus datos personales.

## 2. Descarga el horario y súbelo a tu repositorio

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

En Descargas, haz clic derecho sobre el ZIP y pulsa Extraer todo. El archivo comprimido contiene únicamente la aplicación, sin blog ni simulación.

![Ilustración: extraer la plantilla](capturas/paso-extraer.svg)

Abre tu repositorio privado. Busca Upload files (subir archivos) y arrastra el contenido de la carpeta extraída. Conserva todas las subcarpetas y pulsa Commit changes para guardar. No subas el ZIP como único archivo.

![Ilustración: index.html debe quedar en la raíz del repositorio](capturas/paso-subir.svg)

Deja las clases de ejemplo por ahora. Así puedes probar la conexión y la privacidad sin compartir tu horario real.

## 3. Conecta GitHub a ChatGPT

Abre ChatGPT y entra en Configuración. Busca GitHub entre las aplicaciones o complementos y pulsa Conectar si la opción aparece. GitHub te pedirá autorización.

![Ilustración: autorizar únicamente tu repositorio](capturas/paso-conector.svg)

Selecciona solo el repositorio privado que acabas de crear. Vuelve al chat y pide que lo consulte. Puedes copiar este mensaje y cambiar el nombre por el tuyo:

```text
Consulta mi repositorio privado [usuario/repo].
Lee los archivos del horario y dime cómo está organizado.
No hagas cambios todavía.
```

Si no aparece el conector, revisa [la ayuda oficial de OpenAI](https://help.openai.com/es-es/articles/11145903-connecting-github-to-chatgpt). Puedes utilizar el método sin conector si tu cuenta no tiene acceso.

## 4. Pide los cambios que quieras en tu repositorio

Cuando ChatGPT haya encontrado el proyecto, ya puedes explicarle cómo quieres tu horario. No necesitas adjuntar otra vez los archivos que puede leer. Empieza con un cambio sencillo y comprueba el resultado antes de pedir otro.

```text
Trabaja únicamente en mi repositorio privado [usuario/repo].
Quiero adaptar las clases y el calendario a mis datos.
Mantén el diseño y las funciones originales.
No añadas simulación ni documentación.
No inventes fechas ni asignaturas.

Estos son los cambios que quiero:
[explica tus clases, fechas y preferencias]

Si tienes escritura, prepara los cambios en una rama.
Si solo puedes leer, devuélveme los archivos completos.
Dime qué has cambiado y cómo comprobarlo.
```

Puedes pedir que cambie el nombre, las asignaturas, la zona horaria o los atajos. Para más ejemplos, consulta [Prompts de referencia](IA.md).

La conexión habitual de GitHub permite leer el código. Para guardar cambios directamente necesitas una herramienta con permisos de escritura, como Codex. Si solo tienes lectura, guarda los archivos que te entregue ChatGPT y súbelos tú.

## 5. Revisa los cambios

No hace falta aceptar todo lo que propone la IA. Si prepara una rama, revisa los archivos modificados antes de incorporarlos a main, que es la versión principal.

![Ilustración: guardar los archivos que devuelve ChatGPT](capturas/paso-guardar.svg)

Abre el horario y comprueba la vista semanal, el calendario y el reloj. Si un cambio no funciona, pide que revise el problema sin modificar otras funciones. [Cómo probarlo en tu ordenador](INSTALACION.md).

![Captura real: resultado de ejemplo en la vista semanal](capturas/03-semana.png)

## 6. Publica el horario y mantenlo privado

Para abrirlo desde el móvil y el ordenador, conecta el repositorio a Vercel siguiendo [Publicación privada](VERCEL.md). La conexión de GitHub con ChatGPT no publica la web por sí sola.

![Ilustración: proteger el acceso a la web](capturas/paso-proteccion.svg)

Comprueba con datos ficticios que la web solicita iniciar sesión antes de añadir tus datos reales. Evita compartir contraseñas, tokens o documentos que identifiquen a otras personas.

Después guarda el enlace del horario en [los marcadores de Chrome](ACCESO_RAPIDO.md). Los próximos cambios los podrás pedir desde tu proyecto conectado.

[Elegir otro método](../README.md)
