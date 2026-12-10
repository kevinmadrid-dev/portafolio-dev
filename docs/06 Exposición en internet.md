← [[05 Nube]] · [[00 Índice|Índice]] · [[07 Cómo encaja todo]] →

# 5. Exposición en internet

## Dirección del sitio

No hay dominio propio. El portafolio se publica en la dirección que entrega Vercel (`*.vercel.app`), con HTTPS incluido.

```mermaid
flowchart LR
  V["Visitante"] -->|HTTPS| D["Dirección de Vercel (*.vercel.app)"]
  D --> S["Página estática"]
  D --> F["Función de contacto<br/>/api/contact"]
```

## Correo del formulario

Sin dominio propio no se puede firmar el correo con SPF, DKIM y DMARC. El formulario usa el remitente de prueba de Resend, que solo escribe al correo de Kevin.

```mermaid
flowchart LR
  F["Función de contacto"] --> R["Resend<br/>remitente: onboarding@resend.dev"]
  R --> K["Correo de Kevin"]
```

## Protección del formulario

No hay un límite de envíos por visitante (rate limit). El freno contra el abuso es la verificación humana y el campo trampa de la [[03 Backend|sección 2]].

```mermaid
sequenceDiagram
  participant B as Programa automático (bot)
  participant P as Persona
  participant F as Función de contacto
  B->>F: Envío sin verificación válida
  F-->>B: Rechazado
  P->>F: Envío con verificación nueva
  F-->>P: Aceptado
  P->>F: Otro envío reutilizando la verificación
  F-->>P: Rechazado: cada envío necesita una nueva
```

## Cabeceras de seguridad

Las cabeceras viven en `vercel.json`, dentro del repositorio. Se revisan con el código y Vercel las aplica al publicar. El panel de Vercel no se toca.

```mermaid
flowchart LR
  J["vercel.json"]:::tec --> JA["Política de contenido (Content Security Policy)<br/>Bloqueo de incrustación (frame-ancestors)<br/>X-Content-Type-Options<br/>Referrer-Policy<br/>Permissions-Policy<br/>Cross-Origin-Opener-Policy"]:::alc
  classDef tec fill:#1e1e1e,color:#fff,stroke:#f97316
  classDef alc fill:#fff7ed,color:#1e1e1e,stroke:#f97316
```

Qué permite la política de contenido:

| Recurso | Origen permitido |
| --- | --- |
| Todo por defecto | El propio sitio |
| Scripts | El propio sitio y Turnstile, sin scripts en línea (inline scripts) |
| Marcos (iframes) | Solo Turnstile |
| Conexiones | El propio sitio, incluida la función de contacto |
| Estilos | El propio sitio y estilos en línea que genera Angular |
| Imágenes y fuentes | El propio sitio |
| Incrustar el portafolio en otra página | Nadie |
| Plugins (object) | Ninguno |
| Base de las rutas y destino de formularios | El propio sitio |

```mermaid
sequenceDiagram
  participant V as Vercel
  participant N as Navegador
  participant X as Script ajeno (injected script)
  V-->>N: Página y cabeceras de seguridad
  N->>N: Aplica la política de contenido
  X->>N: Intenta cargarse
  N-->>X: Bloqueado
```

## Cómo crece

```mermaid
flowchart LR
  A["Hoy: dirección de Vercel<br/>remitente de prueba<br/>sin límite de envíos"] --> B["Dominio propio conectado a Vercel<br/>Correo firmado con SPF, DKIM y DMARC<br/>Regla de límite en el cortafuegos (Vercel Firewall)"]
```

Sumar un dominio no cambia nada de lo publicado: la dirección de Vercel sigue funcionando.

← [[05 Nube]] · [[00 Índice|Índice]] · [[07 Cómo encaja todo]] →
