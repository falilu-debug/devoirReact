import FilmCard from "./FilmCard.jsx";

function FilmList({ films, idsFavoris, onToggleFavori, onSupprimer }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {films.map((film) => (
        <FilmCard
          key={film.id}
          film={film}
          estFavori={idsFavoris.includes(film.id)}
          onToggleFavori={onToggleFavori}
          onSupprimer={onSupprimer}
        />
      ))}
    </div>
  );
}

export default FilmList;