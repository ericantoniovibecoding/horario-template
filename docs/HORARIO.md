# Configurar el horario

> Guía inicial de la estructura prevista. Los archivos de la aplicación todavía están pendientes de publicación.

El horario se configurará desde el archivo `data/schedule.js`.

No será necesario modificar el código que calcula las clases ni la cuenta atrás.

## Añadir asignaturas

Cada asignatura tiene un código y un nombre.

```javascript
subjects: {
  MAT: {
    name: "Matemáticas"
  },
  INF: {
    name: "Informática"
  },
  REC: {
    name: "Recreo"
  }
}
```

Puedes utilizar los códigos que prefieras, siempre que coincidan con los del horario.

## Configurar las horas

Cada franja contiene una hora de inicio, una hora de fin y las asignaturas de cada día.

```javascript
{
  start: "08:00",
  end: "09:00",
  days: ["MAT", "INF", "MAT", "INF", "MAT"]
}
```

Los días de este ejemplo están ordenados de lunes a viernes.

Las horas deben escribirse en formato de 24 horas.

## Añadir un recreo

El recreo funciona como una franja más del horario.

```javascript
{
  start: "10:30",
  end: "11:00",
  days: ["REC", "REC", "REC", "REC", "REC"]
}
```

Una vez guardados los cambios, la aplicación calculará automáticamente la clase actual, la siguiente y el tiempo restante.

[Volver a la documentación](../README.md)
