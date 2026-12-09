# Escáner DNI · Identificación de Personas (DIC 1)

App web para el celular: lee capturas del sistema con OCR, arma el parte para WhatsApp y carga el formulario de Google.

## Funciona sin internet
- Se puede instalar como app (menú del navegador → "Instalar app" / "Agregar a pantalla de inicio").
- La primera vez, con internet, tocá **Preparar modo sin internet**: se guarda el lector y el idioma español en el teléfono.
- Sin señal se puede leer capturas, editar y copiar el mensaje. El envío al formulario necesita internet: las personas quedan guardadas hasta que vuelva la señal.

## Archivos
- `index.html` — la app
- `sw.js` — guarda la app para usarla sin internet
- `manifest.json`, `icon*.png`, `icon.svg` — instalación como app

## App Android (Capturas DIC)
El proyecto de Android Studio está en la PC (`AndroidStudioProjects/CapturasDIC`).

**Se actualiza sola:**
- **Cambios en la página** (`index.html`): subilos a este repo y listo. La app los baja sola la próxima vez que se abre con internet.
- **Cambios en la app** (código Android, ícono, permisos): subí `versionCode` en `app/build.gradle.kts`, generá el APK release,
  subilo a *Releases* de este repo y poné el mismo `versionCode` en `app-version.json`. La app avisa y ofrece descargarlo.

Guardá una copia de `capturas-dic.jks` y `keystore.properties`: sin esa clave no se pueden instalar actualizaciones encima.
