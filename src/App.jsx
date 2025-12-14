import { useState } from 'react';
import './App.css';
import { movieData } from './data';
import Header from './Headers';
import Banner from './Banner';
import MovieList from './MovieList';

function App() {
  const [selectedMovie, setSelectedMovie] = useState(movieData.data[0]);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredMovies = movieData.data.filter(movie => movie.id !== selectedMovie.id);

  return (
    <div className="app-container">
      <Header />

      <div className="page-header">
        <h1 className="page-title">Explore</h1>
        <p className="page-subtitle">What are you gonna watch today ?</p>
      </div>

      <Banner movie={selectedMovie} />
      
      <div className="movie-section">
        <h2>New Release</h2>
        <MovieList 
          data={filteredMovies} 
          onMovieSelect={handleMovieClick} 
        />
      </div>
    </div>
  );
}

export default App;