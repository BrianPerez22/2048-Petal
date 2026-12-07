// Puerto del proyecto: 3048 (ver scripts "dev" y "start" en package.json).
//
// Para GitHub Pages se compila como sitio estático:
//   NEXT_EXPORT=1 NEXT_PUBLIC_BASE_PATH=/2048-Petal npm run build   ->  carpeta out/
const exportar = process.env.NEXT_EXPORT === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(exportar ? { output: 'export', trailingSlash: true, images: { unoptimized: true } } : {}),
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;
