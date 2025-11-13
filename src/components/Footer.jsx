function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h3>TechSolutions</h3>
            <p>Perusahaan teknologi yang berfokus pada pengembangan website, aplikasi mobile, dan solusi otomatisasi untuk bisnis.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Layanan</h3>
            <ul className="footer-links">
              <li><a href="#">Pembuatan Website</a></li>
              <li><a href="#">Aplikasi Mobile</a></li>
              <li><a href="#">Otomatisasi Bisnis</a></li>
              <li><a href="#">Konsultasi IT</a></li>
              <li><a href="#">Maintenance</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Perusahaan</h3>
            <ul className="footer-links">
              <li><a href="#">Tentang Kami</a></li>
              <li><a href="#">Tim</a></li>
              <li><a href="#">Karir</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Kontak</a></li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2023 TechSolutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer