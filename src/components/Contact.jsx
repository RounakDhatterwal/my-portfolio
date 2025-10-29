import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
const formRef = useRef();

// ✅ Handles sending email through EmailJS
const sendEmail = (e) => {
e.preventDefault();
const email = e.target.email.value.trim();
const phone = e.target.phone.value.trim();

if (!email && !phone) {
  alert("Please provide at least an Email or Mobile number.");
  return;
}

// Replace these values with your actual EmailJS credentials
emailjs
  .sendForm(
    "service_uv65p78",   // 🔹 Your EmailJS Service ID
    "template_jsr2u3j",  // 🔹 Your EmailJS Template ID
    formRef.current,
    "BPuUV5sls3oR7AkLg"   // 🔹 Your EmailJS Public Key
  )
  .then(
    () => {
      alert("✅ Message sent successfully!");
      e.target.reset();
    },
    () => {
      alert("❌ Failed to send message. Please try again later.");
    }
  );
};

return ( <section id="contacts" className="contact-section"> <div className="container"> <h2 className="section-title">Contact Me</h2> <p className="section-subtitle">
I’m open to collaborations and new opportunities — feel free to get in touch! </p>
    <div className="contact-grid">
      {/* Contact Info */}
      <div className="contact-card info-card">
        <h3>Get in Touch</h3>
        <p>
          Whether you have a question, project idea, or just want to say hello,
          my inbox is always open. I’ll get back to you as soon as possible!
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:RounakDhatterwal43215@gmail.com">
            RounakDhatterwal43215@gmail.com
          </a>
        </p>
        <p>
          <strong>Phone:</strong>{" "}
          <a href="tel:+919079443447">+91 9079443447</a>
        </p>
        <p>
          <strong>Location:</strong> Jaipur, India
        </p>

        <div className="social-links">
          <a
            href="https://github.com/RounakDhatterwal"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/rounak-dhatterwal/"
            target="_blank"
            rel="noreferrer"
            style={{ marginLeft: "14px" }}
          >
            LinkedIn
          </a>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-card form-card">
        <h3>Send a Message</h3>
        <form ref={formRef} onSubmit={sendEmail}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" />
          <input type="tel" name="phone" placeholder="Your Mobile" />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          />
          <button type="submit" className="cta small">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </div>
</section>
);
}
