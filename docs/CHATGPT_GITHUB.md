# ChatGPT con GitHub

Conecta tu repositorio para que ChatGPT pueda consultar el código sin adjuntar los mismos archivos cada vez.

**Necesitas:** GitHub, ChatGPT con acceso al conector y el ZIP personal.

Las ilustraciones explican los pasos. Las capturas del horario son reales y muestran datos ficticios.

## 1. Descarga la plantilla

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Abre Descargas, haz clic derecho en el ZIP y pulsa Extraer todo. Guarda una copia original.

![Ilustración: extraer la plantilla](capturas/paso-extraer.svg)

## 2. Crea tu repositorio privado

Entra en [GitHub: crear repositorio](https://github.com/new). Ponle un nombre, como mi-horario. Selecciona **Private** y pulsa Create repository.

![Ilustración: elegir un repositorio privado](capturas/paso-github.svg)

Sube el contenido de la carpeta extraída mediante Upload files y guarda con Commit changes. Conserva las subcarpetas y deja index.html en la raíz.

![Ilustración: estructura correcta del repositorio](capturas/paso-subir.svg)

De momento deja los datos ficticios.

## 3. Conecta GitHub a ChatGPT

- Abre Configuración de ChatGPT.
- Busca GitHub en aplicaciones o complementos.
- Pulsa Conectar si está disponible.
- Autoriza únicamente tu repositorio privado.

![Ilustración: conectar solo tu repositorio](capturas/paso-conector.svg)

La conexión habitual permite leer el código. Para editarlo directamente necesitas una herramienta con escritura, como Codex. Si no está disponible, utiliza los archivos que te devuelva ChatGPT.

[Ayuda oficial de OpenAI](https://help.openai.com/es-es/articles/11145903-connecting-github-to-chatgpt).

## 4. Pide tus cambios

Copia este mensaje y sustituye usuario/repo por tu repositorio:

```text
Lee únicamente mi repositorio privado [usuario/repo].
Abre data/schedule.js y data/calendar.js.
Dime qué datos contienen. No cambies nada todavía.
```

Si lo encuentra, copia el siguiente mensaje y añade tu tabla de clases y las fechas confirmadas.

```text
Trabaja solo en mi repositorio privado [usuario/repo].
Adapta data/schedule.js a mi tabla de clases.
Adapta data/calendar.js a mis fechas confirmadas.
No inventes datos. Conserva las funciones y el diseño.
No añadas el blog ni la simulación.
Si solo puedes leer, devuelve los archivos completos.
Si puedes escribir, prepara una rama para revisar.

Horario: [tabla]
Calendario: [fechas]
```

No compartas contraseñas, nombres de alumnos ni documentos con datos innecesarios. [Más mensajes para cambiar funciones](IA.md).

## 5. Guarda y comprueba

Si te devuelve código, guarda cada archivo en su ruta original y súbelo a GitHub. Si utiliza una rama con cambios, revisa las diferencias antes de incorporarlas a main.

![Ilustración: guardar los archivos modificados](capturas/paso-guardar.svg)

Abre el horario y comprueba los datos. [Cómo probarlo en tu ordenador](INSTALACION.md).

![Captura real: vista semanal de ejemplo](capturas/03-semana.png)

Si no encuentra tu repositorio, revisa los permisos o vuelve a Inicio para elegir el método sin conector. No lo hagas público.

## 6. Publica y abre tu horario

Sigue [Publicación privada con Vercel](VERCEL.md). La conexión con Vercel es distinta de la conexión de ChatGPT.

![Ilustración: protección de todos los despliegues](capturas/paso-proteccion.svg)

Comprueba el acceso con datos ficticios antes de subir datos reales. Después [añade un marcador de Chrome](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
