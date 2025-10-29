import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload } from "react-icons/fa";

const Home = () => {
  const [showInfo, setShowInfo] = useState(null);

  const handlePopup = (type) => {
    if (showInfo === type) setShowInfo(null);
    else setShowInfo(type);
  };

  return (
    <section className="hero-section" id="home">
      <div className="hero-inner">
        <div className="hero-left">
          <h1 className="intro-title">
            Hi, I am <span>Rounak<br />Dhatterwal</span>
          </h1>
          <h2 className="sub-title">Welcome to my portfolio</h2>
          <p className="role">
            I am a <span className="highlight">Full Stack Developer</span>
          </p>
          <div className="hero-actions">
            <a href="#projects" className="cta">View Projects</a>
            <a href="#contacts" className="cta ghost">Contact Me</a>
            <br />
            {/* Social Icons */}
            <div className="social-icons">
              <FaGithub onClick={() => window.open("https://github.com/RounakDhatterwal", "_blank")} title="GitHub" />
              <FaLinkedin onClick={() => window.open("https://www.linkedin.com/in/rounak-dhatterwal/", "_blank")} title="LinkedIn" />
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=rounakdhatterwal43215@gmail.com&su=Portfolio%20Contact&body=Hi%20Rounak,"
                target="_blank"
                rel="noreferrer"
              >
                <FaEnvelope title="Email" />
              </a>

              <FaFileDownload onClick={() => window.open("/Rounak_Dhatterwal_Resume.pdf", "_blank")} title="Download Resume" />
            </div>
          </div>

          {/* Pop-up Info */}
          {showInfo === "email" && (
            <div className="popup-box">
              <p>Email: <a href="mailto:rounakdhatterwal43215@gmail.com">rounakdhatterwal43215@gmail.com</a></p>
            </div>
          )}
        </div>

        <div className="hero-right">
          <div className="avatar-wrap">
            <img src="/images/profile.png" alt="Rounak Dhatterwal" className="avatar" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
