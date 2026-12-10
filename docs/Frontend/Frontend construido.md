[[00 Índice|Índice]]

# Frontend construido

Lo que existe hoy en el repositorio para la interfaz (frontend). El diseño está en [[04 Frontend|sección 3]].

## Qué se construyó

- Actualización de Angular 20 a Angular 22, con TypeScript 6.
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
- Dependencias sin vulnerabilidades conocidas al cierre de esta fase.

## Dónde vive

```mermaid
flowchart LR
  R["src/app"] --> C["components/<br/>navbar, hero, about, skill-card,<br/>projects, project-card, contact, social-links,<br/>turnstile-widget"]
  R --> D["data/<br/>nav-links, social-links, skills,<br/>projects, curriculum"]
  R --> S["services/<br/>language, theme, preference-storage, contact"]
  R --> H["shared/<br/>fade-on-change (directiva)"]
  A["src/assets"] --> AD["i18n/es.json, i18n/en.json<br/>imágenes, íconos y CV"]
  E["src/environments"] --> ED["Llave pública de Turnstile (site key)<br/>de producción y de prueba"]
  T["src/testing"] --> TD["Ayudas para pruebas"]
```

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

- La llave pública real de Turnstile en `src/environments/environment.ts`.
- Falta el CV en inglés y que el botón de descarga entregue el CV del idioma activo. Ver [[08 Decisiones|decisión 4]].

[[00 Índice|Índice]]
