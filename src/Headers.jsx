import React from 'react';

const Header = () => {
  return (
    <nav className="header">
      <div className="logo">Anonime</div>
      <ul className="nav-links">
        <li>Home</li>
        <li>List Anime</li>
      </ul>
      <input 
        type="text" 
        placeholder="Search anime or movie" 
        className="search-box" 
      />
    </nav>
  );
};

export default Header;