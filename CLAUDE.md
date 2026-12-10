# CLAUDE.md

Portafolio web personal de Kevin Madrid, desarrollador fullstack. Es una página única que presenta su perfil, habilidades y proyectos, ofrece su currículum (CV) y recibe mensajes de contacto. Está dirigida a reclutadores y posibles clientes. Hoy se despliega en Vercel.

## Fuente de verdad

- El diseño vive en `docs/`. La raíz del repositorio es la bóveda de Obsidian (`.obsidian/`).
- Archivos numerados desde `00 Índice.md` hasta "Preguntas abiertas", enlazados en orden con enlaces de Obsidian (`[[...]]`). Juntos son la fuente de verdad.
- Ante cualquier duda de diseño, nombres, alcance o tecnologías que no esté en `docs/`, detenerse y preguntar.

## Archivos de `docs/`

- Cada archivo empieza y termina con una línea de navegación: anterior, índice y siguiente. Si se agrega, quita o renombra un archivo, actualizar esa navegación y el índice.
- Las referencias a otra sección se escriben como enlace al archivo, por ejemplo `[[05 Nube|sección 4]]`. Dentro de los diagramas Mermaid solo se pone el número.
- No crear otros archivos (registros de decisiones, anexos, requerimientos) salvo pedido expreso. La excepción es la documentación de lo implementado.
- Lo ya desarrollado se documenta en archivos nuevos, en una carpeta por entorno dentro de `docs/` (`docs/Base de datos/`, `docs/Backend/`, `docs/Frontend/`, `docs/Nube/`, `docs/Exposición en internet/`). Cada carpeta se crea cuando su entorno tenga lo primero desarrollado. Esos archivos describen lo construido; los numerados describen el diseño. El índice tiene una sección "Lo construido" que los enlaza.
- "Decisiones" y "Preguntas abiertas" se numeran al final, cuando existan los demás archivos numerados.

## Forma de trabajo

- Responder siempre en español.
- En el diseño se pule **una pregunta a la vez**: una sola pregunta por turno, empezando por la primera de "Preguntas abiertas", con una o dos líneas de por qué importa.
- Toda pregunta o decisión viene con opciones en ranking, la recomendada como 01, cada una con su motivo.
- Después de cada respuesta: actualizar en todos los archivos las secciones y diagramas afectados, agregar la decisión en "Decisiones tomadas" y sacar la pregunta resuelta de "Preguntas abiertas".
- Sin control de versiones del documento, sin requerimientos con ID, sin costos, plazos ni equipo. Describir la solución ideal, no la más barata.
- Cada propuesta debe poder empezar pequeña y crecer sumando réplicas, bases, celdas o regiones, sin reemplazar tecnologías.

## Estilo del documento

- Primero el flujo del negocio, sin tecnologías: actores, recorrido, dinero y estados. Si una decisión cambia el negocio, actualizarlo también.
- Luego, de abajo hacia arriba: 1. base de datos, 2. backend, 3. frontend, 4. nube, 5. exposición en internet. Al final: cómo encaja todo, decisiones tomadas y preguntas abiertas. Cada sección presenta solo lo suyo, sin adelantar tecnologías de capas superiores.
- La base de datos se describe de forma general; solo se baja al detalle cuando hace falta.
- Frases claras y cortas, sin emojis. Priorizar gráficos sobre texto.
- Toda la documentación, incluidos los gráficos, va en español, con el término en inglés entre paréntesis la primera vez que aparece en cada archivo y en cada gráfico, por ejemplo "puerta de entrada (gateway)". Se mantienen tal cual los nombres propios de tecnologías y productos y las palabras comunes en el español de Perú (panel, stock, app).
- Diagramas en Mermaid dentro del Markdown. Para flujos entre actores o servicios, preferir `sequenceDiagram`.
- Para explicar una tecnología: nodo oscuro con la tecnología (`classDef tec`) apuntando a un nodo claro con lo que engloba (`classDef alc`).
- Etiquetas con tildes, espacios o paréntesis van entre comillas, también en `erDiagram`. Evitar `direction` dentro de subgrafos conectados y filas largas de nodos: para listas, un solo nodo con `<br/>`.

## Implementación

- Solo cuando el diseño esté listo.
- Clean code: nombres claros, funciones pequeñas con una sola responsabilidad, sin duplicación, sin código muerto.
- Sin comentarios en el código. Solo en archivos de configuración o donde sean realmente necesarios.
- Código en inglés: variables, funciones, clases, archivos, carpetas, endpoints, eventos y logs.
- Base de datos en inglés en lo estructural (esquemas, tablas, columnas, tipos, enumeraciones y sus valores, índices, restricciones, funciones, políticas, migraciones). Solo los datos que ve el usuario van en español.
- De cara al usuario, en el idioma elegido por el visitante, con español por defecto: pantallas, mensajes, errores, correos y notificaciones. Las direcciones (URL) que ve el usuario van en español; las rutas internas del código, en inglés.
- Un solo repositorio git para todo el código.
- Nada se instala en la máquina local ni en ninguna otra: ni runtimes, ni bases, ni herramientas de build. Todo se levanta con contenedores, y el entorno local se describe en un solo archivo en la raíz.
- Al terminar cada fase de desarrollo:
  1. Aplicar `/code-review` sobre lo desarrollado y corregir los hallazgos.
  2. Documentar lo construido en la carpeta del entorno dentro de `docs/`: qué se construyó, dónde vive y cómo se ejecuta. Mismo estilo del documento.
- Mantener al día la sección "Comandos" cuando cambien el build, el lint o las pruebas.

## Git

- No hacer `git add` ni `git commit`: el usuario los hace a mano.
- Mensajes de commit según [.github/instrucciones-commits.md](.github/instrucciones-commits.md).

## Arquitectura resumida

- Base de datos: ninguna.
- Backend: una función sin servidor en TypeScript, `POST /api/contact`. Valida con Zod, verifica con Cloudflare Turnstile y envía el correo con Resend. Las claves van solo en secretos del servidor.
- Frontend: Angular 22 sin zone.js, con señales, Tailwind CSS 4 y ngx-translate. Pruebas con Vitest y lint con angular-eslint. Página ya armada al publicar (prerender estático) con @angular/ssr, hidratación sin la incremental y Open Graph con la dirección `https://portafolio-dev-delta.vercel.app`. El formulario envía a `/api/contact` con el widget de Turnstile.
- Código: `api/contact.ts` (entrada de Vercel), `server/` (lógica y servidor local), `shared/` (contrato común) y `src/` (Angular).
- Entorno local: `compose.yaml` con `install` (dependencias), `api` (servidor local en el puerto 3000) y `web` (Angular, reenvía `/api` a `api`). Node 26 en contenedor. Secretos locales en `.env`, copiado de `.env.example`.
- Nube: Vercel publica la página y correrá la función de contacto. Su configuración actual no se toca.
- Exposición en internet: sin dominio propio; dirección de Vercel y remitente de prueba de Resend (`onboarding@resend.dev`). Sin límite de envíos: el freno es Turnstile. Cabeceras de seguridad en `vercel.json`; la página no lleva scripts en línea (CSS crítico en línea desactivado en `angular.json`).

## Comandos

Todo corre en contenedor, desde la raíz:

| Qué | Comando |
| --- | --- |
| Levantar el sitio en http://localhost:4200 | `docker compose up` |
| Reiniciar el servidor local tras editar `server/` | `docker compose restart api` |
| Instalar dependencias | `docker compose run --rm --no-deps web npm ci` |
| Pruebas (frontend y servidor) | `docker compose run --rm --no-deps web npm test` |
| Solo pruebas del servidor | `docker compose run --rm --no-deps web npm run test:server` |
| Lint y revisión de tipos del servidor | `docker compose run --rm --no-deps web npm run lint` |
| Build de producción | `docker compose run --rm --no-deps web npm run build` |
| Revisar vulnerabilidades | `docker compose run --rm --no-deps web npm audit` |
