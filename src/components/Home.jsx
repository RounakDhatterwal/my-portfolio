import React from "react";

export default function Home() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-inner container">
        <div className="hero-left">
          <span className="subtitle">Welcome to my world</span>
          <h1 className="hero-title">
            Hi, I’m <span className="name">Rounak</span>
          </h1>

          <div className="role-rotate">
            <span className="static">I am a</span>
            <div className="rotator">
              <div>Full Stack Developer</div>
              <div>Back-End Developer</div>
              <div>Java & Spring Dev</div>
            </div>
          </div>

          <p className="hero-desc">
            Passionate Full-Stack Developer with experience in building scalable web apps using HTML, CSS, JavaScript, Java, Spring Boot and relational databases.
          </p>

          <div className="hero-actions">
            <a className="cta" href="#portfolio">View Projects</a>
            <a className="cta ghost" href="/Rounak-Dhatterwal-Resume.pdf" target="_blank" rel="noreferrer">Download Resume</a>
          </div>

          <div className="hero-social">
            <span>find me</span>
            <a href="https://github.com/RounakDhatterwal" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/rounak-dhatterwal/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="hero-right">
          <div className="avatar-wrap">
            <img src="/images/Rounak.jpeg" alt="Rounak" className="avatar" />
          </div>
        </div>
      </div>
    </section>
  );
}
