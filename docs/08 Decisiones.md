← [[07 Cómo encaja todo]] · [[00 Índice|Índice]] · [[09 Preguntas abiertas]] →

# Decisiones

## Punto de partida

Lo que ya existe en el repositorio antes de esta revisión. Se mantiene salvo que una decisión lo cambie.

```mermaid
flowchart LR
  A["Angular 20"]:::tec --> AA["Página única (single page)<br/>Componentes independientes (standalone)<br/>Animaciones"]:::alc
  T["Tailwind CSS 4"]:::tec --> TA["Estilos<br/>Tema claro y oscuro"]:::alc
  X["ngx-translate"]:::tec --> XA["Textos en español e inglés"]:::alc
  E["EmailJS"]:::tec --> EA["Envío del formulario de contacto<br/>desde el navegador"]:::alc
  W["Vercel"]:::tec --> WA["Publicación del sitio"]:::alc
  classDef tec fill:#1e1e1e,color:#fff,stroke:#f97316
  classDef alc fill:#fff7ed,color:#1e1e1e,stroke:#f97316
```

## Decisiones tomadas

1. La documentación vive en `docs/` y la raíz del repositorio es la bóveda de Obsidian.
2. Público: 70 % reclutadores y 30 % clientes independientes (freelance). Ante un conflicto, se prioriza al reclutador. Ver [[01 Flujo del negocio|flujo del negocio]].
3. Orden de lo que se espera del visitante: descargar el CV, luego los proyectos y, si lo necesita, contactar. El CV es la acción principal. Ver [[01 Flujo del negocio|flujo del negocio]].
4. El CV no se lee dentro del portafolio: solo se descarga, en computadora o celular. Hay un CV en español y otro en inglés, y siempre se descarga el del idioma activo. Ver [[01 Flujo del negocio|flujo del negocio]].
5. Se mantienen los canales de contacto actuales: formulario, chat (WhatsApp), correo y LinkedIn. El teléfono y el correo personal siguen visibles. Ver [[01 Flujo del negocio|flujo del negocio]].
6. El mensaje del formulario solo llega al correo de Kevin: no se guarda, no hay respuesta automática ni otros avisos. Ver [[01 Flujo del negocio|flujo del negocio]].
7. El alcance es solo el portafolio. Cada proyecto mostrado vive en su propio repositorio; el portafolio muestra su ficha y enlaza al código y a la demo. Ver [[01 Flujo del negocio|flujo del negocio]].
8. Las fichas de proyectos, las habilidades y los CV se actualizan editando este repositorio y volviendo a publicar. Sin panel de administración. Ver [[01 Flujo del negocio|flujo del negocio]].
9. Idiomas: español e inglés. Por defecto se muestra en español y solo el visitante cambia el idioma, con un botón. Una sola dirección para ambos idiomas. Ver [[01 Flujo del negocio|flujo del negocio]].
10. Sin métricas de uso por ahora. Si se agregan después, se suman sin cambiar el resto. Ver [[01 Flujo del negocio|flujo del negocio]].
11. Sin base de datos: no hay mensajes, contenido ni métricas que guardar. Consecuencia de las decisiones 6, 8 y 10. Ver [[02 Base de datos|sección 1]].
12. Se retira EmailJS. El formulario pasa por una función sin servidor (serverless function) propia en TypeScript, que valida con Zod, verifica que envía una persona con Cloudflare Turnstile y entrega el correo con Resend. Kevin responde directo al visitante. Ver [[03 Backend|sección 2]].
13. El frontend se actualiza a Angular 22 con sus prácticas actuales: señales (signals), sin zone.js (zoneless), animaciones con CSS, pruebas con Vitest y reglas de calidad con angular-eslint. Se mantiene ngx-translate, actualizado: la traducción nativa de Angular exige una dirección por idioma y choca con la decisión 9. Todo corre en contenedores descritos en `compose.yaml`. Ver [[04 Frontend|sección 3]].
14. La página se genera ya armada al publicar (prerender) con @angular/ssr, en español y con etiquetas de vista previa para redes (Open Graph). Sigue siendo un sitio estático, sin servidor en cada visita. Ver [[04 Frontend|sección 3]].
15. El sitio y la función de contacto se publican en Vercel, donde el portafolio ya está publicado. Su configuración actual no se toca. Ver [[05 Nube|sección 4]].
16. Sin dominio propio por ahora: el sitio usa la dirección de Vercel y el formulario envía desde el remitente de prueba de Resend, que solo escribe al correo de Kevin. Ver [[06 Exposición en internet|sección 5]].
17. Sin límite de envíos por visitante (rate limit). El freno contra el abuso es la verificación humana de Turnstile, nueva en cada envío, y el campo trampa. Ver [[06 Exposición en internet|sección 5]].
18. Las cabeceras de seguridad viven en `vercel.json`, en el repositorio: política de contenido (Content Security Policy) que solo permite el propio sitio y Turnstile, bloqueo de incrustación, X-Content-Type-Options, Referrer-Policy, Permissions-Policy y Cross-Origin-Opener-Policy. El panel de Vercel no se toca. Ver [[06 Exposición en internet|sección 5]].

← [[07 Cómo encaja todo]] · [[00 Índice|Índice]] · [[09 Preguntas abiertas]] →
