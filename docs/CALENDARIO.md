# Configurar el calendario

Archivo previsto: `data/calendar.js`. Fechas ficticias en formato AAAA-MM-DD.

```js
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

Las vacaciones y los festivos bloquean las clases. Los eventos solo añaden información. La cuenta atrás se calcula automáticamente.

[Volver](../README.md)
