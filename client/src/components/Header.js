import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🎙️</span>
          <h1>Smart Meeting Notes</h1>
        </div>
        <p className="tagline">Toplantı kayıtlarınızı akıllı notlara dönüştürün</p>
      </div>
    </header>
  );
}

export default Header;
