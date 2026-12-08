# Publicación privada

Cuando tengas el horario a tu gusto, puedes alojarlo en Vercel y acceder desde tus dispositivos. Recomiendo usar un repositorio privado separado de la plantilla pública.

El repositorio privado protege el código en GitHub, pero no protege automáticamente la web. Hay que configurar el acceso también en Vercel.

## 1. Crear el repositorio privado

Descarga el [ZIP del horario personal](SOLO_HORARIO.md), si todavía no lo tienes. En [GitHub](https://github.com/new), crea un repositorio nuevo con un nombre genérico, como `mi-horario`, y selecciona Private.

Sube los archivos descomprimidos con sus carpetas, no el ZIP como único archivo. El `index.html` debe estar en la raíz del repositorio. No necesitas subir el blog, los tutoriales ni el PDF original del centro. Conserva la licencia MIT.

Te recomiendo empezar con los datos ficticios, configurar la privacidad y comprobarla antes de subir tu horario real.

## 2. Importar el proyecto en Vercel

Entra en [Vercel](https://vercel.com/) y conecta tu cuenta de GitHub. Crea un proyecto nuevo e importa únicamente el repositorio personal que acabas de preparar.

| Ajuste | Valor |
| --- | --- |
| Framework Preset | Other |
| Root Directory | Raíz del repositorio |
| Build Command | Sin comando |
| Output Directory | Raíz (`.`) |
| Production Branch | `main` |

Pulsa Deploy. El dominio abrirá directamente el horario, porque el ZIP ya tiene el `index.html` preparado.

## 3. Proteger el acceso

En Vercel, abre tu proyecto y entra en Security → Deployment Protection.

- Activa Vercel Authentication y selecciona All Deployments.
- Guarda la configuración.
- No compartas enlaces de acceso ni añadas usuarios que no necesiten ver el horario.
- Revisa que no existan excepciones públicas o accesos de automatización que omitan la protección.

Vercel anunció el 9 de septiembre de 2026 que All Deployments con Vercel Authentication está disponible sin coste adicional en todos los planes. Consulta el [anuncio y su captura oficial](https://vercel.com/changelog/protect-production-deployments-for-free-on-every-plan). Si tu panel no ofrece esa opción, no publiques información personal hasta encontrar una protección que cubra producción.

## 4. Comprobar antes de usarlo

Desde una ventana de incógnito, sin iniciar sesión, intenta abrir el dominio y estas rutas:

```text
/
/index.html
/calendar.html
/data/schedule.js
/data/calendar.js
```

Ninguna debe mostrar el contenido sin autorización. Comprueba también los otros dominios y despliegues vinculados. Luego inicia sesión con tu propia cuenta y revisa que funcione.

![Vista del horario, con datos ficticios](capturas/02-dia.png)

No basta con esconder un botón o poner una contraseña en JavaScript: los archivos de datos deben estar protegidos en el servidor.

## 5. Actualizar y usar desde el móvil

Cuando la protección esté comprobada, sube los cambios de asignaturas y calendario a la rama principal. Vercel creará un nuevo despliegue si la integración está configurada. Comprueba que la protección se mantiene. Guarda la dirección principal como favorito.

La aplicación puede conservar archivos en el navegador para trabajar sin conexión. Cerrar sesión en Vercel no borra lo que ya se descargó. En un equipo compartido, evita instalar la PWA y elimina los datos del sitio al terminar.

Si prefieres que cada visita dependa de la autenticación del servidor, desactiva el service worker antes de introducir datos reales. Quita sus llamadas a `navigator.serviceWorker.register` de `src/app.js` y `src/calendar.js` si están presentes; elimina cualquier registro y caché anteriores desde las herramientas del navegador. Se perderá el funcionamiento sin conexión. La caché HTTP normal también debe revisarse si necesitas evitar el almacenamiento local.

[Volver](../README.md)
