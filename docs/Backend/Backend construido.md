[[00 Índice|Índice]]

# Backend construido

Lo que existe hoy en el repositorio para el servidor (backend). El diseño está en [[03 Backend|sección 2]].

## Qué se construyó

- Una función sin servidor (serverless function) en TypeScript: `POST /api/contact`.
- Validación de los datos con Zod, con los mismos límites que usa el formulario.
- Verificación humana con Cloudflare Turnstile antes de enviar.
- Envío del correo con Resend, desde el remitente de prueba `onboarding@resend.dev`. La respuesta (reply-to) va al correo del visitante.
- Campo trampa (honeypot) invisible: si llega con texto, el mensaje se rechaza.
- Solo acepta envíos desde la misma dirección de la página (origen, origin).
- Cuerpo máximo de 8 KB y respuestas sin caché (no-store).
- Respuestas con un código corto en inglés; el texto que ve el visitante lo pone la interfaz en su idioma.
- Deja en el registro (log) el motivo de cada rechazo de origen o de verificación, sin datos del visitante: `contact_origin_rejected`, `turnstile_rejected` con los códigos de Cloudflare, `turnstile_unreachable` y `contact_mail_failed` con el error de Resend.
- Se retiró EmailJS del proyecto.

## Recorrido de un mensaje

```mermaid
sequenceDiagram
  actor V as Visitante
  participant W as Formulario
  participant F as Función de contacto (contact function)
  participant T as Cloudflare Turnstile
  participant R as Resend
  V->>W: Completa el formulario y la verificación
  W->>F: POST /api/contact
  F->>F: Revisa método, origen, tamaño y datos
  alt Algo no cuadra
    F-->>W: 403 o 400
  else Datos válidos
    F->>T: ¿Es una persona?
    alt No pasa
      T-->>F: No
      F-->>W: 403
    else Pasa
      F->>R: Envía el correo
      alt Falla el envío
        F-->>W: 502
      else Enviado
        F-->>W: 200
      end
    end
  end
  W-->>V: Mensaje de éxito o de error
```

| Respuesta | Código | Cuándo |
| --- | --- | --- |
| 200 | `sent` | El correo salió |
| 400 | `invalid_request` | Cuerpo muy grande, JSON roto, datos inválidos o campo trampa lleno |
| 403 | `forbidden_origin` | El envío no viene de la página |
| 403 | `verification_failed` | Turnstile no confirmó a una persona |
| 405 | `method_not_allowed` | No es `POST` |
| 502 | `delivery_failed` | Resend no pudo enviar |

## Dónde vive

```mermaid
flowchart LR
  A["api/contact.ts"] --> AD["Punto de entrada (entry point) que Vercel publica como /api/contact"]
  S["server/contact/"] --> SD["contact-schema: reglas de los datos<br/>contact-handler: el recorrido completo<br/>turnstile-verifier: consulta a Turnstile<br/>resend-mailer: arma y envía el correo<br/>create-production-handler: une todo con los secretos"]
  D["server/dev-server.ts"] --> DD["Servidor local en el puerto 3000"]
  C["shared/contact.ts"] --> CD["Ruta, límites y forma del mensaje<br/>compartidos con el frontend"]
```

El recorrido no conoce a Turnstile ni a Resend: recibe ambas piezas desde afuera. Así se prueba sin red y se cambia una pieza sin tocar las demás.

## Secretos

| Variable | Qué es |
| --- | --- |
| `RESEND_API_KEY` | Clave secreta (API key) de Resend |
| `TURNSTILE_SECRET_KEY` | Clave secreta de Turnstile |
| `CONTACT_EMAIL` | Correo donde llegan los mensajes |

En producción van en las variables de entorno (environment variables) de Vercel. En local van en un archivo `.env` en la raíz, copiado de `.env.example`, que git ignora. La llave pública de Turnstile (site key) va en `src/environments/environment.ts`.

## Cómo se ejecuta

```mermaid
flowchart LR
  I["install<br/>instala dependencias"] --> A["api<br/>servidor local :3000"]
  I --> W["web<br/>Angular :4200"]
  W -->|"/api, por proxy"| A
```

- `docker compose up` levanta los tres servicios.
- Sin `.env`, Turnstile usa sus llaves de prueba, que siempre aprueban, y el correo no se envía: solo se registra en el log del servicio `api`.
- Con `RESEND_API_KEY` y `CONTACT_EMAIL` en `.env`, el correo se envía de verdad.
- En Windows, el servicio `api` no ve los cambios de archivos: tras editar `server/`, reiniciarlo con `docker compose restart api`.

| Qué | Comando |
| --- | --- |
| Pruebas del servidor | `docker compose run --rm --no-deps web npm run test:server` |
| Revisión de tipos del servidor | `docker compose run --rm --no-deps web npm run typecheck:server` |

`npm test` y `npm run lint` ya incluyen ambos.

## Pendiente

- Cargar los tres secretos en Vercel.
- Probar la función en un despliegue de vista previa (preview) antes de publicar en la dirección principal.

[[00 Índice|Índice]]
