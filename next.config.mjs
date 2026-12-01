/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // La web vive en la raíz de kgm-industrias.com; NEXT_BASE_PATH compila la vista previa en /preview.
  basePath: process.env.NEXT_BASE_PATH ?? "",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
