# Personaliza el horario con ChatGPT y GitHub

Esta opción sirve si quieres pedir cambios varias veces sin tener que adjuntar los mismos archivos. GitHub guarda tu código; la conexión de ChatGPT permite consultarlo. No es lo mismo que publicar una web.

**Qué necesitas:** una cuenta de GitHub, una cuenta de ChatGPT con acceso a la conexión y el ZIP personal. Si no aparece GitHub en tu cuenta, sigue [el método sin conector](CHATGPT_ARCHIVOS.md).

Las imágenes de los pasos son ilustraciones orientativas. Las capturas del horario muestran la demostración real con datos ficticios.

## 1. Prepara los archivos

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

En Descargas, haz clic derecho en el ZIP y elige Extraer todo. Conserva una copia de la carpeta original.

![Ilustración: extraer la plantilla descargada](capturas/paso-extraer.svg)

## 2. Crea un repositorio privado

Un repositorio es una carpeta de archivos guardada en GitHub. Entra en [Crear repositorio](https://github.com/new), escribe un nombre como `mi-horario`, selecciona **Private** (privado) y pulsa Create repository.

![Ilustración: nombre del repositorio y opción Private](capturas/paso-github.svg)

En el repositorio nuevo, busca la opción de subir archivos (Add file → Upload files, o el enlace de subida de la pantalla inicial). Arrastra el contenido de la carpeta extraída, incluyendo sus subcarpetas, no el ZIP. Pulsa Commit changes para guardar. Comprueba que `index.html` está en la primera pantalla del repositorio, no dentro de otra carpeta.

![Ilustración: estructura de archivos que debe aparecer en el repositorio](capturas/paso-subir.svg)

De momento deja los datos ficticios. No subas el PDF original de tu centro ni hagas público el repositorio.

## 3. Conecta GitHub a ChatGPT

Abre ChatGPT. En Configuración, busca las aplicaciones o complementos y localiza GitHub. Pulsa la opción de conectar, si está disponible. GitHub abrirá una pantalla de autorización.

![Ilustración: buscar GitHub y autorizar únicamente el repositorio personal](capturas/paso-conector.svg)

Selecciona únicamente tu repositorio privado. No concedas acceso a todos tus proyectos si no lo necesitas. Regresa al chat y utiliza GitHub en una experiencia compatible. Los nombres de los botones pueden cambiar; consulta la [ayuda oficial de OpenAI](https://help.openai.com/es-es/articles/11145903-connecting-github-to-chatgpt).

La conexión habitual permite leer el código. Para editarlo y guardar cambios directamente en GitHub necesitas una herramienta con escritura, como Codex, si está disponible. No hace falta tener escritura para seguir el tutorial.

## 4. Comprueba la conexión

Copia este mensaje en ChatGPT y sustituye `[usuario/repo]` por el nombre que aparece en tu repositorio.

```text
Lee únicamente mi repositorio privado [usuario/repo].
Abre data/schedule.js y data/calendar.js.
Dime qué asignaturas y fechas de ejemplo aparecen.
No modifiques nada todavía.
```

Si ChatGPT no encuentra la carpeta, revisa los permisos y la cuenta de GitHub. No cambies el repositorio a público.

## 5. Pídele que adapte tu horario

Prepara las clases en una tabla sencilla con día, inicio, fin y asignatura. Añade las fechas de vacaciones y festivos que hayas comprobado. Comparte solo la información necesaria; puedes usar ejemplos inventados para la primera prueba.

```text
Trabaja solo en mi repositorio privado [usuario/repo].
Cambia data/schedule.js con las clases de mi tabla
y data/calendar.js con las fechas que te doy.
No inventes clases, festivos ni vacaciones.
Mantén el diseño y las funciones del horario.
No añadas el blog ni la simulación.
Si solo tienes permiso de lectura, devuelve los dos
archivos completos. Si tienes escritura, prepara
los cambios en una rama para que los revise.

Horario: [pega tu tabla]
Calendario: [pega las fechas confirmadas]
```

![Captura real de la vista semanal que debes revisar](capturas/03-semana.png)

Para pedir otros cambios (zona fija, diseño o atajos), utiliza [Prompts de referencia](IA.md).

## 6. Guarda y revisa

Si ChatGPT te devuelve código, abre el archivo correspondiente de tu carpeta local, sustituye su contenido y guarda. Después sube el archivo modificado a la misma ruta de tu repositorio privado.

Si estás usando Codex con escritura, revisa la propuesta de cambios antes de incorporarla a `main` (la rama principal). No aceptes cambios que no hayas entendido. Comprueba que solo se han modificado los archivos previstos.

Sigue [Pruebas en local](INSTALACION.md) para comprobar las clases y el calendario. Si cambias archivos, recuerda revisar la versión de caché.

## 7. Publica el horario con privacidad

Sigue [Publicación privada](VERCEL.md). La conexión GitHub–Vercel sirve para alojar tu web; la de GitHub–ChatGPT sirve para trabajar con el código. Son conexiones distintas.

Comprueba la protección de Vercel con datos ficticios antes de introducir datos reales. Luego guarda el enlace en [Marcadores de Chrome](ACCESO_RAPIDO.md).

## Si algo no funciona

Si GitHub no aparece en ChatGPT, puedes utilizar el [método sin conector](CHATGPT_ARCHIVOS.md) sin perder tus archivos. Si el código no se modifica, comprueba si tu herramienta tiene escritura. No envíes contraseñas ni tokens para intentar resolver el problema.

[Elegir otro método](../README.md)
