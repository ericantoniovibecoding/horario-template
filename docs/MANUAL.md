# Personalizar por tu cuenta

Esta ruta es para quien prefiere abrir los archivos y cambiar el código directamente. No necesitas ChatGPT ni conectar ninguna cuenta para tener tu horario funcionando en local.

## 1. Descarga la aplicación

[Descargar horario personal (ZIP)](../descargas/horario-personal.zip)

Descomprime el ZIP en una carpeta nueva y ábrela con tu editor de código. Solo incluye el horario y el calendario, sin blog, tutoriales ni simulación. Conserva los nombres de las carpetas y la licencia.

Si quieres ver qué contiene, consulta [Prepara tu horario](SOLO_HORARIO.md). Si ya tienes una copia, trabaja sobre ella sin sustituir tus datos.

## 2. Pon tus clases y fechas

Abre `data/schedule.js`. Cambia las asignaturas dentro de `subjects` y después las horas y los días dentro de `slots`. Cada código usado en una franja debe existir en la lista de asignaturas. El recreo utiliza `REC`.

Sigue [Asignaturas y horas](HORARIO.md) para ver ejemplos de franjas, días libres y clases de distinta duración.

![Vista semanal de ejemplo para revisar todas las clases](capturas/03-semana.png)

En `data/calendar.js`, indica las fechas del curso, los periodos de vacaciones, los festivos y los eventos. No uses las fechas ficticias como calendario real. Consulta [Calendario escolar](CALENDARIO.md).

![Ejemplo de un periodo de vacaciones seleccionado](capturas/04-vacaciones.png)

## 3. Déjalo a tu gusto

No necesitas cambiar el motor del horario para editar sus datos. Si quieres modificar el nombre, los colores o los iconos, consulta [Personalización](PERSONALIZACION.md). Ahí también se explica cómo fijar tu zona horaria y retirar el desplegable.

Los atajos y el modo reposo ya funcionan. En [Controles](CONTROLES.md) puedes ver las teclas disponibles y aprender a añadir otras.

## 4. Prueba antes de publicar

Abre una terminal en la carpeta y ejecuta, si tienes Python instalado:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Entra en `http://localhost:8000`. Revisa la semana completa, una fecha de vacaciones y el modo reposo. Si has cambiado recursos, actualiza la versión de caché como indica Personalización.

Para más detalles, consulta [Pruebas en local](INSTALACION.md).

## 5. Úsalo desde cualquier dispositivo

Puedes quedarte con la copia local si no necesitas publicarla. Para abrirla desde el móvil o el ordenador, sigue [Publicación privada](VERCEL.md): crea un repositorio privado, comprueba la autenticación de Vercel con datos ficticios y solo después incorpora tus clases reales.

Una vez publicado, guarda su dirección siguiendo [Acceso rápido desde Chrome](ACCESO_RAPIDO.md). No tendrás que abrir el panel de Vercel cada día.

[Elegir otro método](../README.md)
