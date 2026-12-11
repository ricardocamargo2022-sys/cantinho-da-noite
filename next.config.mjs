/** @type {import('next').NextConfig} */
const nextConfig = {
  // fixa a raiz do projeto (evita o Next "subir" para outra pasta com lockfile)
  outputFileTracingRoot: import.meta.dirname,
};
export default nextConfig;
