import "./App.css";
import { useState } from "react";

const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();

    if (!search.trim()) {
      setError("Please enter a movie name");
      setResult(null);
      return;
    }

    let apikey = "1cca0c72";
    let url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === "False") {
        throw new Error(data.Error);
      }

      setResult(data);
      console.log(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="container">
        <h1>Movie Search App</h1>

        <form onSubmit={searchMovie}>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Enter movie name"
          />
          <button type="submit">Search</button>
        </form>

        {loading && <h2>Loading...</h2>}

        {error && <p>{error}</p>}

        <div className="movie-List">
          {result && result.Search && (
            <div>
              {result.Search.map((val) => {
                return (
                  <div className="movie" key={val.imdbID}>
                    <img src={val.Poster} alt={val.Title} />
                    <h2>{val.Title}</h2>
                    <p>{val.Year}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default App;