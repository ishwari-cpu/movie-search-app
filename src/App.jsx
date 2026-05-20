import React, { useState } from "react";
import axios from "axios";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import Favorites from "./components/Favorites";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const API_KEY = "231a2f51";

  const handleSearch = async () => {
    if (!searchTerm) return;

    try {
      const response = await axios.get(
       `https://www.omdbapi.com/?s=${searchTerm}&apikey=${API_KEY}`
      );

      if (response.data.Response === "True") {
        setMovies(response.data.Search);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addToFavorites = (movie) => {
    const exists = favorites.some((fav) => fav.imdbID === movie.imdbID);

    if (!exists) {
      const updatedFavorites = [...favorites, movie];
      setFavorites(updatedFavorites);
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    }
  };

  const removeFromFavorites = (id) => {
    const updatedFavorites = favorites.filter((movie) => movie.imdbID !== id);
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <div className="app">
              <h1>Movie Search App</h1>

              <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                handleSearch={handleSearch}
              />

              <div className="movies-grid">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                    addToFavorites={addToFavorites}
                  />
                ))}
              </div>
            </div>
          }
        />

        <Route
          path="/favorites"
          element={
            <div className="app">
              <Favorites
                favorites={favorites}
                removeFromFavorites={removeFromFavorites}
              />
            </div>
          }
          />
          </Routes>
          </Router>
  );
}
export default App;