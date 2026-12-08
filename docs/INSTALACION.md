# Pruebas en local

No necesitas instalar dependencias de JavaScript. Basta con los archivos del [horario personal](SOLO_HORARIO.md), un editor de código y un servidor estático.

## Abrir la carpeta

Descomprime el ZIP personal y abre la carpeta con tu editor. El archivo `index.html` es el horario y `calendar.html` el calendario. No hay un blog que configurar.

## Ejecutar un servidor

Si tienes Python instalado, abre una terminal en esa carpeta y ejecuta:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Abre `http://localhost:8000`. El horario debería aparecer directamente. El servidor solo escucha en tu equipo. Pulsa Ctrl + C en la terminal para cerrarlo.

![Vista diaria del horario de ejemplo](capturas/02-dia.png)

## Revisar los cambios

- Comprueba todas las asignaturas en la vista semanal.
- Selecciona un festivo y una fecha normal en el calendario.
- Prueba Simulación, el modo reposo y los atajos.
- Si cambias la zona horaria, comprueba también la fecha y la siguiente clase.

Si abres el HTML como archivo local, algunas funciones, como el service worker, no estarán disponibles. Para probar la PWA utiliza localhost o HTTPS.

## Publicar

Si es tu horario real, utiliza un repositorio privado y Vercel con autenticación. Sigue [Publicación privada](VERCEL.md). No hace falta publicar la documentación ni activar GitHub Pages.

GitHub Pages queda como opción para compartir una demostración pública con datos ficticios.

[Volver](../README.md)
