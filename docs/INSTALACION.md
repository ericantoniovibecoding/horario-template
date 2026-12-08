# Pruebas en local

No necesitas instalar paquetes de JavaScript ni compilar el proyecto. Con los archivos del [horario personal](SOLO_HORARIO.md), un editor y un servidor local puedes probar los cambios antes de publicarlos.

## Abrir la carpeta

Descomprime el ZIP personal y abre la carpeta con tu editor. El archivo `index.html` es el horario y `calendar.html` el calendario. No hay un blog que configurar.

## Ejecutar un servidor

Si tienes Python instalado, abre una terminal en esa carpeta y ejecuta:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Abre `http://localhost:8000` en el navegador. Si has iniciado el servidor en la carpeta correcta, aparecerá directamente el horario. El servidor solo escucha en tu equipo. Pulsa Ctrl + C en la terminal para cerrarlo.

![Vista diaria del horario de ejemplo](capturas/02-dia.png)

## Revisar los cambios

Si una IA te ha devuelto archivos, verifica que están guardados en las rutas originales antes de arrancar el servidor. No copies las explicaciones ni los delimitadores de los bloques de código dentro de los archivos.

- Comprueba todas las asignaturas en la vista semanal.
- Selecciona un festivo y una fecha normal en el calendario.
- Prueba el modo reposo y los atajos. La simulación está reservada a la demo pública.
- Si cambias la zona horaria, comprueba también la fecha y la siguiente clase.

Si abres el HTML como archivo local, algunas funciones, como el service worker, no estarán disponibles. Para probar la PWA utiliza localhost o HTTPS.

## Publicar

Si es tu horario real, utiliza un repositorio privado y Vercel con autenticación. Sigue [Publicación privada](VERCEL.md). No hace falta publicar la documentación ni activar GitHub Pages.

GitHub Pages queda como opción para compartir una demostración pública con datos ficticios.

[Volver](../README.md)
