import { useState } from 'react'
import { Link } from 'react-router-dom'

const liens = [
  { to: '/', label: 'Accueil' },
  { to: '/films', label: 'Films' },
  { to: '/ajouter', label: 'Ajouter un film' },
  { to: '/favoris', label: 'Favoris', avecBadge: true },
]

export default function Navbar({ nbFavoris }) {
  const [menuOuvert, setMenuOuvert] = useState(false)

  const fermerMenu = () => setMenuOuvert(false)

  const classeLien =
    'flex items-center rounded-md px-3 py-2 text-sm font-medium text-doux transition hover:text-texte focus:outline-none focus-visible:ring-2 focus-visible:ring-ambre'

  const contenuLien = (lien) => (
    <>
      {lien.label}
      {lien.avecBadge && (
        <span className="ml-2 rounded-full bg-ambre px-2 py-0.5 text-xs font-bold text-fond">
          {nbFavoris}
        </span>
      )}
    </>
  )

  return (
    <header className="sticky top-0 z-10 border-b border-bordure bg-nav">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-serif text-xl font-semibold text-texte">
          CinéGestion
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Menu principal">
          {liens.map((lien) => (
            <Link key={lien.to} to={lien.to} className={classeLien}>
              {contenuLien(lien)}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="btn-secondaire px-3 py-1.5 md:hidden"
          aria-expanded={menuOuvert}
          aria-controls="menu-mobile"
          onClick={() => setMenuOuvert(!menuOuvert)}
        >
          {menuOuvert ? 'Fermer' : 'Menu'}
        </button>
      </div>

      {menuOuvert && (
        <nav
          id="menu-mobile"
          className="border-t border-bordure px-4 py-2 md:hidden"
          aria-label="Menu mobile"
        >
          {liens.map((lien) => (
            <Link key={lien.to} to={lien.to} className={classeLien} onClick={fermerMenu}>
              {contenuLien(lien)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
