function About() {
  return (
    <section id="about" className="about" data-animation="fade-in-up">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>Tentang Kami</h2>
            <p>TechSolutions didirikan pada tahun 2025 dengan misi untuk membantu bisnis mengadopsi teknologi digital dalam operasional mereka. Dengan tim yang berpengalaman di bidang pengembangan perangkat lunak.</p>
            <p>Kami percaya bahwa teknologi yang tepat dapat mengubah cara bisnis beroperasi, meningkatkan produktivitas, dan membuka peluang baru untuk pertumbuhan.</p>
            <div className="about-stats">
              <div className="stat">
                <div className="stat-number">200+</div>
                <div className="stat-text">Proyek Selesai</div>
              </div>
              <div className="stat">
                <div className="stat-number">8+</div>
                <div className="stat-text">Tahun Pengalaman</div>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-text">Klien Aktif</div>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div style={{
              width: '100%', 
              height: '400px', 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              color: 'white'
            }}>
              <i className="fas fa-users" style={{fontSize: '6rem', opacity: 0.8}}></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About