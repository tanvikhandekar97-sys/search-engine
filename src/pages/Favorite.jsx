import React from "react";
import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../context/MovieContext";

const Favorite = () => {
  const { favorites } = useMovieContext();

  // Empty state
  if (favorites.length === 0) {
    return (
      <div className="fav-empty">
        How can't one have favorite movies?????????
      </div>
    );
  }

  return (
    <div className="favorites">
      <h2>Your Favorites</h2>

      <div className="movie-list">
        {favorites.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
};

export default Favorite;
