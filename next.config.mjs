/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  trailingSlash: true, // /portfolio/index.html : lisible par tous les hébergeurs
  // Sert uniquement à produire un aperçu avec des chemins relatifs.
  assetPrefix: process.env.APERCU ? '.' : undefined,
}
