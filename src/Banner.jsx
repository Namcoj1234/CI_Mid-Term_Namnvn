import React from 'react';
import imgOverlay from './assets/images/overlay.png';

const Banner = ({ movie }) => {
  if (!movie) return null;

  return (
    <div className="banner-container">
      <img 
        src={movie.image} 
        alt="Background" 
        className="banner-img-bg" 
      />
      
      <img 
        src={imgOverlay} 
        alt="Overlay" 
        className="banner-overlay-img" 
      />

      <div className="banner-content">
        <h1>{movie.movieName}</h1>
        <div className="meta-info">
          <p>Episode: {movie.episode}</p>
        </div>
        <p className="description">{movie.description}</p>
      </div>
    </div>
  );
};

export default Banner;