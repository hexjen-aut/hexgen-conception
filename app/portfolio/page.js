import Portfolio from '../../composants/Portfolio'
import './portfolio.css'

export const metadata = {
  title: 'Lord Sanemi | Sites, applications et agents IA',
  description: 'Développeur web à Casablanca, fondateur de Hexjen Conceptions et de WennaShop. Projets en ligne au Maroc et au Gabon.',
  openGraph: { title: 'Lord Sanemi', description: 'Sites, applications et agents IA pour des entreprises du Gabon et du Maroc.', locale: 'fr_FR', type: 'profile' },
}
export const viewport = { themeColor: '#ffffff' }

export default function Page() {
  return <Portfolio />
}
