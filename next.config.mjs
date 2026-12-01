/** @type {import('next').NextConfig} */
// La web vive en la raíz de kgm-industrias.com; NEXT_BASE_PATH compila la vista previa en /preview.
const basePath = process.env.NEXT_BASE_PATH ?? "";

const nextConfig = {
  output: "export",
  basePath,
  // Las <img> de la galería no pasan por next/image: necesitan el prefijo a mano.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
