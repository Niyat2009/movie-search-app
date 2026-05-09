import { useNavigate } from "react-router-dom";
import type { Movie } from "../Type";

type Props = {
  favourites: Movie[];
  onRemove: (id: string) => void;
  isFavourite: (id: string) => boolean;
};

function Favourites({ favourites, onRemove }: Props) {
  const navigate = useNavigate();

  if (favourites.length === 0) {
    return (
      <div>
        <h1>Favourites</h1>
        <p>No Favourites yet. Search and Save Some Movie!</p>
      </div>
    );
  }
  return (
    <div className="page-wrapper">
      <div className="favs-header">
        <h1>Favourites</h1>
        <span className="favs-count">{favourites.length} saved</span>
      </div>
      <div className="movies-grid">
        {favourites.map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/150"
              }
              alt={movie.Titel}
              width={150}
              onClick={() => navigate(`/movie/${movie.imdbID}`)}
              style={{ cursor: "pointer" }}
            />
            <div className="movie-card-info">
              <h3>{movie.Titel}</h3>
              <p className="year">{movie.Year}</p>
            </div>
            <button
              className="remove-btn"
              onClick={() => onRemove(movie.imdbID)}
            >
              ❌ Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favourites;
