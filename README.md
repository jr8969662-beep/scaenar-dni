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
