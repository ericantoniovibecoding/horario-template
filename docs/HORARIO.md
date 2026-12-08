# Configurar el horario

Abre `data/schedule.js` de tu copia personal. Aquí están las asignaturas, las horas y los días de clase. El [archivo de ejemplo](../data/schedule.js) usa datos ficticios. Si todavía no tienes la aplicación, empieza por [Prepara tu horario](SOLO_HORARIO.md).

No hace falta tocar el JavaScript que calcula la clase actual o la siguiente. Si usas ChatGPT, tienes un mensaje preparado para este archivo en [Prompts de referencia](IA.md).

## 1. Asignaturas

En tu editor, pulsa Ctrl + F y busca `subjects`. No necesitas conocer JavaScript para cambiar un nombre: sustituye solamente el texto entre las comillas de `name`.

En `subjects`, cada asignatura tiene un código y un nombre. El código es una abreviatura que el horario utiliza para relacionar las clases con su nombre. Por ejemplo, MAT significa Matemáticas. Puedes cambiar el texto de `name` sin cambiar el código, o añadir códigos nuevos si necesitas más asignaturas.

```js
subjects: {
  MAT: { name: "Matemáticas" },
  INF: { name: "Informática" },
  REC: { name: "Recreo" }
}
```

El código `MAT`, por ejemplo, es el que se utiliza después en las franjas. Si cambias un código, actualízalo también en todas las franjas que lo usen. Conserva `REC` para el recreo.

## 2. Horas y días

El array `slots` contiene las franjas, ordenadas por hora de inicio. Cada elemento indica la hora de inicio, la de fin y la asignatura de cada día.

```js
{
  start: "08:00",
  end: "09:00",
  days: ["MAT", "INF", "MAT", "INF", "MAT"]
}
```

En este ejemplo, de lunes a viernes hay una clase de 08:00 a 09:00.

En la lista `days`, la primera posición corresponde al lunes, la segunda al martes, la tercera al miércoles, la cuarta al jueves y la quinta al viernes. Así, en el ejemplo, el lunes hay Matemáticas y el martes Informática. Usa horas de 24 horas (por ejemplo, 13:30) y evita poner dos franjas a la misma hora.

Con `activeDays: [0,1,2,3,4]` las clases se muestran de lunes a viernes. Si una franja queda libre, puedes usar `null` en la posición correspondiente.

Para el recreo, añade una franja con el código `REC` en los días que corresponda.

Si tus clases duran 55 minutos, no tienes que conservar las horas del ejemplo. Puedes cambiar una franja a `08:00` – `08:55` y la siguiente a `08:55` – `09:50`. La barra de progreso se calcula a partir de esas horas.

### Una franja libre

```js
{
  start: "11:00",
  end: "12:00",
  days: ["INF", null, "MAT", "INF", "MAT"]
}
```

El martes queda libre en esa hora. Mantén la posición de cada día aunque no tenga clase. Si quieres incluir el sábado, añade el índice `5` en `activeDays` y la sexta posición a cada franja.

## 3. Comprobar el resultado

Guarda el archivo y recarga tu horario desde el servidor local (`index.html` en la copia personal). La vista Día muestra las franjas de la fecha elegida. La asignatura activa se marca cuando coincide con el reloj de la aplicación.

![Horario diario con una clase en curso y su progreso](capturas/02-dia.png)

Pulsa Semana para comprobar todas las asignaturas de lunes a viernes. Es la forma más rápida de detectar un código mal colocado o una hora incorrecta.

![Vista semanal del horario de ejemplo](capturas/03-semana.png)

## Recomendación

Comprueba primero un día completo y después el resto de la semana. Si estás fuera del horario lectivo, puedes comprobar las franjas en la vista semanal de tu copia. La demo pública permite simular clases con datos ficticios. Si añades tu horario real, mantenlo en tu copia privada, no en la demostración pública.

[Volver](../README.md)
