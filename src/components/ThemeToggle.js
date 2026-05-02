import React from 'react';
import './ThemeToggle.css';

function ThemeToggle({ darkMode, onToggle }) {
  return (
    <div className="toggle-wrapper" onClick={onToggle}>
      <span className={`toggle-label ${!darkMode ? 'active' : ''}`}>
        ☀️
      </span>
      <div className={`toggle-track ${darkMode ? 'active' : ''}`}>
        <div className={`toggle-thumb ${darkMode ? 'active' : ''}`} />
      </div>
      <span className={`toggle-label ${darkMode ? 'active' : ''}`}>
        🌙
      </span>
    </div>
  );
}

export default ThemeToggle;