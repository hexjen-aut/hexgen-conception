'use client'
import { demos } from '../contenu/demos'
import { agents } from '../contenu/offres'

export default function Demo({ actif, choisir }) {
  const d = demos[actif]
  return (
    <div className="demo">
      <div className="demo-choix" role="group" aria-label="Choisir un agent à voir en action">
        {agents.map((a) => (
          <button key={a.id} type="button" aria-pressed={a.id === actif} onClick={() => choisir(a.id)}>
            {a.nom}
          </button>
        ))}
      </div>
      <div className="fil" key={actif} aria-live="polite">
        <p className="fil-titre">
          <strong>{d.lieu}</strong>
          <span>{d.heure}</span>
        </p>
        {d.messages.map(([qui, texte], i) => (
          <p key={i} className={`msg ${qui}`} style={{ '--i': i }}>
            <span className="sr">{qui === 'agent' ? 'Agent : ' : 'Client : '}</span>
            {texte}
          </p>
        ))}
        <div className="recu" style={{ '--i': d.messages.length }}>
          <span>Ce que vous recevez</span>
          <strong>{d.recu[0]}</strong>
          <p>{d.recu[1]}</p>
        </div>
      </div>
      <p className="demo-note">Exemple de conversation, entreprise fictive.</p>
    </div>
  )
}
