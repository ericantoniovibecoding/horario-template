# ChatGPT sin GitHub

Dificultad: Intermedia. Envía la plantilla a ChatGPT y guarda el resultado en tu ordenador. No necesitas una cuenta de GitHub.

**Qué necesitas:** ChatGPT con carga de archivos disponible, un navegador y, preferiblemente, un ordenador. La creación y descarga de ZIP depende de las herramientas disponibles en tu cuenta.

## 1. Descarga la plantilla

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Un ZIP es una carpeta comprimida con todos los archivos de la aplicación. Guárdalo en Descargas. No borres el original: será tu copia de seguridad.

![Captura real: así se ve el horario de ejemplo](capturas/02-dia.png)

El ZIP ya incluye horario, calendario y diseño. No incluye documentación ni simulación.

## 2. Adjunta el ZIP a ChatGPT

- Abre una conversación nueva.
- Pulsa + o la opción de adjuntar archivos junto al cuadro de texto.
- Selecciona horario-personal.zip en Descargas.
- Copia este mensaje y envíalo.

```text
Abre el ZIP que te adjunto.
Comprueba si contiene index.html, calendar.html,
data/schedule.js y data/calendar.js.
Dime si puedes leer y devolver archivos modificados.
No cambies nada todavía.
```

Si ChatGPT confirma que puede abrir el ZIP, continúa con el paso 4. Si no puede, sigue el paso siguiente.

[Información oficial sobre archivos y ZIP](https://help.openai.com/es-es/articles/8555545-uploading-files-and-audio-to-chatgpt).

## 3. Si el ZIP no funciona

No todas las modalidades pueden abrir archivos comprimidos.

- En Windows, haz clic derecho en el ZIP y elige Extraer todo. En macOS, haz doble clic.
- Abre la carpeta extraída y entra en data.
- Adjunta schedule.js y calendar.js en lugar del ZIP.

Si tampoco admite los archivos JS, abre cada uno en un editor de texto y copia su contenido en el chat, indicando el nombre y la ruta. Para cambiar colores, adjunta también assets/css/styles.css.

No hace falta enviar la plantilla completa para cambiar únicamente clases y fechas. Si alcanzas un límite de uso, guarda tus avances o continúa con [Por mi cuenta](MANUAL.md).

## 4. Prepara tus clases y fechas

Escribe las asignaturas, las horas de cada día y el recreo. Para el calendario, anota las fechas de inicio y fin del curso, vacaciones, festivos y eventos.

También puedes usar imágenes legibles. Oculta nombres, identificadores, nombre del centro y otra información que no sea necesaria. Si la leyenda del calendario está en otra página, inclúyela sin datos personales.

[Guía general](GUIA_CHATGPT.md).

## 5. Pide los cambios del horario

Copia el siguiente mensaje y sustituye los corchetes por tus datos o adjunta una imagen revisada.

```text
Personaliza data/schedule.js de la plantilla.
Mis clases y horas son: [datos o imagen].
Incluye el recreo y respeta los días y las horas.
Conserva el diseño y las funciones originales.
Si hay datos dudosos, pregúntame.
Devuélveme el archivo completo actualizado,
sin añadir documentación ni simulación.
```

![Captura real: vista semanal con clases ficticias](capturas/03-semana.png)

## 6. Pide los cambios del calendario

```text
Actualiza data/calendar.js de la misma plantilla.
Curso: [inicio y fin].
Vacaciones y festivos: [fechas].
Eventos: [fechas y descripción].
Respeta las fechas confirmadas y su significado.
No suspendas clases por un evento normal.
No inventes información ni cambies las asignaturas.
Devuélveme el archivo completo actualizado.
```

![Captura real: calendario con vacaciones ficticias](capturas/04-vacaciones.png)

Si quieres cambiar el nombre, los colores o la zona horaria, pide un cambio adicional por separado. [Más prompts](IA.md).

## 7. Descarga el resultado

Si enviaste la plantilla completa, copia este mensaje cuando hayas confirmado tus datos:

```text
Reúne los cambios confirmados en un ZIP completo.
Conserva index.html, calendar.html, LICENSE,
las carpetas y las rutas de la plantilla original.
No incluyas el blog ni la simulación.
Comprueba los archivos que puedas comprobar.
Dame un enlace de descarga si puedes crear el ZIP.
Si no, entrégame los archivos modificados completos
e indica sus rutas exactas.
```

Si aparece una descarga, guarda el ZIP nuevo y extráelo en una carpeta diferente, por ejemplo horario-editado. No sobrescribas el original.

Si solo recibes archivos o código, pasa al siguiente paso.

## 8. Guarda los archivos por separado (si no hay ZIP)

- Extrae una copia del ZIP original en una carpeta nueva.
- Si recibiste schedule.js como descarga, reemplaza solo el archivo data/schedule.js.
- Si recibiste código completo, abre el archivo correspondiente con un editor, selecciona todo, pega únicamente el código y guarda.
- Repite el proceso con data/calendar.js o cualquier otro archivo que hayas pedido cambiar.

No copies explicaciones ni las marcas de los bloques de código. Conserva los nombres y las extensiones. index.html debe quedar en la raíz de la carpeta.

Si ya descargaste un ZIP completo, puedes saltarte este paso.

## 9. Abre y comprueba tu horario

Haz doble clic en index.html dentro de la carpeta extraída, no dentro del ZIP.

- Pulsa Semana y comprueba los cinco días y las horas.
- Abre Calendario y revisa los festivos y vacaciones.
- Comprueba el reloj y las cuentas atrás.

![Captura real: vista semanal de la demostración](capturas/03-semana.png)

La copia personal usa la hora real y no incluye simulación. Para probar instalación y funcionamiento sin conexión, sigue [Pruebas en local](INSTALACION.md).

## 10. Corrige errores y pide otros cambios

Si algo no coincide, describe un problema cada vez:

```text
En mi horario aparece este problema: [qué ocurre].
Debería aparecer: [resultado esperado].
Revisa los archivos actuales.
Corrige solo ese problema y conserva lo demás.
Devuélveme el archivo actualizado e indica su ruta.
```

Si abres la versión antigua, comprueba el nombre de la carpeta. Si el horario no carga, recupera el archivo original y vuelve a introducir el último cambio. Si empiezas otro chat, adjunta la versión más reciente.

## 11. Úsalo desde otros dispositivos (opcional)

No necesitas publicar el horario para utilizarlo en tu ordenador. Si quieres acceder desde el móvil, sigue [Publicación privada](VERCEL.md). No hace falta conectar GitHub a ChatGPT para hacerlo.

Comprueba la protección de acceso con datos ficticios antes de utilizar datos reales. No publiques tu horario escolar en una web abierta.

[Elegir otro método](../README.md)
