function Contact() {
  return (
    <section id="contact" className="contact" data-animation="fade-in-up">
      <div className="container">
        <h2>Hubungi Kami</h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <h3>Lokasi</h3>
                <p>Jl. Teknologi No. 123, Jakarta Selatan, Indonesia</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div>
                <h3>Telepon</h3>
                <p>+62 21 1234 5678</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <h3>Email</h3>
                <p>info@techsolutions.id</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-clock"></i>
              </div>
              <div>
                <h3>Jam Operasional</h3>
                <p>Senin - Jumat: 09:00 - 17:00 WIB</p>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <form>
              <div className="form-group">
                <label htmlFor="name">Nama Lengkap</label>
                <input type="text" id="name" className="form-control" placeholder="Masukkan nama lengkap" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" className="form-control" placeholder="Masukkan email" />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subjek</label>
                <input type="text" id="subject" className="form-control" placeholder="Masukkan subjek" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Pesan</label>
                <textarea id="message" className="form-control" placeholder="Tulis pesan Anda"></textarea>
              </div>
              <button type="submit" className="btn">Kirim Pesan</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact