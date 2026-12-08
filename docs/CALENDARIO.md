# Configurar el calendario

Abre `data/calendar.js` de tu copia personal y sustituye las fechas del [ejemplo](../data/calendar.js) por las de tu curso. Escribe todas las fechas en formato AAAA-MM-DD. Los ejemplos de esta guía son ficticios. Si vas a pedir ayuda a ChatGPT, utiliza el prompt de calendario de [Prompts de referencia](IA.md).

## 1. Fechas del curso

En tu editor, abre la carpeta `data` y el archivo `calendar.js`. Al principio encontrarás cuatro fechas. Cambia los textos entre comillas por las fechas de tu curso. Por ejemplo, el 15 de septiembre de 2026 se escribe `2026-09-15`. Guarda con Ctrl + S.

```js
sourceStart: "2026-09-01",
sourceEnd: "2027-07-31",
courseStart: "2026-09-01",
courseEnd: "2027-06-30",
```

`sourceStart` y `sourceEnd` delimitan las fechas que conoce el calendario. `courseStart` y `courseEnd` indican cuándo empiezan y terminan las clases. Fuera del curso no se programan clases. Si una fecha queda fuera del intervalo conocido, el horario indica que no hay datos. Mantén el inicio y fin del curso dentro de ese intervalo.

## 2. Vacaciones y festivos

Las vacaciones se guardan en `breaks`. El primer y último día del periodo se incluyen.

```js
breaks: [
  {
    start: "2026-12-24",
    end: "2027-01-06",
    name: "Vacaciones de Navidad",
    message: "No hay clases."
  }
],
holidays: {
  "2027-02-12": "Festivo de ejemplo"
},
```

Si tienes varios periodos de vacaciones, añade un bloque por cada periodo dentro de `breaks`, separado por una coma. Usa `holidays` para días sueltos, como un festivo local. Tanto las vacaciones como los festivos bloquean las clases en el horario y cambian el estado de la pantalla principal.

![Día de vacaciones seleccionado y cuenta atrás del periodo](capturas/04-vacaciones.png)

## 3. Eventos

Los eventos se añaden a `events`. Una fecha puede tener varios mensajes.

```js
events: {
  "2027-03-15": ["Entrega de calificaciones"]
}
```

Los eventos no suspenden las clases automáticamente. Si no hay clases ese día, regístralo también como festivo o vacaciones según corresponda.

Puedes escribir varios textos en una misma fecha, separados por comas. Por ejemplo, `"2027-03-15": ["Entrega de calificaciones", "Reunión"]`. No hace falta crear dos entradas con la misma fecha.

![Evento académico seleccionado en el calendario](capturas/05-eventos.png)

Abre Calendario desde el horario y selecciona cualquier fecha para ver su información. La cuenta atrás aparece cuando corresponde a un evento, festivo o periodo de vacaciones futuro o en curso.

## Al cambiar de curso

Actualiza las cuatro fechas del inicio del archivo y sustituye los festivos, vacaciones y eventos del curso anterior. Comprueba los periodos con el calendario oficial de tu centro; las fechas de ejemplo no son un calendario escolar real. Evita publicar el documento original de tu centro o nombres de personas en una copia pública.

[Volver](../README.md)
