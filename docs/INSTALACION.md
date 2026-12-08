# Instalación

La plantilla funciona con HTML, CSS y JavaScript. No necesitas instalar paquetes para usarla. Puedes editarla con cualquier editor de código.

## 1. Descargar el proyecto

Entra en el [repositorio](https://github.com/ericantoniovibecoding/horario-template) y pulsa Code → Download ZIP. Descomprime la carpeta. Si prefieres Git, abre una terminal y ejecuta:

```bash
git clone https://github.com/ericantoniovibecoding/horario-template.git
cd horario-template
```

Conserva las carpetas y los nombres de los archivos. `index.html` es la documentación y `demo.html` es el horario de prueba.

**Antes de empezar:** si vas a introducir tu horario real, utiliza un repositorio privado nuevo. No hagas un fork público para guardar información personal. Descarga el ZIP y sube su contenido a un repositorio privado de tu cuenta. Para alojar esa copia, sigue la guía [Horario privado con Vercel](VERCEL.md).

## 2. Ejecutar en local

Abre una terminal en la carpeta del proyecto. Si tienes Python instalado, inicia un servidor local:

```bash
python -m http.server 8000
```

Entra en `http://localhost:8000`. La documentación se cargará desde el servidor. Pulsa **Ver demostración** para abrir el horario en otra pestaña.

![Portada de documentación servida en localhost](capturas/01-inicio.png)

## 3. Publicar una demostración pública

GitHub Pages es útil para compartir una demostración con datos ficticios. Crea una copia pública mediante Fork o sube el ZIP a un repositorio público nuevo. No utilices esta opción para un horario que quieras mantener privado.

En tu repositorio, abre Settings → Pages. Selecciona Deploy from a branch, rama `main` y carpeta `/(root)`. Pulsa Save.

Cuando finalice el despliegue, Pages mostrará la dirección de la web. Abre esa dirección para comprobar la portada y el horario de prueba. Si cambias archivos, sube los cambios a la rama publicada.

La PWA requiere HTTPS o localhost; no basta con abrir el HTML como archivo local.

## 4. Qué archivos vas a tocar

| Archivo | Para qué sirve |
| --- | --- |
| `data/schedule.js` | Asignaturas y horas |
| `data/calendar.js` | Curso, festivos y vacaciones |
| `assets/css/styles.css` | Diseño del horario |
| `demo.html` | Pantalla del horario |
| `src/` | Lógica; normalmente no hace falta editarla |

Si quieres una web personal sin el blog, consulta [Usar solo el horario](SOLO_HORARIO.md).

Empieza por los dos archivos de datos. Cuando el horario funcione, cambia el nombre y el diseño. Es más fácil encontrar un fallo si haces los cambios por separado.

[Volver](../README.md)
