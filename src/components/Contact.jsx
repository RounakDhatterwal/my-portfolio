import React from "react";

export default function Contact() {
  return (
    <section id="contacts" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-card">
            <h3>Contact</h3>
            <p className="contact-desc">
              I'm open to opportunities and collaborations — feel free to reach out.
            </p>

            <div className="contact-detail">
              <div><strong>Email:</strong> <a href="mailto:RounakDhatterwal43215@gmail.com">RounakDhatterwal43215@gmail.com</a></div>
              <div style={{ marginTop: 8 }}><strong>Mobile:</strong> <a href="tel:+919079443447">9079443447</a></div>
            </div>

            <div className="social-area" style={{ marginTop: 12 }}>
              <div className="name">FIND ME</div>
              <div className="social-icone">
                <a id="contact-github" href="https://github.com/RounakDhatterwal" target="_blank" rel="noreferrer">GitHub</a>
                <a id="contact-linkedin" href="https://www.linkedin.com/in/rounak-dhatterwal/" target="_blank" rel="noreferrer" style={{ marginLeft: 12 }}>LinkedIn</a>
              </div>
            </div>
          </div>

          <div className="contact-card map-card">
            <h3>Location</h3>
            <p className="contact-desc">Based in India</p>
            {/* If you want, replace the iframe src with a real Google Maps embed */}
            <div style={{ marginTop: 12 }}>
              <iframe
                title="map"
                width="100%"
                height="180"
                style={{ border: "0", borderRadius: 8 }}
                loading="lazy"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d0!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDAwJzAwLjAiTiAwwrAwMCcwMC4wIlc!5e0!3m2!1sen!2sin!4v0000000000000"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
