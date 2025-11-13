import { useEffect } from 'react';

function ThemeControls() {
  useEffect(() => {
    // Add event listeners after component mounts
    const themeButtons = document.querySelectorAll('.theme-btn');
    
    themeButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const theme = button.getAttribute('data-theme');
        
        // Update theme
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update active state
        themeButtons.forEach(btn => {
          btn.classList.remove('active');
        });
        button.classList.add('active');
      });
    });

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'default';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Set active button
    const activeButton = document.querySelector(`.theme-btn[data-theme="${savedTheme}"]`);
    if (activeButton) {
      themeButtons.forEach(btn => btn.classList.remove('active'));
      activeButton.classList.add('active');
    }
  }, []);

  return (
    <div className="theme-controls">
      <button 
        className="theme-btn theme-default active" 
        data-theme="default"
        title="Tema Default"
      >
        <span>D</span>
      </button>
      <button 
        className="theme-btn theme-neon" 
        data-theme="neon"
        title="Tema Neon"
      >
        <span>N</span>
      </button>
      <button 
        className="theme-btn theme-cyberpunk" 
        data-theme="cyberpunk"
        title="Tema Cyberpunk"
      >
        <span>C</span>
      </button>
      <button 
        className="theme-btn theme-luxury" 
        data-theme="luxury"
        title="Tema Luxury"
      >
        <span>L</span>
      </button>
      <button 
        className="theme-btn theme-ocean" 
        data-theme="ocean"
        title="Tema Ocean"
      >
        <span>O</span>
      </button>
    </div>
  );
}

export default ThemeControls;