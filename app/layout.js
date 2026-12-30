import '@fontsource-variable/schibsted-grotesk'
import './globals.css'

export const metadata = {
  title: 'Hexjen Conceptions | Agents IA WhatsApp et sites web, Maroc et Gabon',
  description:
    'Agents IA qui répondent à vos clients sur WhatsApp, sites web, automatisation et image de marque pour les PME du Maroc et du Gabon. Prix affichés en dirhams et en francs CFA.',
  openGraph: {
    title: 'Hexjen Conceptions',
    description: 'Agents IA WhatsApp et sites web pour les PME du Maroc et du Gabon.',
    locale: 'fr_FR',
    type: 'website',
  },
}
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#f05a00' }

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
