# Controles

Además de los botones, puedes utilizar el teclado para navegar por el horario y el calendario.

## 1. Horario

| Tecla | Acción |
| --- | --- |
| D / S | Día / semana |
| H | Volver a hoy |
| C | Abrir calendario |
| R | Abrir aviso de reposo |
| ← / → | Cambiar de día en la vista diaria |
| 1-7 | Elegir día de la semana |

## 2. Calendario

| Tecla | Acción |
| --- | --- |
| ← / → | Cambiar de mes |
| ↑ / ↓ | Cambiar de semana |
| Mayús + ← / → | Cambiar de día |
| H | Volver a hoy |
| Inicio / Fin | Primer / último día del mes |

Los atajos no se ejecutan mientras escribes en un campo de texto o utilizas el selector de zona horaria.

## 3. Modo reposo

Pulsa la luna junto al reloj o la tecla R. Se abrirá un aviso. Pulsa S para activar el modo o N para cancelar.

![Aviso antes de activar el modo reposo](capturas/07-aviso-reposo.png)

La pantalla muestra solo la hora, la asignatura actual y una barra de progreso. Cuando no hay clase, muestra el estado del horario. No suspende ni bloquea el dispositivo.

![Modo reposo durante una clase simulada](capturas/08-reposo.png)

Pulsa Esc o Salir del modo reposo para volver al horario.

## 4. Simulación (solo en la demo pública)

La simulación no está incluida en el ZIP personal. En la demostración pública puedes probar el horario fuera de las horas de clase mediante el botón **Simulación** de la barra superior.

Elige una asignatura y una velocidad. A 1× el tiempo avanza normalmente; a 60×, cada segundo equivale a un minuto de clase.

![Diálogo para elegir asignatura y velocidad de simulación](capturas/09-simulacion.png)

La prueba comienza a mitad de una franja y continúa por el horario de ejemplo. También funciona en reposo. El calendario de la otra pestaña conserva la fecha real.

Pulsa **Salir de simulación** para recuperar el reloj real. La simulación no cambia los datos del archivo ni la hora de tu dispositivo. Si recargas la página, volverás al funcionamiento normal.

Para el uso diario no necesitas activar nada: deja que el horario detecte la hora automáticamente. La simulación sirve sobre todo para comprobar cambios o enseñar cómo funciona el proyecto.

## 5. Cambiar o añadir atajos

Los atajos ya funcionan en el ZIP personal; no necesitas activarlos. Si quieres personalizarlos, abre `src/app.js` y busca la función `shortcutAction`. Esta función decide qué acción corresponde a cada tecla.

Al final encontrarás el mapa de teclas del horario:

```js
return lookup({
  d: 'day-view',
  s: 'week-view',
  h: 'today',
  r: 'rest',
  c: 'calendar'
});
```

Por ejemplo, para usar T además de H para volver a hoy, añade `t: 'today'` al mapa. Para sustituir H por T, quita la entrada de H. Si también quieres aceptar Mayús + T, añade `'t'` a la lista de letras permitidas en la condición `event.shiftKey` de esa misma función.

El nombre de la acción debe coincidir con uno de los que ya procesa el evento `keydown`. No cambies los identificadores de los botones HTML.

## 6. Crear un atajo para un botón nuevo

Por ejemplo, en la demo pública puedes añadir P para abrir o cerrar la simulación. Este ejemplo solo funciona si existe el botón correspondiente; no lo añadas al ZIP personal.

En el mapa anterior añade:

```js
p: 'simulation'
```

Después, en el evento `keydown` del horario, justo antes del bloque `if(action==='today')`, añade:

```js
if (action === 'simulation') {
  $('simulation-button')?.click();
  return;
}
```

En la copia personal, omite ese atajo: la simulación no está incluida. El diálogo de configuración se cierra con Escape. El `return` evita que la acción termine en la lógica de cambio de día.

## 7. Atajos del calendario y reposo

Las teclas del calendario también se definen en `shortcutAction`, dentro del bloque `if(page==='calendar')`. Las acciones se ejecutan en `src/calendar.js`. Si cambias las flechas de mes, actualiza también los atributos `aria-keyshortcuts` de `calendar.html`.

Las teclas S y N del aviso de reposo están en `src/rest.js`, dentro del evento `keydown` de `warning`. Si las cambias, modifica tanto la condición como la elección del botón y los textos del aviso en el HTML. Escape utiliza el comportamiento normal del diálogo.

## 8. Comprobar las teclas

Guarda los cambios y prueba las teclas en el horario y en el calendario. Evita repetir una misma tecla para dos acciones dentro de la misma página. Mantén las comprobaciones que ignoran Ctrl, Alt, Meta, los campos de texto y los diálogos abiertos para no interferir con el navegador.

Si la web está publicada, actualiza la versión de caché como se explica en Personalización. También puedes pedir estos cambios con los ejemplos de la [guía de IA](IA.md). No es necesario añadir una lista de atajos a la interfaz.

[Volver](../README.md)
