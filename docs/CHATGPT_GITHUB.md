# Personalizar con ChatGPT y GitHub

Si quieres pedir cambios a ChatGPT sin adjuntar los mismos archivos cada vez, puedes conectar GitHub. Este método resulta útil cuando vas a mantener el horario durante todo el curso.

La conexión normal de GitHub en ChatGPT permite consultar los archivos autorizados. Para editar y enviar cambios directamente al repositorio, utiliza Codex u otro flujo que disponga de escritura. Comprueba qué acciones ofrece tu cuenta; conectar GitHub no garantiza que puedas publicar cambios desde el chat.

## 1. Prepara un repositorio privado

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Descomprime el ZIP. En GitHub, crea un repositorio privado, por ejemplo `mi-horario`. Sube los archivos con sus carpetas, de forma que `index.html` quede en la raíz. No subas el ZIP como único archivo ni hagas un fork público para poner tus datos.

Al principio deja los datos ficticios. Mantén una copia de seguridad local. Si vas a publicar el horario, sigue después [Publicación privada](VERCEL.md).

## 2. Conecta GitHub a ChatGPT

En ChatGPT abre Configuración → Complementos y busca GitHub. Si está disponible, selecciona la opción de conectar o instalar. GitHub te pedirá autorización: concede acceso únicamente a tu repositorio personal.

Vuelve a ChatGPT y selecciona GitHub en una experiencia compatible. Si no aparece el repositorio, comprueba en GitHub que lo has autorizado con la cuenta correcta. La disponibilidad depende del plan y la modalidad de uso.

Consulta la [guía oficial de OpenAI](https://help.openai.com/es-es/articles/11145903-connecting-github-to-chatgpt). Si tu cuenta no permite conectarlo, puedes seguir [ChatGPT sin GitHub](CHATGPT_ARCHIVOS.md).

## 3. Comprueba que puede leer el proyecto

Empieza con un mensaje sencillo:

```text
Consulta únicamente mi repositorio privado [usuario/repo].
Lee data/schedule.js y data/calendar.js.
Dime qué asignaturas, franjas y fechas de ejemplo contiene.
Todavía no hagas cambios ni publiques nada.
```

Sustituye `[usuario/repo]` por el nombre exacto de tu repositorio. Si la herramienta no puede acceder, no lo hagas público para resolverlo.

## 4. Pide la personalización

Prepara una tabla con las asignaturas y horas que quieras usar y una lista de fechas del curso. No adjuntes documentos completos con datos personales innecesarios. Puedes usar nombres genéricos mientras pruebas.

```text
Trabaja solo en [usuario/repo], mi copia privada.
Adapta data/schedule.js a la tabla que te paso
y data/calendar.js a las fechas confirmadas.
Respeta el formato de los dos archivos y la lógica existente.
No inventes fechas ni asignaturas.
Conserva el diseño, la zona horaria, el reposo,
los atajos y la PWA. No añadas simulación ni blog.
Comprueba las franjas, los códigos y los periodos de vacaciones.
Si hay dudas, indícalas antes de hacer cambios.

Horario: [tabla de clases]
Calendario: [fechas confirmadas]
```

![Vista semanal que debes comprobar después de los cambios](capturas/03-semana.png)

Puedes pedir que cambie el nombre, el diseño, los atajos o que deje una zona horaria fija. En [Prompts de referencia](IA.md) tienes ejemplos para cada función.

## 5. Guarda los cambios según el acceso

Si ChatGPT solo tiene lectura, pídele los archivos completos modificados. Guárdalos en las rutas correspondientes de tu copia local y sube los cambios a tu repositorio privado.

Si utilizas Codex con escritura, pídele que prepare una rama o una propuesta de cambios. Revisa las diferencias, comprueba los datos y prueba la aplicación antes de aceptar la integración en `main`.

No incluyas tokens ni contraseñas en los prompts. No autorices cambios de visibilidad del repositorio. Si actualizas código o datos, comprueba también la versión de la caché.

## 6. Publica y comprueba

Sigue [Pruebas en local](INSTALACION.md) y después [Publicación privada](VERCEL.md). La integración de GitHub con Vercel es distinta de la conexión de ChatGPT: puedes tener una sin la otra.

Vercel debe proteger el dominio y los archivos de datos con autenticación. Compruébalo antes de subir información real. Guarda el enlace de producción como marcador siguiendo [Acceso rápido desde Chrome](ACCESO_RAPIDO.md).

Puedes desconectar GitHub de ChatGPT al terminar desde Configuración → Complementos.

[Elegir otro método](../README.md)
