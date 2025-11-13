import { useMobileNavigation } from '../hooks/useMobileNavigation';

function Header() {
  const { isMenuOpen, toggleMenu, closeMenu } = useMobileNavigation();

  const handleNavClick = () => {
    closeMenu();
  };

  return (
    <header>
      <div className="container">
        <nav className="navbar">
          <a href="#" className="logo">
            <i className="fas fa-code"></i>
            WebCraft Nation
          </a>
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={handleNavClick}>Beranda</a></li>
            <li><a href="#services" onClick={handleNavClick}>Layanan</a></li>
            <li><a href="#about" onClick={handleNavClick}>Tentang</a></li>
            <li><a href="#portfolio" onClick={handleNavClick}>Portfolio</a></li>
            <li><a href="#contact" onClick={handleNavClick}>Kontak</a></li>
          </ul>
          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <i className={isMenuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
          </button>
        </nav>
      </div>
      {/* Mobile Overlay */}
      <div 
        className={`mobile-overlay ${isMenuOpen ? 'active' : ''}`}
        onClick={closeMenu}
      />
    </header>
  )
}

export default Header