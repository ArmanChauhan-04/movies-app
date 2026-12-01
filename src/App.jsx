import "./App.css";
import { useState } from "react";

const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();

    if (!search.trim()) {
      setError("Please enter a movie name!");
      setResult([]);
      return;
    }

    const apikey = "1cca0c72";
    const url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;

    try {
      setLoading(true);
      setError("");
      setResult([]);
      setSearched(true);

      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === "False") {
        throw new Error(data.Error);
      }

      setResult(data.Search || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          Cine<span>Search</span>
        </h2>

        <p className="nav-text">Discover Movies</p>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">YOUR MOVIE DISCOVERY HUB</p>

          <h1>
            Find Your Next
            <br />
            <span>Favorite Movie</span>
          </h1>

          <p className="hero-description">
            Explore movies, discover stories, and find your next cinematic experience.
          </p>

          {/* Search */}
          <form onSubmit={searchMovie} className="search-form">
            <input
              type="search"
              placeholder="Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit">Search</button>
          </form>
        </div>
      </section>

      {/* Movies Section */}
      <section className="movies-section">
        <div className="section-header">
          <h2>{searched ? "Search Results" : "Explore Movies"}</h2>

          {result.length > 0 && (
            <p>{result.length} movies found</p>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="message">
            <div className="loader"></div>
            <p>Searching movies...</p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="message error">
            <p>{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && result.length === 0 && (
          <div className="empty-state">
            <h3>
              {searched
                ? "No movies found"
                : "Discover Something Amazing"}
            </h3>

            <p>
              {searched
                ? "Try searching with another movie name."
                : "Search for your favorite movie to get started."}
            </p>
          </div>
        )}

        {/* Movie Grid */}
        <div className="movie-List">
          {result.map((movie) => (
            <div className="movie" key={movie.imdbID}>
              <div className="poster-container">
                <img
                  src={
                    movie.Poster && movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://placehold.co/300x450/22222b/f5c518?text=No+Poster"
                  }
                  alt={movie.Title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/300x450/22222b/f5c518?text=No+Poster";
                  }}
                />

                <span className="movie-type">
                  {movie.Type}
                </span>
              </div>

              <div className="movie-info">
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>
          Cine<span>Search</span> &mdash; Made for movie lovers
        </p>
      </footer>
    </div>
  );
};

export default App;