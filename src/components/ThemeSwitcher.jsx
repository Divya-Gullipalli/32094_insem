import React, { useState, useEffect } from 'react';

// Key for Local Storage
const THEME_KEY = 'studentThemePreference';

function ThemeSwitcher() {
  // 1. Initialize state: Check Local Storage first, default to 'light'
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem(THEME_KEY);
    return storedTheme || 'light';
  });

  // 2. Effect for persistence and applying theme: Runs on every 'theme' change
  useEffect(() => {
    // Save the current theme to Local Storage
    localStorage.setItem(THEME_KEY, theme);
    
    // Apply a class to the body element for global styling
    document.body.className = theme;
  }, [theme]); // Dependency Array: Reruns only when 'theme' changes

  // 3. Toggle Handler
  const toggleTheme = () => {
    setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div style={{ padding: '20px', backgroundColor: theme === 'dark' ? '#333' : '#f0f0f0', color: theme === 'dark' ? 'white' : 'black', minHeight: '100vh' }}>
      <h1>Student Theme Settings 🎨</h1>
      <p>Current Theme: <strong>{theme.toUpperCase()}</strong></p>
      
      <button 
        onClick={toggleTheme}
        style={{ 
          padding: '10px 20px', 
          fontSize: '16px', 
          cursor: 'pointer',
          backgroundColor: theme === 'dark' ? '#555' : '#ccc',
          color: theme === 'dark' ? 'white' : 'black',
          border: 'none',
          borderRadius: '5px'
        }}
      >
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>

      <p style={{ marginTop: '20px' }}>
        Try switching the theme and then refreshing your browser page to see the persistent storage in action.
      </p>
    </div>
  );
}

export default ThemeSwitcher;