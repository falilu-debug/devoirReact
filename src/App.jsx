import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Accueil from './pages/Accueil.jsx'
import Films from './pages/Films.jsx'
import AjouterFilm from './pages/AjouterFilm.jsx'
import Favoris from './pages/Favoris.jsx'

const filmsInitiaux = [
  {
    id: 1,
    titre: "Inception",
    realisateur: "Christopher Nolan",
    annee: 2010,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Inception"
  },
  {
    id: 2,
    titre: "Titanic",
    realisateur: "James Cameron",
    annee: 1997,
    genre: "Romance",
    note: 8,
    image: "https://placehold.co/300x400?text=Titanic"
  },
  {
    id: 3,
    titre: "Avatar",
    realisateur: "James Cameron",
    annee: 2009,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Avatar"
  },
  {
    id: 4,
    titre: "The Dark Knight",
    realisateur: "Christopher Nolan",
    annee: 2008,
    genre: "Action",
    note: 10,
    image: "https://placehold.co/300x400?text=Dark+Knight"
  },
  {
    id: 5,
    titre: "Gladiator",
    realisateur: "Ridley Scott",
    annee: 2000,
    genre: "Action",
    note: 8,
    image: "https://placehold.co/300x400?text=Gladiator"
  }
]

export default function App() {
  const [films, setFilms] = useState(filmsInitiaux)
  const [idsFavoris, setIdsFavoris] = useState([])

  const favoris = films.filter((film) => idsFavoris.includes(film.id))

  const ajouterFilm = (nouveauFilm) => {
    const id = films.length > 0 ? Math.max(...films.map((f) => f.id)) + 1 : 1
    setFilms([...films, { ...nouveauFilm, id }])
  }

  const supprimerFilm = (id) => {
    const index = films.findIndex((film) => film.id === id)
    if (index === -1) return
    setFilms([...films.slice(0, index), ...films.slice(index + 1)])
    setIdsFavoris(idsFavoris.filter((fid) => fid !== id))
  }

  const toggleFavori = (id) => {
    setIdsFavoris(
      idsFavoris.includes(id)
        ? idsFavoris.filter((fid) => fid !== id)
        : [...idsFavoris, id]
    )
  }

  return (
    <>
      <Navbar nbFavoris={favoris.length} />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <Routes>
          <Route
            path="/"
            element={<Accueil nbFilms={films.length} nbFavoris={favoris.length} />}
          />
          <Route
            path="/films"
            element={
              <Films
                films={films}
                idsFavoris={idsFavoris}
                onToggleFavori={toggleFavori}
                onSupprimer={supprimerFilm}
              />
            }
          />
          <Route
            path="/ajouter"
            element={<AjouterFilm onAjouter={ajouterFilm} />}
          />
          <Route
            path="/favoris"
            element={
              <Favoris
                films={favoris}
                onToggleFavori={toggleFavori}
                onSupprimer={supprimerFilm}
              />
            }
          />
          <Route
            path="*"
            element={
              <div className="panneau p-8 text-center">
                <h1 className="mb-2 text-2xl font-semibold">Page introuvable</h1>
                <p className="text-doux">Cette page n'existe pas.</p>
              </div>
            }
          />
        </Routes>
      </main>
    </>
  )
}