import React from "react";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="logo">
          <a href="#home">Rounak <span className="dot">.</span></a>
        </div>
        <nav className="main-nav">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#portfolio">Projects</a></li>
            <li><a href="#certificates">Certificates</a></li>
            <li><a href="#contacts">Contact</a></li>
            <li>
              <a
                className="resume-btn"
                href="/Rounak_Dhatterwal_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>

        <button
          className="mobile-toggle"
          aria-label="open menu"
          onClick={() => {
            document.body.classList.toggle("mobile-menu-open");
          }}
        >
          ☰
        </button>
      </div>

      {/* Mobile overlay nav (simple) */}
      <nav className="mobile-nav">
        <ul onClick={() => document.body.classList.remove("mobile-menu-open")}>
          <li><a href="#home">Home</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#portfolio">Projects</a></li>
          <li><a href="#certificates">Certificates</a></li>
          <li><a href="#contacts">Contact</a></li>
          <li><a href="/Rounak-Dhatterwal-Resume.pdf" target="_blank" rel="noreferrer">Resume</a></li>
          <li className="mobile-social">
            <a href="https://github.com/RounakDhatterwal" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/rounak-dhatterwal/" target="_blank" rel="noreferrer">LinkedIn</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
