# ChatGPT con GitHub

Dificultad: Fácil. Crea una copia privada y pide cambios sin tener que aprender a programar. Para guardar cambios directamente necesitas una herramienta con escritura, como Codex si está disponible.

**Qué necesitas:** una cuenta de GitHub, ChatGPT, un navegador y un ordenador para preparar los archivos. No necesitas instalar Git.

## 1. Descarga la plantilla

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Un ZIP es una carpeta comprimida. Guárdalo en Descargas y conserva el original como copia de seguridad.

- En Windows, haz clic derecho en el ZIP y elige **Extraer todo**.
- En macOS, haz doble clic en el ZIP.
- Abre la carpeta extraída y localiza index.html, calendar.html y las carpetas data, assets y src.

La plantilla ya funciona y contiene datos ficticios. No necesitas descargar todo el repositorio público.

[Qué contiene la plantilla](SOLO_HORARIO.md).

## 2. Crea tu repositorio privado

Un repositorio es una carpeta en GitHub que guarda archivos y su historial de cambios.

- Inicia sesión en [GitHub](https://github.com/).
- Abre [Crear repositorio](https://github.com/new).
- Escribe un nombre genérico, por ejemplo mi-horario.
- Selecciona **Private**. Deja sin añadir README, gitignore ni licencia: el ZIP ya contiene su licencia.
- Pulsa Create repository.

![Ilustración orientativa: selecciona Private antes de crear el repositorio](capturas/ui-github-privado.svg)

Comprueba que aparece Private junto al nombre. No uses un fork público ni subas información personal todavía.

[Guía oficial de GitHub](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository).

## 3. Sube los archivos

- Abre tu repositorio vacío y busca el enlace para subir archivos. Si ya tiene contenido, utiliza Add file → Upload files.
- Abre la carpeta extraída del ZIP y selecciona su contenido completo, incluidas las subcarpetas.
- Arrástralo a GitHub y espera a que termine la subida.
- Escribe un mensaje como Añadir plantilla original y pulsa Commit changes.

Un commit es una versión guardada de los archivos.

![Ilustración orientativa: subir archivos a GitHub](capturas/ui-github-archivos.svg)

**Comprueba:** index.html y calendar.html deben aparecer al abrir el repositorio, junto a data y assets. No subas el ZIP sin extraer ni una carpeta adicional que los esconda.

[Guía oficial para subir archivos](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).

## 4. Conecta GitHub a ChatGPT

- Abre ChatGPT e inicia sesión.
- Ve a Configuración → Complementos (o Aplicaciones, según la interfaz).
- Busca GitHub y selecciona Conectar si está disponible.
- En GitHub, revisa la cuenta y los permisos solicitados.
- Autoriza únicamente tu repositorio mi-horario, si se ofrece esa selección.

![Ilustración orientativa: autoriza solo el repositorio necesario](capturas/ui-github-conectar.svg)

La posición de los botones y la disponibilidad pueden variar según el plan y la modalidad. No compartas contraseñas ni tokens.

[Instrucciones oficiales de OpenAI](https://help.openai.com/es-es/articles/11145903-connecting-github-to-chatgpt).

## 5. Comprueba los permisos

Abre una conversación que tenga acceso a GitHub y copia este mensaje. Sustituye usuario/mi-horario por el nombre completo de tu repositorio.

```text
Consulta mi repositorio privado [usuario/mi-horario].
Comprueba si puedes leer data/schedule.js y data/calendar.js.
¿Puedes también guardar cambios en GitHub o solo leer?
No modifiques nada todavía.
```

La conexión habitual de GitHub en ChatGPT permite leer el código. Para editarlo y enviarlo directamente, OpenAI recomienda Codex. Si dispones de una integración con escritura, comprueba los permisos reales antes de usarla.

Si usas Codex, selecciona tu repositorio autorizado y configura su entorno siguiendo la [guía oficial](https://help.openai.com/en/articles/20001545-using-codex-cloud). No concedas acceso a repositorios que no necesites.

Si el repositorio no aparece, revisa la cuenta y los repositorios autorizados en la configuración de GitHub. Si solo puedes leer, usa [ChatGPT sin GitHub](CHATGPT_ARCHIVOS.md) o guarda los archivos manualmente. Nunca hagas público el repositorio para resolver un problema de acceso.

## 6. Pide tu horario semanal

Empieza con un cambio pequeño. Escribe las clases y horas, o adjunta una imagen legible que no muestre nombres, centro educativo ni otros datos identificativos. Usa ejemplos ficticios para probar.

```text
En mi repositorio privado [usuario/mi-horario],
personaliza únicamente data/schedule.js.
Estas son mis clases y horas: [datos o imagen].
Respeta los días, el recreo y las horas.
Si algo no se entiende, pregunta antes de inventarlo.
Conserva las funciones y el diseño originales.
Prepara los cambios y dime cómo revisarlos.
```

![Captura real: resultado de ejemplo en la vista semanal](capturas/03-semana.png)

## 7. Pide tu calendario

Prepara las fechas de inicio y fin del curso, vacaciones, festivos y eventos. Si utilizas imágenes, incluye todos los meses y la leyenda, pero elimina los datos personales.

```text
En [usuario/mi-horario], actualiza data/calendar.js.
Inicio y fin del curso: [fechas].
Vacaciones y festivos: [fechas].
Eventos: [fechas y descripción].
Distingue los días sin clases de los eventos.
No inventes fechas ni cambies las asignaturas.
Conserva el resto de la plantilla y revisa los datos.
```

![Captura real: calendario de ejemplo con vacaciones ficticias](capturas/04-vacaciones.png)

## 8. Revisa y guarda los cambios

Una propuesta de cambios (pull request) permite ver qué se ha modificado antes de incorporarlo a la rama principal, normalmente main.

- Si se creó una propuesta, abre Files changed y comprueba los archivos.
- Verifica que solo cambió lo solicitado.
- Si estás conforme, incorpora la propuesta con Merge pull request o pide que se guarde el cambio, si la herramienta tiene escritura.

```text
He revisado los cambios y estoy conforme.
Guárdalos en la rama principal de [usuario/mi-horario],
si tienes permiso. No cambies otros archivos.
Indica los archivos modificados y el enlace o SHA del commit.
Si no puedes guardar, devuélveme los archivos completos.
```

Abre GitHub y comprueba el historial de commits y el contenido de data/schedule.js y data/calendar.js. Un mensaje de la IA no sustituye esta comprobación.

## 9. Prueba el resultado

Descarga tu repositorio actualizado desde Code → Download ZIP, extráelo en una carpeta nueva y abre index.html. Si trabajas con una propuesta sin integrar, comprueba que descargas la rama correcta.

- Pulsa Semana y revisa las asignaturas y horas.
- Abre Calendario y selecciona un festivo y una fecha normal.
- Comprueba que el reloj y el reposo siguen funcionando.

![Captura real: horario diario con datos ficticios](capturas/02-dia.png)

Si algo falla, indica a ChatGPT el día, la hora, el resultado y lo que esperabas. Para funciones sin conexión, sigue [Pruebas en local](INSTALACION.md).

## 10. Soluciona problemas

- GitHub no aparece: comprueba la disponibilidad en tu cuenta o utiliza el método por archivos.
- No hay permisos: solicita acceso únicamente por los mecanismos oficiales o guarda los archivos tú.
- Los cambios no aparecen: comprueba la rama, el último commit y que abriste la copia correcta.
- La página queda en blanco: revisa los cambios o recupera el archivo original del ZIP.
- Quieres cambiar otra cosa: pide un cambio pequeño sobre la versión actual. [Más prompts](IA.md).

## 11. Usa el horario en privado (opcional)

Si solo lo usas en tu ordenador, ya has terminado. Para consultarlo desde otros dispositivos, sigue [Publicación privada](VERCEL.md).

Un repositorio privado no protege automáticamente una web publicada. Prueba la autenticación con datos ficticios desde una ventana privada antes de incorporar datos reales. No utilices GitHub Pages para publicar un horario personal.

[Acceso rápido](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
