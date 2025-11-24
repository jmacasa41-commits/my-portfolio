// src/components/Header.js

import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleScroll = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    
    if (element) {
      // ITO ang nagpapagana ng LEFT-SIDE/HORIZONTAL SCROLL:
      element.scrollIntoView({
        behavior: 'smooth',
        inline: 'start' 
      });
    }
  };

  return (
    <header className="header">
      <h1 className="logo">My Portfolio</h1>

      <button className="menu-toggle" onClick={toggleMenu}>
        {isOpen ? '✕' : '☰'} 
      </button>

      <nav className={`nav ${isOpen ? 'nav-open' : ''}`}>
        {/* Dapat gumamit ng onClick */}
        <a onClick={() => handleScroll('home')}>Home</a>
        <a onClick={() => handleScroll('about')}>About</a>
        <a onClick={() => handleScroll('projects')}>Projects</a>
        <a onClick={() => handleScroll('contact')}>Contact</a>
      </nav>
    </header>
  );
};

export default Header;