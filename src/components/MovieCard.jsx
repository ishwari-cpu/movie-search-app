import React from "react";

function MovieCard({ movie, addToFavorites }) {
  return (
    <div className="movie-card">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}
        alt={movie.Title}
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <button onClick={() => addToFavorites(movie)}>Add to Favorites</button>
    </div>
  );
}

export default MovieCard;