# Configurar el calendario

Edita `data/calendar.js` para adaptar las fechas a tu centro. Todas las fechas se escriben como AAAA-MM-DD. Las de esta guía son ficticias.

## 1. Fechas del curso

```js
sourceStart: "2026-09-01",
sourceEnd: "2027-07-31",
courseStart: "2026-09-01",
courseEnd: "2027-06-30",
```

`sourceStart` y `sourceEnd` delimitan las fechas que conoce el calendario. `courseStart` y `courseEnd` indican cuándo empiezan y terminan las clases. Fuera del curso no se muestran clases programadas.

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

Usa `holidays` para días sueltos. Tanto las vacaciones como los festivos bloquean las clases en el horario y cambian el estado de la pantalla principal.

![Día de vacaciones seleccionado y cuenta atrás del periodo](capturas/04-vacaciones.png)

## 3. Eventos

Los eventos se añaden a `events`. Una fecha puede tener varios mensajes.

```js
events: {
  "2027-03-15": ["Entrega de calificaciones"]
}
```

Los eventos no suspenden las clases automáticamente. Si no hay clases ese día, regístralo también como festivo o vacaciones según corresponda.

![Evento académico seleccionado en el calendario](capturas/05-eventos.png)

Abre Calendario desde el horario y selecciona cualquier fecha para ver su información. La cuenta atrás aparece automáticamente para fechas futuras o periodos activos.

[Volver](../README.md)
