# Publicación privada

Para consultar el horario desde el móvil y el ordenador, recomiendo alojar una copia privada en Vercel. No necesitas publicar el blog ni usar GitHub Pages.

Este paso es el mismo tanto si editas a mano como si usas ChatGPT. El repositorio privado protege el código en GitHub, pero no protege automáticamente la web. Hay que configurar el acceso también en Vercel.

## 1. Crear el repositorio privado

Descarga el [ZIP del horario personal](SOLO_HORARIO.md), si todavía no lo tienes. En [GitHub](https://github.com/new), crea un repositorio nuevo con un nombre genérico, como `mi-horario`, y selecciona Private.

![Ilustración: crear un repositorio y elegir Private](capturas/paso-github.svg)

Busca Add file → Upload files, o el enlace de subida del repositorio vacío. Arrastra los archivos descomprimidos con sus carpetas, no el ZIP. Pulsa Commit changes para guardarlos.

![Ilustración: comprobar que index.html está en la raíz](capturas/paso-subir.svg)

El `index.html` debe estar en la raíz del repositorio. No necesitas subir el blog, los tutoriales ni el PDF original del centro. Conserva la licencia MIT.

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

![Ilustración: importar el repositorio y comprobar los ajustes de despliegue](capturas/paso-vercel.svg)

Pulsa Deploy. El dominio abrirá directamente el horario, porque el ZIP ya tiene el `index.html` preparado.

## 3. Proteger el acceso

En Vercel, abre tu proyecto y entra en Security → Deployment Protection.

- Activa Vercel Authentication y selecciona All Deployments.
- Guarda la configuración.
- No compartas enlaces de acceso ni añadas usuarios que no necesiten ver el horario.
- Revisa que no existan excepciones públicas o accesos de automatización que omitan la protección.

![Ilustración: seleccionar autenticación para todos los despliegues](capturas/paso-proteccion.svg)

Consulta las condiciones de All Deployments con Vercel Authentication en el [anuncio oficial de Vercel y su captura](https://vercel.com/changelog/protect-production-deployments-for-free-on-every-plan). Si tu panel no ofrece esa opción, no publiques información personal hasta encontrar una protección que cubra producción.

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

Cuando la protección esté comprobada, sube los cambios de asignaturas y calendario a la rama principal. Vercel creará un nuevo despliegue si la integración está configurada. Comprueba que la protección se mantiene. Guarda la dirección principal como favorito. Sigue [Acceso rápido desde Chrome](ACCESO_RAPIDO.md) para tenerlo en la barra de marcadores y abrirlo sin entrar en el panel de Vercel.

La aplicación puede conservar archivos en el navegador para trabajar sin conexión. Cerrar sesión en Vercel no borra lo que ya se descargó. En un equipo compartido, evita instalar la PWA y elimina los datos del sitio al terminar.

Si no quieres que la aplicación conserve una copia para funcionar sin conexión, desactiva el service worker antes de introducir datos reales. Quita sus llamadas a `navigator.serviceWorker.register` de `src/app.js` y `src/calendar.js` si están presentes; elimina cualquier registro y caché anteriores desde las herramientas del navegador. Se perderá el funcionamiento sin conexión. La caché HTTP normal también debe revisarse si necesitas evitar el almacenamiento local.

[Volver](../README.md)
