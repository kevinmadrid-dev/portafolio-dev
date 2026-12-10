[[00 Índice|Índice]]

# Frontend construido

Lo que existe hoy en el repositorio para la interfaz (frontend). El diseño está en [[04 Frontend|sección 3]].

## Qué se construyó

- Actualización de Angular 20 a Angular 22 (22.3.3), con TypeScript 6.
- Sin zone.js (zoneless) y con señales (signals) en todos los componentes.
- Animaciones con CSS y la interfaz de animaciones del navegador (Web Animations); se retiró `@angular/animations`.
- Pruebas con Vitest en lugar de Karma.
- Reglas de calidad y accesibilidad con angular-eslint.
- Contenido separado de las plantillas: habilidades, proyectos, enlaces y menú viven en `src/app/data/`.
- Claves de traducción en inglés; textos en español e inglés, incluidos el título y la descripción de la página.
- Anclas visibles en español: `#inicio`, `#sobre-mi`, `#proyectos`, `#contacto`.
- El idioma y el tema se guardan sin romper la página si el navegador bloquea el almacenamiento.
- Si las traducciones no cargan, la página igual se muestra.
- Formulario de contacto conectado a la función de la [[03 Backend|sección 2]], con verificación humana de Cloudflare Turnstile y un campo trampa (honeypot) invisible. Valida igual que el servidor: sin campos en blanco y con correos que tengan dominio.
- La verificación sigue el idioma y el tema activos. Si no carga, el formulario lo avisa y ofrece las redes sociales.
- Se retiró EmailJS.
- Enlaces externos con `rel="noopener noreferrer"`.
- Página ya armada al publicar (prerender) con `@angular/ssr` en modo estático: el build genera el HTML completo en español y Vercel lo sirve como archivo, sin servidor en cada visita.
- Hidratación (hydration) sin la incremental: la incremental agrega scripts en línea que la política de contenido bloquearía.
- Etiquetas para buscadores y redes (Open Graph): título, descripción e idioma traducidos; dirección canónica e imagen `og-image.jpg` de 600 × 600 y 38 KB, hecha a partir de la foto de perfil.
- El tema no parpadea: la página armada sigue la preferencia del sistema con CSS, y un script mínimo del propio sitio (`theme-init.js`) aplica el tema elegido antes de dibujar. El ícono del tema se muestra con CSS.
- Turnstile solo se carga en el navegador.
- Dependencias sin vulnerabilidades conocidas al cierre de esta fase.

## Dónde vive

```mermaid
flowchart LR
  R["src/app"] --> C["components/<br/>navbar, hero, about, skill-card,<br/>projects, project-card, contact, social-links,<br/>turnstile-widget"]
  R --> D["data/<br/>nav-links, social-links, skills,<br/>projects, curriculum"]
  R --> S["services/<br/>language, theme, preference-storage, contact"]
  R --> H["shared/<br/>fade-on-change (directiva)"]
  R --> I["i18n/<br/>textos incluidos en el build"]
  R --> SV["app.config.server.ts, app.routes.server.ts<br/>armado de la página en el build"]
  M["src/main.server.ts"] --> MD["Arranque para el build"]
  A["src/assets"] --> AD["i18n/es.json, i18n/en.json<br/>imágenes, íconos y CV<br/>og-image.jpg, theme-init.js"]
  E["src/environments"] --> ED["Llave pública de Turnstile (site key)<br/>de producción y de prueba"]
  T["src/testing"] --> TD["Ayudas para pruebas"]
```

## Cómo llega la página

```mermaid
sequenceDiagram
  participant B as Build
  participant H as index.html publicado
  participant N as Navegador
  actor V as Visitante
  B->>B: Arma la página en español con los textos incluidos
  B->>H: HTML completo con Open Graph, sin clase de tema
  V->>N: Abre el portafolio
  N->>H: Pide la página
  N->>N: theme-init.js aplica el tema guardado, si hay
  N->>N: Si no, el CSS sigue al sistema
  N-->>V: Contenido visible al instante
  N->>N: Angular retoma la página (hidratación)
  opt Eligió inglés en una visita anterior
    N-->>V: Cambia a inglés al terminar de cargar
  end
```

Si un texto falta durante el build, el build falla: no se publica una página sin título ni descripción.

## Cómo funciona al cambiar de idioma

```mermaid
sequenceDiagram
  actor V as Visitante
  participant N as Barra de navegación (navbar)
  participant L as Servicio de idioma (language service)
  participant T as ngx-translate
  participant P as Página
  V->>N: Pulsa el botón de idioma
  N->>L: Cambiar idioma
  L->>T: Cargar textos del otro idioma
  alt Cargaron
    T-->>L: Textos listos
    L->>P: Idioma activo, título y descripción
    L->>L: Recuerda la elección
    P-->>V: Transición suave con los textos nuevos
  else Fallaron
    T-->>L: Error
    L-->>V: La página sigue en el idioma actual
  end
```

## Cómo se ejecuta

Todo corre en contenedores descritos en `compose.yaml`. No se instala nada en la máquina. En local, Angular reenvía `/api` al servicio `api` (ver [[Backend construido]]).

| Qué | Comando |
| --- | --- |
| Levantar el sitio en http://localhost:4200 | `docker compose up` |
| Pruebas | `docker compose run --rm --no-deps web npm test` |
| Lint | `docker compose run --rm --no-deps web npm run lint` |
| Build de producción | `docker compose run --rm --no-deps web npm run build` |

## Pendiente

- Falta el CV en inglés y que el botón de descarga entregue el CV del idioma activo. Ver [[08 Decisiones|decisión 4]].

[[00 Índice|Índice]]
