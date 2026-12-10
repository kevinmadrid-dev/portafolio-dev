← [[06 Exposición en internet]] · [[00 Índice|Índice]] · [[08 Decisiones]] →

# Cómo encaja todo

## Vista general

```mermaid
flowchart LR
  V["Visitante"] -->|HTTPS| E["Dirección de Vercel<br/>cabeceras de seguridad"]
  subgraph Vercel
    E --> P["Página ya armada (prerender)<br/>Angular 22"]
    E --> F["Función de contacto (contact function)<br/>POST /api/contact"]
  end
  F --> T["Cloudflare Turnstile"]
  F --> R["Resend"]
  R --> K["Correo de Kevin"]
  G["Repositorio git"] -->|Publica| Vercel
```

## Recorrido completo

```mermaid
sequenceDiagram
  actor V as Visitante
  participant P as Página (Vercel)
  participant F as Función de contacto
  participant T as Turnstile
  participant R as Resend
  actor K as Kevin
  V->>P: Abre el portafolio
  P-->>V: Página armada en español
  V->>P: Descarga el CV del idioma activo
  V->>P: Revisa proyectos
  opt Quiere escribir
    V->>T: Verificación humana
    T-->>V: Token
    V->>F: Mensaje y token
    F->>T: Valida el token
    F->>R: Envía el mensaje
    R->>K: Correo con responder a (reply-to) el visitante
    F-->>V: Enviado
    K-->>V: Responde desde su correo
  end
```

## Qué vive en cada capa

```mermaid
flowchart TB
  N["Negocio"] --> ND["Reclutadores primero<br/>CV en dos idiomas, solo descarga<br/>Contacto por formulario o canales directos"]
  B["1. Base de datos"] --> BD["Ninguna"]
  K["2. Backend"] --> KD["Una función: valida, verifica y envía"]
  F["3. Frontend"] --> FD["Una página, dos idiomas, dos temas<br/>Prerender y Open Graph"]
  C["4. Nube"] --> CD["Vercel, sin cambios en su panel<br/>Docker Compose en local"]
  X["5. Exposición en internet"] --> XD["Dirección de Vercel<br/>Cabeceras en vercel.json<br/>Turnstile como freno de abuso"]
```

← [[06 Exposición en internet]] · [[00 Índice|Índice]] · [[08 Decisiones]] →
