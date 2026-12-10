← [[02 Base de datos]] · [[00 Índice|Índice]] · [[04 Frontend]] →

# 2. Backend

El backend tiene una sola tarea: recibir el formulario de contacto, comprobar que es legítimo y enviarlo al correo de Kevin.

## Opciones evaluadas

| Opción | Clave secreta oculta | Freno a bots | Kevin responde directo | Veredicto |
| --- | --- | --- | --- | --- |
| Envío desde el navegador (EmailJS, anterior) | No | Débil | Depende de la plantilla | Se descarta |
| Enlace de correo (mailto) | No aplica | No aplica | Sí | Ya existe como canal directo; no reemplaza al formulario |
| Servicio externo de formularios | Parcial | Parcial | Sí | Agrega un intermediario sin ventajas |
| **Función propia + proveedor de correo + verificación humana** | **Sí** | **Fuerte** | **Sí** | **Elegida** |

## Tecnologías

```mermaid
flowchart LR
  F["Función sin servidor (serverless function)<br/>TypeScript"]:::tec --> FA["Una sola ruta: POST /api/contact<br/>Sin estado<br/>Escala sola con las visitas"]:::alc
  Z["Zod"]:::tec --> ZA["Valida forma y largo de cada campo"]:::alc
  T["Cloudflare Turnstile"]:::tec --> TA["Comprueba que envía una persona<br/>Sin rompecabezas para el visitante<br/>Sin rastreo publicitario"]:::alc
  R["Resend"]:::tec --> RA["Proveedor de correo transaccional (transactional email)<br/>Entrega el mensaje a Kevin<br/>Remitente de prueba: onboarding@resend.dev"]:::alc
  classDef tec fill:#1e1e1e,color:#fff,stroke:#f97316
  classDef alc fill:#fff7ed,color:#1e1e1e,stroke:#f97316
```

## Envío de un mensaje

```mermaid
sequenceDiagram
  actor V as Visitante
  participant F as Función de contacto (contact function)
  participant T as Turnstile
  participant R as Resend
  participant K as Correo de Kevin
  V->>F: Nombre, correo, mensaje y token de verificación (token)
  F->>F: Revisa campo trampa (honeypot) y valida datos
  alt Datos inválidos o campo trampa lleno
    F-->>V: 400, error genérico
  else Datos válidos
    F->>T: Verifica el token
    alt No es una persona
      F-->>V: 403, error genérico
    else Es una persona
      F->>R: Envía el correo con la clave secreta (API key)
      R->>K: Mensaje en texto plano, con responder a (reply-to) el visitante
      F-->>V: 200, enviado
    end
  end
```

Kevin responde con el botón "Responder" de su correo y la respuesta llega directo al visitante.

Sin dominio propio, Resend envía desde su remitente de prueba (`onboarding@resend.dev`). Ese remitente solo puede escribir al correo dueño de la cuenta de Resend, que es justo el de Kevin. Si más adelante se suma un dominio, solo cambia el remitente.

## Controles de seguridad

```mermaid
flowchart LR
  S["Controles de seguridad"] --> SD["Clave del proveedor solo en el servidor, como secreto<br/>Verificación humana validada en el servidor<br/>Campo trampa (honeypot) invisible<br/>Validación estricta: largos máximos y formato de correo<br/>Correo en texto plano: sin HTML inyectado<br/>Remitente fijo; el visitante solo va en responder a (reply-to)<br/>Solo POST, cuerpo pequeño y origen permitido (CORS)<br/>Errores genéricos al visitante<br/>Registros (logs) sin datos personales"]
```

Lo que no resuelve el backend y se decide en otra capa:

- Límite de envíos por visitante (rate limit): no se aplica por ahora, ver la [[06 Exposición en internet|sección 5]].
- Dirección del sitio y remitente del correo: en la [[06 Exposición en internet|sección 5]].
- Dónde corre la función: en Vercel, ver la [[05 Nube|sección 4]].

## Cómo crece

```mermaid
flowchart LR
  A["Hoy: una función de contacto"] --> B["Más rutas en la misma carpeta<br/>Base de datos si se decide<br/>Otro proveedor de correo como respaldo"]
```

← [[02 Base de datos]] · [[00 Índice|Índice]] · [[04 Frontend]] →
