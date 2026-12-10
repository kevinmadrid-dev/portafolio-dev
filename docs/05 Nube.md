← [[04 Frontend]] · [[00 Índice|Índice]] · [[06 Exposición en internet]] →

# 4. Nube

El portafolio ya está publicado en Vercel y se mantiene así. Su configuración actual no se toca.

## Tecnologías

```mermaid
flowchart LR
  V["Vercel"]:::tec --> VA["Publica la página ya armada<br/>Red global de entrega (CDN)<br/>Corre la función de contacto (Vercel Functions)<br/>Guarda los secretos del backend"]:::alc
  D["Docker Compose"]:::tec --> DA["Entorno local en contenedores<br/>Un solo archivo: compose.yaml"]:::alc
  classDef tec fill:#1e1e1e,color:#fff,stroke:#f97316
  classDef alc fill:#fff7ed,color:#1e1e1e,stroke:#f97316
```

## Dónde corre cada pieza

```mermaid
flowchart LR
  subgraph Vercel
    S["Página estática"]
    F["Función de contacto<br/>POST /api/contact"]
    K["Secretos:<br/>clave de Resend<br/>clave de Turnstile"]
  end
  R["Repositorio git"] --> Vercel
  F --> K
```

## Cómo se publica

```mermaid
sequenceDiagram
  actor K as Kevin
  participant G as Repositorio git
  participant V as Vercel
  K->>G: Sube cambios
  G->>V: Avisa del cambio
  V->>V: Build de la página y la función
  V-->>K: Versión publicada
```

## Cómo crece

```mermaid
flowchart LR
  A["Hoy: página y una función"] --> B["La función corre en más regiones<br/>Más funciones en la misma carpeta"]
```

← [[04 Frontend]] · [[00 Índice|Índice]] · [[06 Exposición en internet]] →
