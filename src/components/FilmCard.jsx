export default function FilmCard({ film, estFavori, onToggleFavori, onSupprimer }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-bordure bg-carte shadow-lg shadow-black/20">
      <img
        src={film.image}
        alt={`Affiche de ${film.titre}`}
        className="h-80 w-full bg-[#2f3642] object-cover"
      />

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-3 text-lg font-semibold">{film.titre}</h3>

        <dl className="mb-5 space-y-1 text-sm">
          <div className="flex gap-2">
            <dt className="w-24 shrink-0 text-doux">Réalisateur</dt>
            <dd>{film.realisateur}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-24 shrink-0 text-doux">Année</dt>
            <dd>{film.annee}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-24 shrink-0 text-doux">Genre</dt>
            <dd>{film.genre}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-24 shrink-0 text-doux">Note</dt>
            <dd>{film.note}/10</dd>
          </div>
        </dl>

        <div className="mt-auto flex gap-2">
          <button
            type="button"
            aria-pressed={estFavori}
            onClick={() => onToggleFavori(film.id)}
            className={`flex-1 rounded-md border px-3 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ambre ${
              estFavori
                ? 'border-ambre bg-ambre text-fond hover:bg-ambre-clair'
                : 'border-ambre text-ambre hover:bg-ambre hover:text-fond'
            }`}
          >
            {estFavori ? '★ Retirer des favoris' : '☆ Ajouter aux favoris'}
          </button>
          <button
            type="button"
            onClick={() => onSupprimer(film.id)}
            className="rounded-md border border-red-400/60 px-3 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            Supprimer
          </button>
        </div>
      </div>
    </article>
  )
}
