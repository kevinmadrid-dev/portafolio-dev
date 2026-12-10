[[00 Índice|Índice]]

# Exposición en internet construida

Lo que existe hoy en el repositorio para la exposición en internet. El diseño está en [[06 Exposición en internet|sección 5]].

## Qué se construyó

- Cabeceras de seguridad (security headers) en `vercel.json`, aplicadas a todas las rutas, incluida la función de contacto.
- `vercel.json` solo declara cabeceras. El build, la carpeta de salida y el panel de Vercel siguen como estaban.
- La página ya no lleva scripts en línea (inline scripts). Angular cargaba los estilos con un pequeño script propio; se desactivó esa carga diferida (critical CSS inlining) y la hoja de estilos se pide de forma normal. Así la política no necesita huellas (hashes) que se romperían al actualizar Angular.

## Cabeceras

```mermaid
flowchart LR
  J["vercel.json"]:::tec --> JA["Content-Security-Policy<br/>X-Content-Type-Options: nosniff<br/>Referrer-Policy: strict-origin-when-cross-origin<br/>Permissions-Policy: sin cámara, micrófono,<br/>ubicación, pagos ni USB<br/>Cross-Origin-Opener-Policy: same-origin"]:::alc
  classDef tec fill:#1e1e1e,color:#fff,stroke:#f97316
  classDef alc fill:#fff7ed,color:#1e1e1e,stroke:#f97316
```

| Directiva de la política (directive) | Valor | Por qué |
| --- | --- | --- |
| `default-src` | El propio sitio | Todo lo no listado solo viene del sitio |
| `script-src` | El propio sitio y Turnstile | Solo archivos: el bundle de Angular y `theme-init.js`. Sin scripts en línea ni de terceros |
| `frame-src` | Turnstile | La verificación se muestra en un marco (iframe) |
| `connect-src` | El propio sitio | Traducciones y función de contacto |
| `style-src` | El propio sitio y estilos en línea | Angular inyecta los estilos de cada componente |
| `img-src`, `font-src` | El propio sitio | Imágenes y Poppins viven en el repositorio |
| `object-src` | Ninguno | Sin plugins |
| `base-uri`, `form-action` | El propio sitio | Nadie cambia la base de las rutas ni el destino de un formulario |
| `frame-ancestors` | Ninguno | Nadie incrusta el portafolio (clickjacking) |

HTTPS estricto (HSTS) no se declara: Vercel ya lo envía en sus direcciones.

## Cómo se comprobó

```mermaid
sequenceDiagram
  participant B as Build de producción
  participant S as Servidor de prueba
  participant C as Chrome sin ventana (headless)
  B->>S: Archivos publicados
  S->>S: Agrega las cabeceras de vercel.json
  C->>S: Abre la página
  C->>C: Registra cada bloqueo de la política
  C->>S: Completa la verificación y envía el formulario
  C->>C: Cambia idioma y tema
  C-->>B: Sin bloqueos, estilos y fuentes cargados
```

La prueba se hizo con la llave de prueba de Turnstile y en contenedores. No queda en el repositorio.

## Cómo se revisa tras publicar

- En el navegador: herramientas de desarrollo (DevTools), pestaña Red, la primera petición muestra las cabeceras. La consola no debe mostrar bloqueos de la política. La excepción esperada es `vercel.live/.../feedback.js` en las vistas previas (preview): es la barra de comentarios de Vercel, que no existe en producción y se deja bloqueada.
- El widget de Turnstile solo funciona en los dominios (hostnames) registrados en Cloudflare: hoy, la dirección principal de Vercel y la vista previa de la rama de pruebas. En otra dirección muestra el error `110200`. Al sumar un dominio propio o una rama de pruebas nueva, hay que registrarlo ahí.
- Si se agrega un recurso de otro origen (una fuente, una imagen o un script externos), hay que sumarlo a la política en `vercel.json`. Si no, el navegador lo bloquea.

[[00 Índice|Índice]]
