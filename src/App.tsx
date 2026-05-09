import { useState } from "react";
import "./App.css";
import type { Movie } from "./Type";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetail from "./components/MovieDetail";
import { Routes, Route, Link } from "react-router-dom";
import useFavorites from "./hooks/useFavorites";
import Favourites from "./components/Favourites";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { favourites, addFavourite, removeFavourite, isFavourite } =
    useFavorites();
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  async function searchMovies(query: string) {
    if (!query) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`,
      );
      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError("No movie found");
      }
    } catch {
      setError("something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <nav>
        <Link to="/">Search</Link>
        <Link to="/favourites">Favourites ({favourites.length})</Link>
      </nav>

      <Routes>
        {/* Page 1 — Search page */}
        <Route
          path="/"
          element={
            <div className="page-wrapper">
              <h1>🎬 Movie Search</h1>
              
                <SearchBar
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  onSearch={searchMovies}
                />
                {loading && <p>Loading...</p>}
                {error && <p>{error}</p>}
                <div className="movies-grid">
                  {movies.map((movie) => (
                    <MovieCard
                      key={movie.imdbID}
                      movie={movie}
                      isFavourite={isFavourite(movie.imdbID)}
                      onFavourite={() =>
                        isFavourite(movie.imdbID)
                          ? removeFavourite(movie.imdbID)
                          : addFavourite(movie)
                      }
                    />
                  ))}
                </div>
              </div>
          
          }
        />

        <Route path="/movie/:id" element={<MovieDetail />} />

        <Route
          path="/favourites"
          element={
            <Favourites
              favourites={favourites}
              onRemove={removeFavourite}
              isFavourite={isFavourite}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
