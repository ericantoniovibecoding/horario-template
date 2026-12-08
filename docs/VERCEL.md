# Horario privado con Vercel

Si quieres usar esta plantilla como tu horario personal, te recomiendo tener una copia privada en GitHub y alojarla en Vercel. Así puedes abrirla desde el móvil o el ordenador sin depender de un servidor en casa.

Lo importante es proteger las dos cosas: el repositorio y la web. Aunque el repositorio sea privado, una web sin protección puede seguir siendo pública.

## 1. Crear una copia privada

Descarga el ZIP desde el [repositorio de la plantilla](https://github.com/ericantoniovibecoding/horario-template) y descomprímelo.

En GitHub, abre [New repository](https://github.com/new). Pon un nombre genérico, como `mi-horario`, y selecciona Private. Crea el repositorio y sube los archivos de la plantilla, conservando su estructura. No hagas un fork público para después introducir tus datos personales.

Puedes quitar la carpeta `.github/workflows` de la copia personal. Solo sirve para generar capturas de la documentación pública y no hace falta para ejecutar el horario. Conserva los archivos necesarios de la aplicación y la licencia.

## 2. Preparar el horario

Edita `data/schedule.js` y `data/calendar.js` con tus asignaturas, franjas y fechas. Puedes seguir las guías de horario y calendario de esta documentación.

Antes de publicar información real, prueba el proyecto con los datos ficticios. La protección se puede configurar después de importar el repositorio; no conviene publicar el horario personal hasta haberla comprobado.

![Vista del horario que se publicará en Vercel, con datos ficticios](capturas/02-dia.png)

## 3. Conectar GitHub con Vercel

Entra en [Vercel](https://vercel.com/) y conecta tu cuenta de GitHub. Desde el panel, crea un proyecto nuevo e importa tu repositorio privado. Si no aparece, comprueba los permisos de la integración de GitHub.

Para esta plantilla no hace falta instalar un framework ni compilar el proyecto.

| Ajuste | Valor |
| --- | --- |
| Framework Preset | Other |
| Root Directory | Raíz del repositorio |
| Build Command | Sin comando |
| Output Directory | Raíz (`.`) |
| Production Branch | `main` |

Pulsa Deploy. Cuando termine, tendrás un dominio de Vercel. En el enlace principal aparecerá la documentación; añade `/demo.html` para entrar directamente al horario. Si prefieres que el dominio abra el horario sin blog ni tutoriales, sigue [Usar solo el horario](SOLO_HORARIO.md) antes de desplegar tu copia.

## 4. Limitar el acceso a tu cuenta

Desde el proyecto de Vercel, entra en Security → Deployment Protection.

- Selecciona Vercel Authentication.
- Elige All Deployments para proteger también la dirección de producción.
- Guarda y revisa que no haya excepciones públicas ni enlaces de acceso compartido.
- No añadas otras personas al proyecto si solo quieres tener acceso tú.

Desde el 9 de septiembre de 2026, Vercel permite aplicar esta protección a producción sin coste adicional en todos sus planes. No necesitas contratar Password Protection para este uso.

Puedes ver la [captura oficial de la configuración de Vercel](https://vercel.com/changelog/protect-production-deployments-for-free-on-every-plan). Los nombres de los controles pueden cambiar con futuras actualizaciones.

## 5. Comprobar la privacidad

Abre una ventana de incógnito donde no hayas iniciado sesión en Vercel. Visita la dirección del proyecto y también estas rutas:

```text
/demo.html
/calendar.html
/data/schedule.js
/data/calendar.js
```

Todas deben pedir autenticación o denegar el acceso. Si alguna muestra información sin iniciar sesión, revisa Deployment Protection antes de introducir datos reales. Haz la misma comprobación con otros dominios vinculados al proyecto y con sus despliegues anteriores.

Después inicia sesión con tu cuenta autorizada y verifica que el horario funciona. Guarda el enlace terminado en `/demo.html` como favorito. Si has renombrado la página a `index.html`, comprueba la raíz en lugar de `/demo.html` y guarda el dominio principal.

## 6. Actualizar y usar sin conexión

Cuando el acceso esté comprobado, guarda tu horario real en la copia privada. Al subir cambios a `main`, la integración con Vercel normalmente creará otro despliegue.

La PWA almacena archivos en el navegador para funcionar sin conexión. La protección de Vercel controla las peticiones al servidor, pero no elimina los archivos ya descargados de un dispositivo. Instala el horario solo en dispositivos de confianza. Si utilizas un equipo compartido, evita guardar el horario sin conexión y elimina los datos del sitio al terminar.

## Enlaces útiles

- [Protección de todos los despliegues, anuncio de Vercel](https://vercel.com/changelog/protect-production-deployments-for-free-on-every-plan)
- [Desplegar desde GitHub](https://vercel.com/docs/git/vercel-for-github)
- [Configuración de compilación](https://vercel.com/docs/builds/configure-a-build)

Esta guía es para la copia personal. La plantilla pública y sus datos ficticios se mantienen separados.

[Volver](../README.md)
