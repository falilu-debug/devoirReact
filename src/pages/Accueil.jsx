import { Link } from "react-router-dom";

function Accueil({ nbFilms }) {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-semibold md:text-5xl">  Bienvenue sur CINÉ+ </h1>

      <p className="mt-4 text-lg text-doux">  Votre petite application de gestion de films. </p>
      <p >  Nombre de films dans la collection : <strong>{nbFilms}( a modifier)</strong> </p>
      <Link to="/films" className="btn-principal mt-6">  Voir les films</Link>
    </div>
  );
}
export default Accueil;