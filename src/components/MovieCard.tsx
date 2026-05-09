import type { Movie } from "../Type";
import { useNavigate } from "react-router-dom";

type Props = {
  movie: Movie;
  isFavourite: boolean;
  onFavourite: () => void;
};

function MovieCard({ movie, isFavourite, onFavourite }: Props) {
  const navigate = useNavigate();

  function handelClick() {
    navigate(`/movie/${movie.imdbID}`);
  }

  return (
    <div className="movie-card">
      <img
        onClick={handelClick}
        style={{ cursor: `pointer` }}
        src={movie.Poster !== "N/A" ? movie.Poster : "no img"}
        alt={movie.Titel}
        width={150}
      />
      <div className="movie-card-info">
        <h3>{movie.Titel}</h3>
        <p>{movie.Year}</p>
      </div>
      <button
        className={isFavourite ? "fav-btn saved" : "fav-btn"}
        onClick={(e) => {
          e.stopPropagation(); // stops click going to parent
          onFavourite();
        }}
      >
        {isFavourite ? "⭐ Saved" : "☆ Save"}
      </button>
    </div>
  );
}

export default MovieCard;
