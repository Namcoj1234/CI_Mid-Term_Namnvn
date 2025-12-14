import React from 'react';

const MovieList = ({ data, onMovieSelect }) => {
  return (
    <div className="movie-list">
      {data.map((movie) => (
        <div 
          key={movie.id} 
          className="movie-card" 
          onClick={() => onMovieSelect(movie)}
        >
          <div className="card-img-wrapper">
            <img src={movie.image} alt={movie.movieName} />
            <div className="episode-tag">
              <span>Episode {movie.episode}</span>
            </div>
          </div>
          <p className="movie-title">{movie.movieName}</p>
        </div>
      ))}
    </div>
  );
};

export default MovieList;