# Configurar el calendario

Archivo: `data/calendar.js`. Fechas ficticias en formato AAAA-MM-DD.

```js
sourceStart: "2026-09-01",
sourceEnd: "2027-07-31",
courseStart: "2026-09-01",
courseEnd: "2027-06-30",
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
events: {
  "2027-03-15": ["Entrega de calificaciones"]
}
```

Las vacaciones y los festivos bloquean las clases. Define el intervalo con `sourceStart` y `sourceEnd`. Los eventos solo añaden información. La cuenta atrás se calcula automáticamente.

[Volver](../README.md)
