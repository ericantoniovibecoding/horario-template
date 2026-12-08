# Instalación

La plantilla funciona con HTML, CSS y JavaScript. No necesitas instalar paquetes para usarla. Puedes editarla con cualquier editor de código.

## 1. Descargar el proyecto

Entra en el [repositorio](https://github.com/ericantoniovibecoding/horario-template) y pulsa Code → Download ZIP. Descomprime la carpeta. Si prefieres Git, abre una terminal y ejecuta:

```bash
git clone https://github.com/ericantoniovibecoding/horario-template.git
cd horario-template
```

Conserva las carpetas y los nombres de los archivos. `index.html` es la documentación y `demo.html` es el horario de prueba.

## 2. Ejecutar en local

Abre una terminal en la carpeta del proyecto. Si tienes Python instalado, inicia un servidor local:

```bash
python -m http.server 8000
```

Entra en `http://localhost:8000`. La documentación se cargará desde el servidor. Pulsa **Ver demostración** para abrir el horario en otra pestaña.

![Portada de documentación servida en localhost](capturas/01-inicio.png)

## 3. Publicar en GitHub Pages

Crea tu propia copia del repositorio mediante Fork. Si utilizaste el ZIP, sube los archivos a un repositorio nuevo.

En tu repositorio, abre Settings → Pages. Selecciona Deploy from a branch, rama `main` y carpeta `/(root)`. Pulsa Save.

Cuando finalice el despliegue, Pages mostrará la dirección de la web. Abre esa dirección para comprobar la portada y el horario de prueba. Si cambias archivos, sube los cambios a la rama publicada.

La PWA requiere HTTPS o localhost; no basta con abrir el HTML como archivo local.

[Volver](../README.md)
