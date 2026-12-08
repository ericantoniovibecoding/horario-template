# Pruebas en local

No necesitas instalar paquetes de JavaScript ni compilar el proyecto. Con los archivos del [horario personal](SOLO_HORARIO.md), un editor y un servidor local puedes probar los cambios antes de publicarlos.

## Abrir la carpeta

Descomprime el ZIP personal y abre la carpeta con tu editor. El archivo `index.html` es el horario y `calendar.html` el calendario. No hay un blog que configurar.

Para una primera prueba, haz doble clic en `index.html` desde el Explorador. El navegador abrirá el archivo. Si quieres comprobar la instalación de la aplicación o su funcionamiento sin conexión, utiliza el servidor local del siguiente apartado.

## Ejecutar un servidor

Si tienes Python instalado, abre la carpeta en el Explorador de Windows. Haz clic en la barra donde aparece la ruta de la carpeta, escribe `cmd` y pulsa Enter. Se abrirá una ventana de comandos en esa misma carpeta. Escribe este comando y pulsa Enter:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Abre `http://localhost:8000` en el navegador. Si has iniciado el servidor en la carpeta correcta, aparecerá directamente el horario. El servidor solo escucha en tu equipo. Pulsa Ctrl + C en la terminal para cerrarlo. Si Windows no reconoce python, prueba con `py` en lugar de `python` si tienes el lanzador instalado. Si no tienes Python, puedes abrir index.html para una primera vista, aunque algunas funciones no estarán disponibles.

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
