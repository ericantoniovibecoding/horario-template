# Prepara tu horario

El ZIP personal contiene la aplicación, sin el blog ni los tutoriales. Descárgalo una vez y adapta tus clases y fechas. No necesitas copiar el repositorio entero.

## 1. Descarga lo necesario

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

En Windows, abre Descargas, haz clic derecho en el ZIP y selecciona Extraer todo → Extraer. Puedes elegir dónde guardar la carpeta. Una vez extraída, ábrela y busca `index.html`. Haz doble clic sobre ese archivo para ver el horario. No necesitas abrir ni editar archivos dentro del ZIP comprimido.

El horario será la página principal y el calendario se abrirá en otra pestaña. Ambos utilizan el tema CMD original, con fondo oscuro y tipografía monoespaciada. La barra de progreso es continua, como en el modo reposo. No incluye la documentación de esta web ni la simulación.

Si ya tienes una copia, no hace falta volver a descargarla. Edita sus archivos `data/schedule.js` y `data/calendar.js`. Puedes consultar los ejemplos originales de [horario](../data/schedule.js) y [calendario](../data/calendar.js) sin sustituir tus datos por ellos.

## 2. Qué debes modificar

| Archivo | Para qué sirve |
| --- | --- |
| `data/schedule.js` | Asignaturas, días, franjas y zona horaria |
| `data/calendar.js` | Curso, vacaciones y festivos |
| `index.html` | Nombre y pantalla principal |
| `calendar.html` | Pantalla del calendario |
| `assets/css/styles.css` | Colores y diseño |
| `src/` | Lógica y atajos |
| `sw.js` y manifiesto | Instalación y caché |

Para empezar, toca solo los dos archivos de `data/`. Las asignaturas y fechas son inventadas. Mantén las carpetas originales, porque los HTML necesitan el CSS y JavaScript para funcionar.

![Demostración pública con una clase en curso](capturas/02-dia.png)

## 3. Estructura del ZIP

```text
mi-horario/
├── index.html
├── calendar.html
├── assets/
│   ├── css/styles.css
│   └── logo/terminal.svg
├── data/
│   ├── schedule.js
│   └── calendar.js
├── src/
│   ├── app.js
│   ├── calendar.js
│   ├── rest.js
│   └── timezone.js
├── pwa/manifest.webmanifest
├── sw.js
└── LICENSE
```

El manifiesto y la caché ya apuntan a `index.html`. No tienes que renombrar archivos ni cambiar rutas. Las capturas de estas guías pertenecen a la demostración pública, por lo que pueden mostrar su barra de documentación.

## 4. Elige cómo personalizarlo

Puedes editar los archivos [por tu cuenta](MANUAL.md), pedir ayuda a [ChatGPT con GitHub](CHATGPT_GITHUB.md) o trabajar [sin conector, adjuntando archivos](CHATGPT_ARCHIVOS.md). Las tres opciones parten del mismo ZIP.

## Archivos de configuración

Sigue [Asignaturas y horas](HORARIO.md) y [Calendario escolar](CALENDARIO.md). Después, revisa [Personalización](PERSONALIZACION.md) si quieres cambiar el nombre, el diseño o la zona horaria.

## Diferencias entre la demo y tu horario personal

| Función | Demo pública | ZIP personal |
| --- | --- | --- |
| Horario diario y semanal | Sí | Sí |
| Calendario y cuentas atrás | Sí | Sí |
| Zona horaria | Sí | Sí |
| Modo reposo | Sí | Sí |
| Atajos de teclado | Sí | Sí |
| PWA | Sí | Sí |
| Simulación | Sí | No |
| Enlace a documentación | Sí | No |

La simulación sirve para enseñar cómo funciona el horario aunque no haya clases en ese momento. La copia personal utiliza siempre la hora real. No tienes que quitar ningún botón ni modificar el código para eliminar la simulación: el ZIP ya viene preparado.

Prueba la aplicación siguiendo [Pruebas en local](INSTALACION.md). Cuando esté a tu gusto, usa [Publicación privada](VERCEL.md).

No subas tus horarios reales a la plantilla pública.

[Volver](../README.md)
