/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // ⚡ désactive l’optimisation qui bloque parfois en local
  },
}

module.exports = nextConfig
