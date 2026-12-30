'use client'
import { useEffect, useState } from 'react'
import Demo from './Demo'
import {
  agents, contact, devises, etapes, inclus,
  moisEngagement, nonInclus, questions, services, sites,
} from '../contenu/offres'
import { atouts, photoFondateur, projets } from '../contenu/projets'

const nombre = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0')
const lienWhatsApp = (texte) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(texte)}`

export default function Site({ lienPortfolio = '/portfolio/' }) {
  const [devise, setDevise] = useState('dh')
  const [demo, setDemo] = useState('accueil')
  const [besoin, setBesoin] = useState('')
  const [nom, setNom] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Africa/Libreville') setDevise('fcfa')
  }, [])

  const prix = (p) => `${nombre(p[devise])}\u00a0${devises[devise].suffixe}`
  const demande = [
    'Bonjour Hexjen,',
    nom && `Je m’appelle ${nom}.`,
    besoin ? `Je suis intéressé(e) par : ${besoin}.` : 'Je voudrais des informations sur vos services.',
    message,
  ].filter(Boolean).join('\n')

  const choixDevise = (
    <div className="devise" role="group" aria-label="Pays et monnaie">
      {Object.entries(devises).map(([id, d]) => (
        <button key={id} type="button" aria-pressed={devise === id} onClick={() => setDevise(id)}>
          {d.nom}
        </button>
      ))}
    </div>
  )

  const offres = (liste) => (
    <ul className="offres">
      {liste.map((s) => (
        <li key={s.id}>
          <h3>{s.nom}</h3>
          <p>{s.detail}{s.delai && ` Livré en ${s.delai}.`}</p>
          <strong>
            {s.des && 'Dès '}{s.prix ? prix(s.prix) : 'Sur devis'}
            {s.parMois && <small> par mois</small>}
          </strong>
          <a href="#contact" onClick={() => setBesoin(s.nom)}>Demander<span className="sr"> : {s.nom}</span></a>
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <a className="evitement" href="#contenu">Aller au contenu</a>
      <header className="entete">
        <a className="marque" href="#haut">
          <img src="/logo-noir.svg" width="242" height="40" alt="Hexjen Conceptions" />
        </a>
        <nav aria-label="Navigation principale">
          <a href="#agents">Agents IA</a>
          <a href="#sites">Sites web</a>
          <a href="#services">Services</a>
          <a className="large" href="#realisations">Réalisations</a>
          <a className="large" href="#apropos">À propos</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="contenu">
        <section className="hero" id="haut">
          <div className="hero-texte">
            <h1>Vos clients écrivent à toute heure. Nous construisons ce qui leur répond.</h1>
            <p>Agents IA sur WhatsApp, sites web, automatisation et image de marque pour les PME du Maroc et du Gabon.</p>
            <div className="actions">
              <a className="bouton plein" href={lienWhatsApp('Bonjour Hexjen, je voudrais réserver un appel de 20 minutes.')}>Réserver un appel de 20 minutes</a>
              <a className="bouton trait" href="#agents">Voir les prix</a>
            </div>
          </div>
          <Demo actif={demo} choisir={setDemo} />
        </section>

        <section className="bande" id="agents">
          <div className="titre">
            <h2>Trois agents, chacun reprend le précédent</h2>
            {choixDevise}
          </div>
          <div className="escalier">
            {agents.map((a) => (
              <article key={a.id} className={`marche ${a.id}`}>
                <h3>{a.nom}</h3>
                <p>{a.resume}</p>
                <p className="prix"><strong>{prix(a.mensuel)}</strong> par mois</p>
                <p className="mise">{prix(a.miseEnPlace)} de mise en place</p>
                <ul>
                  {a.base && <li className="base">Tout l’agent {a.base}</li>}
                  {a.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <dl>
                  <div><dt>Pour</dt><dd>{a.pour}</dd></div>
                  <div><dt>Prêt en</dt><dd>{a.delai}</dd></div>
                  <div>
                    <dt>Total sur {moisEngagement} mois</dt>
                    <dd>{prix({ [devise]: a.miseEnPlace[devise] + moisEngagement * a.mensuel[devise] })}</dd>
                  </div>
                </dl>
                <a className="bouton" href="#contact" onClick={() => setBesoin(`Agent ${a.nom}`)}>Choisir {a.nom}</a>
              </article>
            ))}
          </div>
          <p className="lancement">
            <strong>Offre de lancement pour les 3 premiers clients :</strong> la mise en place à moitié prix, contre un engagement de 6 mois et un témoignage vidéo.
          </p>
          <div className="deux">
            <div>
              <h3>Compris dans l’abonnement</h3>
              <ul className="liste">{inclus.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div>
              <h3>Facturé à part</h3>
              <ul className="liste">{nonInclus.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="bande surface" id="sites">
          <div className="titre">
            <h2>Des sites web qui mènent à une conversation</h2>
            {choixDevise}
          </div>
          {offres(sites)}
        </section>

        <section className="bande" id="services">
          <div className="titre">
            <h2>Nos autres services</h2>
            {choixDevise}
          </div>
          {services.map((g) => (
            <div className="groupe" key={g.titre}>
              <h3 className="groupe-titre">{g.titre}</h3>
              {offres(g.offres)}
            </div>
          ))}
        </section>

        <section className="bande surface" id="methode">
          <h2>Votre agent IA, de l’appel à la mise en ligne</h2>
          <ol className="etapes">
            {etapes.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </section>

        <section className="bande" id="realisations">
          <div className="titre">
            <h2>Ce que nous avons déjà construit</h2>
            <p>Une marketplace, un restaurant et une école, entre Casablanca et Libreville.</p>
          </div>
          <div className="projets">
            {projets.map((p) => (
              <article key={p.id}>
                <img src={p.capture} width="1372" height="857" loading="lazy" alt={`Page d’accueil de ${p.nom}`} />
                <div>
                  <h3>{p.nom}</h3>
                  <p className="etat">{p.etat}{p.lieu && `, ${p.lieu}`}</p>
                  <p>{p.resume}</p>
                  <a href={p.lien}>{p.texteLien}{p.texteLien === 'Voir le site' && <span className="sr"> {p.nom}</span>}</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bande surface" id="apropos">
          <div className={photoFondateur ? 'apropos avec-photo' : 'apropos'}>
            {photoFondateur && <img src={photoFondateur} alt="Lord Sanemi, fondateur de Hexjen Conceptions" />}
            <div>
              <h2>Le fondateur construit lui-même votre projet</h2>
              <p className="chapo">Lord Sanemi est né à Tchibanga, au Gabon, et vit à Casablanca. Développeur web, il a fondé Hexjen Conceptions pour les PME de ces deux pays.</p>
              <p>Il a créé WennaShop, où il gère à la fois le code, les vendeurs, les paiements et les messages des clients. Il connaît donc les questions que vous vous posez : comment être payé, comment livrer, qui répond quand la boutique est fermée.</p>
            </div>
            <div>
              <ul className="atouts">
                {atouts.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
              </ul>
              <a className="bouton accent" href={lienPortfolio}>Voir son portfolio</a>
            </div>
          </div>
        </section>

        <section className="bande orange">
          <div className="preuve">
            <h2>Nous utilisons ce que nous vendons</h2>
            <div>
              <p>WennaShop est notre propre marketplace entre le Gabon et le Maroc. Nous avons construit le site, et son agent WhatsApp fonctionne sur le même principe que les vôtres.</p>
              <a className="bouton plein" href="https://www.wennashop.com">Visiter WennaShop</a>
            </div>
          </div>
        </section>

        <section className="bande">
          <div className="faq">
            <h2>Questions fréquentes</h2>
            <div>
              {questions.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}
            </div>
          </div>
        </section>

        <section className="bande surface" id="contact">
          <div className="contact">
            <div>
              <h2>Dites-nous ce que vos clients vous demandent</h2>
              <p>Votre message s’ouvre dans WhatsApp. Vous le relisez, puis vous l’envoyez.</p>
              <p className="coord">
                <a href={lienWhatsApp('Bonjour Hexjen,')}>{contact.whatsappAffiche}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </div>
            <form onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="nom">Votre nom</label>
              <input id="nom" autoComplete="name" value={nom} onChange={(e) => setNom(e.target.value)} />
              <label htmlFor="besoin">Ce qui vous intéresse</label>
              <select id="besoin" value={besoin} onChange={(e) => setBesoin(e.target.value)}>
                <option value="">Je ne sais pas encore</option>
                {agents.map((a) => <option key={a.id}>{`Agent ${a.nom}`}</option>)}
                {[...sites, ...services.flatMap((g) => g.offres)].map((s) => <option key={s.id}>{s.nom}</option>)}
              </select>
              <label htmlFor="message">Votre activité et votre besoin</label>
              <textarea id="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
              <a className="bouton plein" href={lienWhatsApp(demande)}>Continuer sur WhatsApp</a>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <img src="/logo-couleur.svg" width="242" height="40" alt="Hexjen Conceptions" />
        <nav aria-label="Pied de page">
          <a href="#realisations">Réalisations</a>
          <a href="#apropos">À propos</a>
        </nav>
        <p>Hexjen Conceptions, Casablanca, Maroc</p>
        <p>Ce site n’enregistre aucune donnée : vos messages passent par WhatsApp.</p>
      </footer>
    </>
  )
}
