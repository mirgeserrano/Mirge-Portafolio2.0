/** @type {import('next').NextConfig} */
const nextConfig = {
  // Las rutas del portafolio anterior ahora son secciones de la landing.
  async redirects() {
    return [
      { source: "/about", destination: "/#inicio", permanent: true },
      { source: "/resume", destination: "/#experiencia", permanent: true },
      { source: "/work", destination: "/#proyectos", permanent: true },
      { source: "/contact", destination: "/#contacto", permanent: true },
      { source: "/detalle/:id", destination: "/proyectos/:id", permanent: true },
    ];
  },
};

export default nextConfig;
