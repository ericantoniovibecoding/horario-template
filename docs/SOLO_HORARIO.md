# Prepara tu horario

No hace falta descargar todo el repositorio ni borrar el blog a mano. He separado los archivos de la aplicación para empezar directamente con tu horario.

## 1. Descarga lo necesario

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Descomprime el ZIP en una carpeta nueva. El horario será la página principal y el calendario se abrirá en otra pestaña. No incluye la documentación de esta web.

Si ya tienes una copia, no necesitas descargarla otra vez. Edita directamente [schedule.js](../data/schedule.js) y [calendar.js](../data/calendar.js). Estos dos archivos contienen los datos; por sí solos no son una aplicación completa.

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

![Horario con clase en curso, antes de personalizarlo](capturas/02-dia.png)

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

El manifiesto y la caché ya apuntan al horario personal. No tienes que renombrar archivos.

## 4. Personaliza y prueba

Sigue [Asignaturas y horas](HORARIO.md) y [Calendario escolar](CALENDARIO.md). Después, revisa [Personalización](PERSONALIZACION.md) si quieres cambiar el nombre, el diseño o la zona horaria.

El botón Simulación se conserva para probar el horario fuera de clase. Si prefieres quitarlo, tienes un prompt en [Personalizar con IA](IA.md).

Prueba la aplicación siguiendo [Pruebas en local](INSTALACION.md). Cuando esté a tu gusto, usa [Publicación privada](VERCEL.md).

No subas tus horarios reales a la plantilla pública.

[Volver](../README.md)
