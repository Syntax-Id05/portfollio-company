function Services() {
  return (
    <section id="services" className="services" data-animation="fade-in-up">
      <div className="container">
        <h2>Layanan Kami</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              <i className="fas fa-laptop-code"></i>
            </div>
            <h3>Pembuatan Website</h3>
            <p>Kami membuat website responsif dan modern yang sesuai dengan kebutuhan bisnis Anda, mulai dari company profile hingga e-commerce.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <i className="fas fa-mobile-alt"></i>
            </div>
            <h3>Aplikasi Mobile</h3>
            <p>Kembangkan aplikasi mobile untuk platform iOS dan Android dengan desain yang menarik dan fungsionalitas yang optimal.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <i className="fas fa-robot"></i>
            </div>
            <h3>Otomatisasi Bisnis</h3>
            <p>Tingkatkan efisiensi bisnis Anda dengan solusi otomatisasi yang mengurangi pekerjaan manual dan meminimalkan kesalahan.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services