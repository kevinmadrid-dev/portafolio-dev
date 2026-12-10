← [[03 Backend]] · [[00 Índice|Índice]] · [[05 Nube]] →

# 3. Frontend

Una sola página con cuatro partes: presentación, sobre mí, proyectos y contacto.

## Tecnologías

```mermaid
flowchart LR
  A["Angular 22"]:::tec --> AA["Componentes independientes (standalone)<br/>Señales (signals) para el estado<br/>Sin zone.js (zoneless)<br/>Animaciones con CSS"]:::alc
  T["Tailwind CSS 4"]:::tec --> TA["Estilos por clases<br/>Colores del tema en variables<br/>Tema claro y oscuro"]:::alc
  X["ngx-translate"]:::tec --> XA["Textos en español e inglés<br/>Cambio de idioma sin recargar"]:::alc
  V["Vitest"]:::tec --> VA["Pruebas unitarias (unit tests)"]:::alc
  L["angular-eslint"]:::tec --> LA["Reglas de calidad del código<br/>Accesibilidad en plantillas"]:::alc
  S["@angular/ssr"]:::tec --> SA["Página ya armada al publicar (prerender)<br/>Sin servidor en cada visita"]:::alc
  classDef tec fill:#1e1e1e,color:#fff,stroke:#f97316
  classDef alc fill:#fff7ed,color:#1e1e1e,stroke:#f97316
```

## Piezas

```mermaid
flowchart TB
  App["Aplicación (app)"] --> Hero["Presentación (hero)"]
  App --> About["Sobre mí (about)"]
  App --> Projects["Proyectos (projects)"]
  App --> Contact["Contacto (contact)"]
  Hero --> Nav["Barra de navegación (navbar)"]
  Hero --> Social["Enlaces sociales (social links)"]
  Contact --> Social
  About --> Skill["Ficha de habilidad (skill card)"]
  Projects --> Card["Ficha de proyecto (project card)"]
```

Servicios compartidos:

```mermaid
flowchart LR
  Lang["Servicio de idioma (language service)"] --> LangD["Idioma activo como señal<br/>Español por defecto<br/>Recuerda la elección<br/>Actualiza el idioma del documento"]
  Theme["Servicio de tema (theme service)"] --> ThemeD["Tema activo como señal<br/>Respeta la preferencia del sistema<br/>Recuerda la elección"]
  Mail["Servicio de contacto (contact service)"] --> MailD["Único punto que envía el formulario"]
  Store["Almacén de preferencias (preference storage)"] --> StoreD["Guarda idioma y tema<br/>Sigue funcionando si el navegador lo bloquea"]
```

## Página ya armada al publicar

Al hacer el build se genera la página completa en español, con etiquetas para buscadores y vista previa en redes (Open Graph). En el navegador, Angular retoma esa página (hidratación, hydration) sin volver a dibujarla.

```mermaid
sequenceDiagram
  participant B as Build
  participant H as Página publicada
  actor V as Visitante
  participant R as Buscador o red social (crawler)
  B->>B: Arma la página en español con sus traducciones
  B->>H: Publica el HTML completo con Open Graph
  R->>H: Lee nombre, foto y descripción
  V->>H: Abre el portafolio
  H-->>V: Contenido visible al instante
  opt Eligió inglés en una visita anterior
    H-->>V: Cambia a inglés al terminar de cargar
  end
```

```mermaid
flowchart LR
  OG["Vista previa en redes (Open Graph)"] --> OGD["Título y descripción<br/>Foto de perfil<br/>Dirección del sitio"]
```

Las traducciones se leen como archivos durante el build y por la red en el navegador.

## Reglas

- Los textos que ve el usuario viven en los archivos de traducción; sus claves están en inglés.
- El contenido (habilidades, proyectos, enlaces) vive en archivos de datos, separado de las plantillas.
- Los enlaces externos abren en otra pestaña con `rel="noopener noreferrer"`.
- El formulario envía por el servicio de contacto a la función de la [[03 Backend|sección 2]], con la verificación de Turnstile.

← [[03 Backend]] · [[00 Índice|Índice]] · [[05 Nube]] →
