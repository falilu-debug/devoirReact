import { useState } from "react";

const formulaireVide = {
  titre: "",
  realisateur: "",
  annee: "",
  genre: "",
  note: "",
  image: "",
};

const genres = [
  "Action",
  "Comédie",
  "Drame",
  "Romance",
  "Science-fiction",
  "Thriller",
  "Animation",
];

const classeChamp =
  "w-full rounded-md border border-bordure bg-[#1a1f27] px-3 py-2 text-texte placeholder:text-[#6f7787] focus:border-ambre focus:outline-none focus:ring-2 focus:ring-ambre/30";
const classeLabel = "mb-1 block text-sm font-medium text-doux";

function AjouterFilm({ onAjouter }) {
  const [form, setForm] = useState(formulaireVide);
  const [confirmation, setConfirmation] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAjouter({
      titre: form.titre.trim(),
      realisateur: form.realisateur.trim(),
      annee: Number(form.annee),
      genre: form.genre,
      note: Number(form.note),
      image: form.image.trim() || "https://placehold.co/300x400?text=Film",
    });

    setConfirmation(`Le film « ${form.titre.trim()} » a été ajouté.`);
    setForm(formulaireVide);
  };

  const handleReset = () => {
    setForm(formulaireVide);
    setConfirmation("");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="mb-6 text-3xl font-semibold">Ajouter un film</h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-bordure bg-carte p-6 shadow-lg shadow-black/20"
      >
        {confirmation && (
          <div
            role="status"
            className="rounded-md border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-emerald-200"
          >
            {confirmation}
          </div>
        )}

        <div>
          <label htmlFor="titre" className={classeLabel}>Titre *</label>
          <input
            id="titre"
            name="titre"
            type="text"
            required
            value={form.titre}
            onChange={handleChange}
            className={classeChamp}
          />
        </div>

        <div>
          <label htmlFor="realisateur" className={classeLabel}>Réalisateur *</label>
          <input
            id="realisateur"
            name="realisateur"
            type="text"
            required
            value={form.realisateur}
            onChange={handleChange}
            className={classeChamp}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="annee" className={classeLabel}>Année *</label>
            <input
              id="annee"
              name="annee"
              type="number"
              min="1888"
              max="2100"
              required
              value={form.annee}
              onChange={handleChange}
              className={classeChamp}
            />
          </div>

          <div>
            <label htmlFor="note" className={classeLabel}>Note sur 10 *</label>
            <input
              id="note"
              name="note"
              type="number"
              min="0"
              max="10"
              step="0.1"
              required
              value={form.note}
              onChange={handleChange}
              className={classeChamp}
            />
          </div>
        </div>

        <div>
          <label htmlFor="genre" className={classeLabel}>Genre *</label>
          <select
            id="genre"
            name="genre"
            required
            value={form.genre}
            onChange={handleChange}
            className={classeChamp}
          >
            <option value="">Choisir un genre</option>
            {genres.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="image" className={classeLabel}>URL de l'affiche (facultatif)</label>
          <input
            id="image"
            name="image"
            type="url"
            placeholder="https://..."
            value={form.image}
            onChange={handleChange}
            className={classeChamp}
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="rounded-md bg-ambre px-5 py-2 font-semibold text-fond transition hover:bg-ambre-clair focus:outline-none focus-visible:ring-2 focus-visible:ring-ambre focus-visible:ring-offset-2 focus-visible:ring-offset-fond"
          >
            Enregistrer
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-md border border-bordure px-5 py-2 font-medium text-texte transition hover:border-doux focus:outline-none focus-visible:ring-2 focus-visible:ring-ambre"
          >
            Réinitialiser
          </button>
        </div>
      </form>
    </div>
  );
}

export default AjouterFilm;