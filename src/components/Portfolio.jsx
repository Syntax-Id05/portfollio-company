function Portfolio() {
  return (
    <section id="portfolio" className="portfolio" data-animation="fade-in-up">
      <div className="container">
        <h2>Portfolio</h2>
        <div className="portfolio-grid">
          <div className="portfolio-item">
            <div className="portfolio-img">
              <i className="fas fa-shopping-cart"></i>
            </div>
            <div className="portfolio-info">
              <h3>E-Commerce Platform</h3>
              <p>Platform e-commerce dengan sistem pembayaran terintegrasi dan dashboard analitik untuk UMKM.</p>
            </div>
          </div>
          <div className="portfolio-item">
            <div className="portfolio-img">
              <i className="fas fa-mobile-alt"></i>
            </div>
            <div className="portfolio-info">
              <h3>Food Delivery App</h3>
              <p>Aplikasi mobile untuk layanan pesan antar makanan dengan fitur pelacakan real-time.</p>
            </div>
          </div>
          <div className="portfolio-item">
            <div className="portfolio-img">
              <i className="fas fa-chart-line"></i>
            </div>
            <div className="portfolio-info">
              <h3>Business Automation</h3>
              <p>Sistem otomatisasi untuk manajemen inventaris dan proses pembelian perusahaan retail.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Portfolio