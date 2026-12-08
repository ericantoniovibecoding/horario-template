# Configurar el calendario

> Guía inicial de la estructura prevista. Los archivos de la aplicación todavía están pendientes de publicación.

El calendario escolar se encontrará en `data/calendar.js`.

Aquí se podrán añadir las vacaciones, los festivos y los eventos del centro.

## Inicio y fin del curso

```javascript
courseStart: "2026-09-01",
courseEnd: "2027-06-30"
```

Todas las fechas utilizan el formato año-mes-día.

## Vacaciones

```javascript
breaks: [
  {
    start: "2026-12-24",
    end: "2027-01-06",
    name: "Vacaciones de Navidad",
    message: "No hay clases."
  }
]
```

Durante estas fechas, el horario no mostrará clases programadas.

## Festivos

```javascript
holidays: {
  "2027-02-12": "Festivo de ejemplo"
}
```

## Eventos

```javascript
events: {
  "2027-03-15": ["Entrega de calificaciones"]
}
```

Los eventos permiten añadir información al calendario sin suspender automáticamente las clases.

## Cuenta atrás

El calendario calculará los días que faltan para una fecha o un periodo de vacaciones.

No será necesario actualizar los contadores manualmente.

Las fechas utilizadas en esta guía son ejemplos ficticios. Sustitúyelas por las de tu propio calendario escolar.

[Volver a la documentación](../README.md)
