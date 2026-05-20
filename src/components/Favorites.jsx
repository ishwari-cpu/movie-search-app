import React from "react";

function Favorites({ favorites, removeFromFavorites }) {
  return (
    <div>
      <h2>Favorite Movies</h2>

      <div className="movies-grid">
        {favorites.map((movie) => (
          <div key={movie.imdbID} className="movie-card">
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450"
              }
              alt={movie.Title}
              className="favorite-img"
            />

            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>

            <button onClick={() => removeFromFavorites(movie.imdbID)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;