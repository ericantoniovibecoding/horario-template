# Configurar el horario

Archivo: `data/schedule.js`.

## Asignaturas

```js
subjects: {
  MAT: { name: "Matemáticas" },
  INF: { name: "Informática" },
  REC: { name: "Recreo" }
}
```

## Franjas

```js
{
  start: "08:00",
  end: "09:00",
  days: ["MAT", "INF", "MAT", "INF", "MAT"]
}
```

Orden: lunes a viernes (`activeDays: [0,1,2,3,4]`). Horas en formato de 24 horas. Los códigos deben existir en `subjects`.

Para un recreo, utiliza `REC` en la franja correspondiente.

[Volver](../README.md)
