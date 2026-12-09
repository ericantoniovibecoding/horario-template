# Con conector: ChatGPT y GitHub

Guarda tu horario en un repositorio privado de GitHub. Desde ChatGPT puedes pedir cambios sin editar código ni descargar archivos cada vez, si tu herramienta tiene permiso de escritura.

**Qué necesitas:** una cuenta de GitHub, el ZIP del horario personal y acceso a ChatGPT con GitHub. Para editar y guardar cambios necesitas Codex u otra integración con escritura.

Las imágenes de los servicios son ejemplos orientativos. Puedes consultar la [guía general](GUIA_CHATGPT.md) si tienes dudas.

## 1. Crea un repositorio privado

Entra en [GitHub: crear repositorio](https://github.com/new).

- Escribe un nombre, por ejemplo mi-horario.
- Selecciona **Private** para mantenerlo privado.
- Pulsa Create repository.

![Crea un repositorio y selecciona Private](capturas/ui-github-privado.svg)

## 2. Sube el horario a GitHub

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

- Extrae el ZIP en tu ordenador.
- Abre tu repositorio privado y pulsa Add file → Upload files.
- Sube el contenido de la carpeta extraída, no el ZIP.
- Pulsa Commit changes para guardar los archivos.

![Sube los archivos del horario a tu repositorio](capturas/ui-github-archivos.svg)

Comprueba que index.html y calendar.html están en la raíz. Utiliza los datos ficticios hasta comprobar la privacidad de la web.

## 3. Conecta GitHub a ChatGPT

En ChatGPT, abre Configuración, busca GitHub entre las aplicaciones o complementos y pulsa Conectar si aparece. Autoriza únicamente el repositorio de tu horario.

![Conecta GitHub y autoriza solo el repositorio necesario](capturas/ui-github-conectar.svg)

La conexión de lectura no permite guardar cambios por sí sola. Comprueba los permisos con este mensaje:

```text
Consulta mi repositorio privado [usuario/repo].
¿Puedes leer, editar y guardar cambios en GitHub?
No modifiques nada todavía.
```

Si solo puede leer, utiliza Codex u otra integración con escritura, si está disponible, o sigue el [método sin conector](CHATGPT_ARCHIVOS.md). No hagas público el repositorio para conseguir acceso.

## 4. Pide los cambios a ChatGPT

Explica qué quieres modificar. Si vas a personalizar las clases y el calendario, puedes adjuntar fotos de ambos o escribir los datos. Oculta nombres, identificadores y datos que identifiquen a tu centro o a otras personas.

![Adjunta el horario y el calendario si quieres personalizar los datos](capturas/ui-chat-fotos.svg)

```text
Personaliza mi horario en el repositorio privado [usuario/repo].
Adapta las clases y el calendario a los datos que te envío.
Mantén el diseño y las funciones originales.
No añadas simulación ni documentación.
Si falta algún dato, pregúntame.
Prepara los cambios y dime cómo comprobarlos.
```

También puedes pedir cambios concretos, como fijar la hora de Canarias, ajustar el diseño o corregir una asignatura. Pide que lea siempre la versión más reciente del repositorio.

[Más prompts de referencia](IA.md)

## 5. Revisa y publica los cambios

Comprueba que el resultado coincide con lo que pediste. Puedes revisar los archivos modificados en GitHub desde Files changed, si se ha creado una propuesta de cambios.

![Revisa los archivos modificados antes de publicar](capturas/ui-github-revisar.svg)

Cuando estés conforme, puedes pedirle a ChatGPT que publique los cambios por ti. Si tiene escritura, podrá guardar el commit e incorporar los cambios a main sin que tengas que subir los archivos manualmente.

```text
He revisado los cambios y estoy conforme.
Publícalos en la rama main de mi repositorio privado [usuario/repo].
Mantén el repositorio privado y no modifiques otros archivos.
Confirma el commit y comprueba el despliegue si tienes acceso.
Si algo falla, dime qué falta por hacer.
```

Si el alojamiento está conectado a main y tiene despliegue automático, la web se actualizará al publicarse el commit. Si no tiene permisos de escritura, tendrás que guardar los archivos o integrar los cambios tú.

![Comprueba el resultado en la vista semanal del horario](capturas/03-semana.png)

## 6. Publica el horario en la web y mantenlo privado

Para abrir el horario desde cualquier dispositivo, conecta tu repositorio a Vercel. Sigue la [guía de publicación privada](VERCEL.md) para configurar el despliegue y la protección de acceso.

![Configura la protección de todos los despliegues en Vercel](capturas/ui-vercel-privacidad.svg)

Un repositorio privado no garantiza que la web sea privada. Comprueba con datos ficticios, desde una ventana de incógnito, que el horario y los archivos de datos requieren autorización antes de introducir datos reales.

### Actualiza el horario desde el chat

Una vez configurado el despliegue automático, puedes pedir directamente:

```text
Haz este cambio en mi horario: [explica el cambio].
Revisa que funciona y publica los cambios en main.
Conserva la privacidad y las demás funciones.
Confirma si se ha actualizado la web.
```

Si no puede comprobar el despliegue, revisa el resultado en Vercel. Si algo no te gusta, puedes pedir que revierta únicamente el último cambio.

Guarda el enlace en [los marcadores de Chrome](ACCESO_RAPIDO.md).

[Elegir otro método](../README.md)
