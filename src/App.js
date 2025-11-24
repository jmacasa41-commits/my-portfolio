// src/App.js - Updated Layout

import React from 'react';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css'; 

function App() {
  return (
    <div className="App">
      <Header />
      
      {/* Ito ang main container na magho-hold ng lahat ng sections nang pahalang */}
      <div className="horizontal-scroll-container">
        
        {/* Ang bawat component ay dapat nasa loob ng isang page/slide wrapper */}
        <div id="home" className="page-section"><Home /></div>
        <div id="about" className="page-section"><About /></div>
        <div id="projects" className="page-section"><Projects /></div>
        <div id="contact" className="page-section"><Contact /></div>
        
      </div>
    </div>
  );
}

export default App;