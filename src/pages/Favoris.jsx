import { Link } from "react-router-dom";
import GrilleFilms from "../components/FilmList.jsx";

function Favoris({ films, onToggleFavori, onSupprimer }) {
  const idsFavoris = films.map((film) => film.id);

  return (
    <>
      <h2 className="mb-6 text-3xl font-semibold">Mes films favoris</h2>

      {films.length === 0 ? (
        <div className="rounded-xl border border-bordure bg-carte p-6">
          <p className="mb-4 text-doux">Vous n'avez encore aucun favori.</p>
          <Link to="/films" className="btn-principal">
            Parcourir les films
          </Link>
        </div>
      ) : (
        <GrilleFilms
          films={films}
          idsFavoris={idsFavoris}
          onToggleFavori={onToggleFavori}
          onSupprimer={onSupprimer}
        />
      )}
    </>
  );
}

export default Favoris;