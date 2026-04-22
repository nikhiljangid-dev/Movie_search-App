import { useEffect, useState } from "react";

const MovieSearchUI = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  const IMGPATH = "https://image.tmdb.org/t/p/w1280";

  async function getMovies(query = "") {
    let APIURL = "";

    if (query) {
      APIURL = `https://api.themoviedb.org/3/search/movie?api_key=ae7e774f0ec05af811cd8bf2a6b92a7c&query=${query}`;
    } else {
      APIURL =
        "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=ae7e774f0ec05af811cd8bf2a6b92a7c&page=1";
    }

    const response = await fetch(APIURL);
    const data = await response.json();
    setMovies(data.results || []);
  }

  useEffect(() => {
    getMovies();
  }, []);

  function handleSearch() {
    getMovies(search);
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="navbar">
        <h1 className="logo">CineScope</h1>
        <div className="search-box">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search for movies..."
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </header>

      {/* Movies */}
      <main className="content">
        <div className="results-grid">
          {movies.map((movie) => (
            <div key={movie.id} className="movie-card">
              
              {/* Poster */}
              <div className="poster-placeholder">
                <img
                  src={
                    movie.poster_path
                      ? IMGPATH + movie.poster_path
                      : "https://via.placeholder.com/300x450?text=No+Image"
                  }
                  alt={movie.title}
                />
              </div>

              {/* Hover Info */}
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.overview?.slice(0, 120)}...</p>
                <span>📅 {movie.release_date}</span>
              </div>

            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default MovieSearchUI;