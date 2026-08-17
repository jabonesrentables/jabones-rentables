import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Genera carpeta+index.html (ej. /ebook/index.html) en vez de archivos
  // planos (ebook.html). Necesario para que las URLs limpias funcionen en
  // cualquier hosting estático (Apache/LiteSpeed) sin configuración extra.
  trailingSlash: true,
};

export default nextConfig;
