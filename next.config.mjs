/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  // Sert uniquement à produire un aperçu avec des chemins relatifs.
  assetPrefix: process.env.APERCU ? '.' : undefined,
}
