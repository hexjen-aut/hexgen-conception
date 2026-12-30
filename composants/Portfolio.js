import { contact } from '../contenu/offres'
import { enCours, parcours, portrait, projets } from '../contenu/projets'

const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Bonjour Lord Sanemi, je voudrais vous parler d’un projet.')}`

export default function Portfolio({ lienSite = '/' }) {
  return (
    <div className="pf">
      <a className="evitement" href="#projets">Aller aux projets</a>
      <header className="pf-entete">
        <a href={lienSite}>Hexjen</a>
        <nav aria-label="Navigation du portfolio">
          <a href="#projets">Projets</a>
          <a href="#parcours">Parcours</a>
          <a href="#parler">Contact</a>
        </nav>
      </header>
      <main>
        <section className="pf-accueil">
          <h1 className="nom">Lord Sanemi</h1>
          <div className="pf-deux">
            <p className="pf-phrase">Je construis des sites, des applications et des agents IA pour des entreprises du Gabon et du Maroc.</p>
            {portrait && <img className="pf-portrait" src={portrait} alt="Portrait de Lord Sanemi" />}
            <div className="pf-intro">
              <p>Développeur web, fondateur de Hexjen Conceptions et de WennaShop. Je vis à Casablanca.</p>
              <div className="actions">
                <a className="bouton plein" href="#projets">Voir les projets</a>
                <a className="bouton" href={whatsapp}>M’écrire sur WhatsApp</a>
              </div>
            </div>
          </div>
        </section>

        <section className="pf-projets" id="projets">
          <h2>Trois projets que vous pouvez ouvrir</h2>
          {projets.map((p) => (
            <article key={p.id}>
              <img src={p.capture} width="1372" height="857" loading="lazy" alt={`Page d’accueil de ${p.nom}`} />
              <div>
                <h3>{p.nom}</h3>
                <p className="etat">{p.etat}</p>
                <dl>
                  <dt>Le besoin</dt><dd>{p.besoin}</dd>
                  <dt>Ce que j’ai construit</dt><dd>{p.construit}</dd>
                  <dt>Les outils</dt><dd>{p.outils}</dd>
                </dl>
                <a className="bouton" href={p.lien}>{p.texteLien}{p.texteLien === 'Voir le site' && <span className="sr"> {p.nom}</span>}</a>
              </div>
            </article>
          ))}
        </section>

        <section className="pf-cours">
          <h2>Aussi en cours</h2>
          <ul>
            {enCours.map(([nom, quoi, outils]) => <li key={nom}><h3>{nom}</h3><p>{quoi}</p><p>{outils}</p></li>)}
          </ul>
        </section>

        <section className="pf-parcours pf-deux" id="parcours">
          <h2>De Tchibanga à Casablanca</h2>
          <div>
            <p className="pf-grand">Je suis né à Tchibanga, dans le sud du Gabon. Je vis aujourd’hui à Casablanca, et mes projets relient les deux pays.</p>
            <p>Avec WennaShop, je ne fais pas que coder : je m’occupe aussi des vendeurs, des paiements et des clients. C’est ce qui me permet de proposer des outils utiles à un commerçant, pas seulement jolis.</p>
            {parcours.map((t) => <p key={t}>{t}</p>)}
          </div>
        </section>

        <section className="pf-parler" id="parler">
          <h2>Parlons de votre projet</h2>
          <div>
            <a className="bouton plein" href={whatsapp}>Écrire sur WhatsApp</a>
            <a href={`tel:+${contact.whatsapp}`}>{contact.whatsappAffiche}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </section>
      </main>
      <footer>
        <a href={lienSite}><img src="/logo-couleur.svg" width="242" height="40" alt="Hexjen Conceptions" /></a>
        <p>Lord Sanemi, Casablanca, Maroc</p>
      </footer>
    </div>
  )
}
