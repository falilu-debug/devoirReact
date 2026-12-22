import { useState } from 'react'
import FilmList from '../components/FilmList.jsx'

export default function Films({ films, idsFavoris, onToggleFavori, onSupprimer }) {
  const [recherche, setRecherche] = useState('')

  const motCle = recherche.trim().toLowerCase()
  const resultats = films.filter((film) => film.titre.toLowerCase().includes(motCle))

  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold">Liste des films</h1>

      <div className="mb-8 max-w-md">
        <label htmlFor="recherche" className="label">Rechercher par titre</label>
        <input
          id="recherche"
          type="search"
          className="champ"
          placeholder="Ex. Inception"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {resultats.length === 0 ? (
        <div className="panneau p-6 text-doux">
          {films.length === 0
            ? 'La collection est vide. Ajoutez un premier film.'
            : `Aucun film ne correspond à « ${recherche} ».`}
        </div>
      ) : (
        <FilmList
          films={resultats}
          idsFavoris={idsFavoris}
          onToggleFavori={onToggleFavori}
          onSupprimer={onSupprimer}
        />
      )}
    </>
  )
}