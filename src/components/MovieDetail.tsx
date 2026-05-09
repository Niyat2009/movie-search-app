import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { MovieDetail as MovieDetailType } from "../Type";

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<MovieDetailType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  useEffect(() => {
    async function fetchMovieDetail() {
      setLoading(true);

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`,
        );
        const data = await response.json();

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError("Movie.found");
        }
      } catch {
        setError("Somethinf went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchMovieDetail();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!movie) return null;

  return (
    <div className="page-wrapper">
      <div className="detail-wrapper">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

        <div className="detail-grid">
          <img
            className="detail-poster"
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300"
            }
            alt={movie.Titel}
            width={300}
          />

          <div className="detail-info">
            <h1>{movie.Titel}</h1>
            <p className="detail-rating">⭐ {movie.imbdRating} / 10</p>
            <div className="detail-row">
              <span className="detail-label">Genre</span>
              <span className="detail-value">{movie.Gener}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Runtime</span>
              <span className="detail-value">{movie.Runtime}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Director</span>
              <span className="detail-value">{movie.Director}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Actors</span>
              <span className="detail-value">{movie.Actors}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Plot</span>
              <span className="detail-plot">{movie.Plot}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
