# Por mi cuenta

Dificultad: Avanzada. Sigue estos pasos sin inteligencia artificial. No necesitas crear una web desde cero: solo editar algunos archivos de la plantilla.

**Qué necesitas:** un ordenador, un navegador y un editor de texto o código. Los ejemplos son ficticios.

## 1. Descarga y extrae el ZIP

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

- En Windows, haz clic derecho en el ZIP y selecciona Extraer todo.
- En macOS, haz doble clic en el ZIP.
- Guarda la carpeta extraída en un lugar que recuerdes.
- Conserva el ZIP original como copia de seguridad.

Haz doble clic en index.html para ver el horario antes de editarlo.

![Captura real: horario de ejemplo](capturas/02-dia.png)

## 2. Abre un editor de código

Un editor permite cambiar el texto de los archivos sin modificar su formato. Puedes usar [Visual Studio Code](https://code.visualstudio.com/) o un editor de texto que conserve la extensión del archivo.

- Abre el editor y selecciona Archivo → Abrir carpeta.
- Elige la carpeta que extrajiste, no el ZIP.
- En la lista de archivos, abre data y selecciona schedule.js.

Usa Ctrl + F (Cmd + F en macOS) para buscar palabras y Ctrl + S (Cmd + S) para guardar.

## 3. Conoce los archivos importantes

| Archivo | Qué puedes cambiar |
| --- | --- |
| data/schedule.js | Asignaturas, horas, días y zona horaria |
| data/calendar.js | Curso, vacaciones, festivos y eventos |
| assets/css/styles.css | Colores y diseño |
| index.html | Nombre del horario |
| calendar.html | Nombre del calendario |

Para empezar, solo necesitas los dos archivos de data. No borres src, pwa, sw.js ni las carpetas originales. Contienen funciones, rutas y configuración necesarias.

[Ver estructura completa](SOLO_HORARIO.md).

## 4. Cambia el nombre de una asignatura

En data/schedule.js, busca subjects. Cada asignatura tiene un código y un nombre. Por ejemplo, INF identifica Informática.

Localiza el nombre de Informática y cambia solo su texto entre comillas, como en este fragmento:

```js
"INF": {
  "name": "Tecnología"
}
```

No sustituyas el archivo entero por este ejemplo. Conserva la coma que separa esta entrada de las demás. No cambies el código INF si no vas a actualizar también las franjas.

Guarda y recarga index.html. Si añades nuevos códigos, consulta [Asignaturas y horas](HORARIO.md).

## 5. Cambia las horas y los días

En el mismo archivo, busca slots. Cada bloque representa una franja. Modifica una franja existente como en este ejemplo:

```js
{
  "start": "08:00",
  "end": "08:55",
  "days": ["INF", "MAT", "LEN", "ING", "CIE"]
}
```

start es la hora de inicio; end, la hora de fin. Las cinco posiciones de days corresponden a lunes, martes, miércoles, jueves y viernes.

Usa códigos que existan en subjects. Para una hora libre, escribe null sin comillas; para el recreo, usa REC. Mantén las cinco posiciones, respeta las comas y evita horas que se solapen.

Guarda y pulsa Semana en el horario.

![Captura real: vista semanal para revisar las clases](capturas/03-semana.png)

## 6. Configura las fechas del curso

Abre data/calendar.js. Busca las cuatro fechas del inicio. Sustituye sus valores por los de tu curso. Este fragmento utiliza fechas ficticias:

```js
"sourceStart": "2026-09-01",
"sourceEnd": "2027-07-31",
"courseStart": "2026-09-15",
"courseEnd": "2027-06-22",
```

Las fechas se escriben año-mes-día (AAAA-MM-DD). sourceStart y sourceEnd delimitan los datos disponibles; el inicio y fin de las clases deben estar dentro de ese intervalo.

No borres las vacaciones ni los demás datos del archivo al pegar el fragmento.

## 7. Añade vacaciones

En data/calendar.js, busca breaks. Edita un bloque existente o añade otro separado por una coma. Ejemplo de un periodo ficticio:

```js
{
  "start": "2026-12-24",
  "end": "2027-01-06",
  "name": "Vacaciones de Navidad",
  "message": "No hay clases."
}
```

Los días de inicio y fin se incluyen. Conserva los corchetes de breaks. Estos periodos indican al horario que no hay clases.

![Captura real: vacaciones seleccionadas en el calendario](capturas/04-vacaciones.png)

## 8. Añade festivos y eventos

Busca holidays para los días sueltos sin clase. Ejemplo de una entrada dentro de ese bloque:

```js
"2027-02-12": "Festivo de ejemplo"
```

Busca events para los avisos o fechas especiales. Ejemplo de una entrada:

```js
"2027-03-15": ["Entrega de calificaciones"]
```

Separa las entradas con comas. Un evento no cancela clases automáticamente; si ese día no hay clase, regístralo también en holidays o breaks.

Guarda, abre Calendario y selecciona las fechas que has cambiado.

[Más ejemplos del calendario](CALENDARIO.md).

## 9. Cambia los colores (opcional)

En tu copia personal, abre assets/css/styles.css y ve al final. Puedes añadir este bloque para probar otros colores:

```css
:root {
  --bg: #101820;
  --panel: #18232d;
  --ink: #f0f3f5;
  --muted: #a7b3bd;
}
```

bg es el fondo, panel el fondo de los paneles, ink el texto principal y muted el texto secundario. Mantén suficiente contraste para leer bien el horario.

Guarda y recarga. Si no te gusta, elimina únicamente el bloque añadido.

[Más opciones de diseño, nombre y zona horaria](PERSONALIZACION.md).

## 10. Guarda y comprueba el resultado

- Guarda todos los archivos desde el editor.
- Abre index.html en la carpeta que estás editando.
- Recarga y revisa Semana.
- Abre Calendario y comprueba vacaciones, festivos y días normales.
- Comprueba el reloj y las cuentas atrás.

![Captura real: horario diario con datos ficticios](capturas/02-dia.png)

La copia personal utiliza la hora real, sin simulación. Fuera del horario lectivo es normal que indique que no hay clase. Para probar la PWA y el modo sin conexión, sigue [Pruebas en local](INSTALACION.md).

## 11. Si algo no funciona

- No ves el cambio: guarda, comprueba la carpeta correcta y recarga.
- Una materia no aparece: comprueba que su código existe en subjects.
- La página queda en blanco: revisa las comas, comillas y corchetes que acabas de editar.
- Una fecha no se muestra: revisa el formato año-mes-día y el intervalo del calendario.
- No puedes arreglarlo: recupera únicamente el archivo afectado del ZIP original y repite el último paso.

Haz cambios de uno en uno. Si modificas varios archivos, guarda una copia anterior. [Personalización y caché](PERSONALIZACION.md).

## 12. Usa tu horario en privado (opcional)

Puedes quedarte con los archivos en tu ordenador, sin crear ninguna cuenta. Si quieres acceder desde otros dispositivos, sigue [Publicación privada](VERCEL.md).

Antes de usar datos reales, comprueba con datos ficticios que el acceso a la web y a los archivos está protegido. No publiques información de tu centro ni de otras personas.

[Elegir otro método](../README.md)
