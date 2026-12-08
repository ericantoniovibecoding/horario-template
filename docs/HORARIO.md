# Configurar el horario

Todos los datos de las clases están en `data/schedule.js`. Puedes consultar el [archivo de ejemplo](../data/schedule.js) sin descargar el proyecto entero. Si aún no tienes la aplicación, utiliza el [ZIP personal](SOLO_HORARIO.md). Los de la plantilla son ficticios. No necesitas tocar el motor que calcula la hora actual, el progreso o la siguiente clase.

## 1. Asignaturas

Busca el objeto `subjects`. Cada asignatura tiene un código único y un nombre. Puedes cambiar el nombre o añadir códigos nuevos.

```js
subjects: {
  MAT: { name: "Matemáticas" },
  INF: { name: "Informática" },
  REC: { name: "Recreo" }
}
```

El código `MAT`, por ejemplo, es el que se utiliza después en las franjas. Si cambias un código, actualízalo también en todas las franjas que lo usen. Conserva `REC` para el recreo.

## 2. Horas y días

El objeto `slots` contiene las franjas, ordenadas por hora de inicio. Cada elemento indica la hora de inicio, la de fin y la asignatura de cada día.

```js
{
  start: "08:00",
  end: "09:00",
  days: ["MAT", "INF", "MAT", "INF", "MAT"]
}
```

En este ejemplo, de lunes a viernes hay una clase de 08:00 a 09:00. El lunes corresponde a la primera posición del array; el viernes, a la quinta. Usa horas de 24 horas y evita solapar franjas.

Con `activeDays: [0,1,2,3,4]` las clases se muestran de lunes a viernes. Si una franja queda libre, puedes usar `null` en la posición correspondiente.

Para el recreo, añade una franja con el código `REC` en los días que corresponda.

Si tus clases duran 55 minutos, no tienes que conservar las horas del ejemplo. Puedes cambiar una franja a `08:00` – `08:55` y la siguiente a `08:55` – `09:50`. La barra de progreso se calcula a partir de esas horas.

## Ejemplo de una franja libre

```js
{
  start: "11:00",
  end: "12:00",
  days: ["INF", null, "MAT", "INF", "MAT"]
}
```

El martes queda libre en esa hora. Mantén la posición de cada día aunque no tenga clase. Si quieres incluir el sábado, añade el índice `5` en `activeDays` y la sexta posición a cada franja.

## 3. Comprobar el resultado

Guarda el archivo y recarga `index.html` de tu copia personal (`demo.html` en la demostración pública). La vista Día muestra las franjas de la fecha elegida. La asignatura activa se marca cuando coincide con el reloj de la aplicación.

![Horario diario con una clase en curso y su progreso](capturas/02-dia.png)

Pulsa Semana para comprobar todas las asignaturas de lunes a viernes. Es la forma más rápida de detectar un código mal colocado o una hora incorrecta.

![Vista semanal del horario de ejemplo](capturas/03-semana.png)

## Recomendación

Comprueba primero un día completo y después el resto de la semana. Usa Simulación si estás fuera del horario lectivo; no hace falta cambiar la hora del ordenador. Si añades tu horario real, mantenlo en tu copia privada, no en la demostración pública.

[Volver](../README.md)
