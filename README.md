# Mirge Portafolio

Landing page de una sola página hecha con **Next.js (App Router)** y **Tailwind CSS 4**.

## Mapa del proyecto

```text
app/
├── layout.jsx               Fuentes, metadatos (SEO) y estructura HTML
├── page.jsx                 La landing: Inicio, Servicios, Proyectos, Experiencia y Contacto
├── proyectos/[id]/page.jsx  Página de cada caso de estudio (generada de forma estática)
├── not-found.jsx            Página 404
├── globals.css              Tailwind y colores/fuentes del tema
└── icon.svg                 Favicon
src/
├── assets/images/           Foto y capturas de los proyectos
├── components/              Secciones de la landing (Hero, Services, Projects, ...)
├── content/siteContent.js   Textos: perfil, servicios, stack, experiencia, contacto
└── data/projects.json       Proyectos y casos de estudio
```

## Dónde editar cada cosa

- Textos, experiencia, stack y datos de contacto: `src/content/siteContent.js`
- Proyectos: `src/data/projects.json` (`group`: `clientes`, `equipo` o `practica`; los de práctica no salen en la landing pero tienen su página)
- Imágenes de proyectos: `src/assets/images/projects/` y regístralas en `src/data/projectImages.js`
- Colores y fuentes: `app/globals.css` (`@theme`)
- Formulario de contacto (EmailJS): `src/components/ContactForm.jsx`

Las rutas del portafolio anterior (`/about`, `/resume`, `/work`, `/contact`, `/detalle/:id`) redirigen a la sección o página nueva desde `next.config.mjs`.

## Comandos

```bash
npm run dev     # desarrollo en http://localhost:3000
npm run lint
npm run build
npm run start   # sirve la versión compilada
```
