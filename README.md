# 🌐 Portafolio Web – Kevin Madrid

¡Bienvenido a mi portafolio personal! Este proyecto fue diseñado y desarrollado con el objetivo de presentar mis habilidades como desarrollador **Fullstack**, así como compartir algunos de los proyectos en los que he trabajado.

La idea fue construir una plataforma profesional, moderna, accesible y responsiva, que refleje tanto mi estilo visual como mis habilidades técnicas.

---

## 📸 Preview del proyecto

![Preview del Portafolio](./src/assets/body.png)

---

## ✨ Características

- 🎨 Diseño minimalista y responsivo.
- 🌗 Soporte para modo claro y oscuro.
- 🌍 Multilenguaje dinámico, Español e Inglés.
- 📬 Formulario de contacto con verificación humana, enviado desde una función sin servidor.
- ⚡ Animaciones suaves y navegación fluida.
- 🔎 Página ya armada al publicar, con vista previa al compartir en redes (Open Graph).
- 🔐 Accesibilidad.

---

## 🛠️ Tecnologías y herramientas

- [Angular v.22](https://angular.dev/overview) con [@angular/ssr](https://angular.dev/guide/ssr) ⭢ página ya armada al publicar
- [Vitest](https://vitest.dev/) ⭢ pruebas unitarias
- [angular-eslint](https://github.com/angular-eslint/angular-eslint) ⭢ calidad del código
- [Docker](https://www.docker.com/) ⭢ entorno local en contenedores
- [TailwindCSS v.4](https://tailwindcss.com/)
- [Zod](https://zod.dev/) ⭢ validación de los mensajes en el servidor
- [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) ⭢ verificación humana
- [Resend](https://resend.com/) ⭢ envío de correos
- [@ngx-translate/core](https://github.com/ngx-translate/core) ⭢ para la traducción de textos
- [Figma](https://figma.com/) ⭢ diseño de interfaz
- [Vercel](https://vercel.com/) ⭢ despliegue del proyecto

---

## 🚀 Cómo ejecutar localmente

Solo necesitas Docker. No se instala Node ni nada más en tu máquina.

⭣ 1. Clonar el repositorio

```console
git clone https://github.com/kevinmadrid-dev/portafolio-dev.git
cd portafolio-dev
```

⭣ 2. Levantar el sitio

```console
docker compose up
```

- NOTA: El proyecto se abrirá en http://localhost:4200
- Para recibir correos en local, copia `.env.example` a `.env` y completa `RESEND_API_KEY` y `CONTACT_EMAIL`. Sin ellos, el envío solo se registra en el log.

⭣ 3. Pruebas, lint y build

```console
docker compose run --rm --no-deps web npm test
docker compose run --rm --no-deps web npm run lint
docker compose run --rm --no-deps web npm run build
```

---

### Contacto

- GitHub: [kevinmadrid-dev](https://github.com/kevinmadrid-dev)
- LinkedIn: [kevinmadrid-dev](https://www.linkedin.com/in/kevinmadrid-dev/)

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
