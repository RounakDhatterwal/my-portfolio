import React, { useEffect } from "react";

export default function Navbar() {
useEffect(() => {
const handleScroll = () => {
const header = document.querySelector(".site-header");
if (window.scrollY > 50) header.classList.add("scrolled");
else header.classList.remove("scrolled");
};
window.addEventListener("scroll", handleScroll);
return () => window.removeEventListener("scroll", handleScroll);
}, []);

const toggleMenu = () => {
document.body.classList.toggle("mobile-menu-open");
};

const closeMenu = () => {
document.body.classList.remove("mobile-menu-open");
};

return (
<> <header className="site-header"> <div className="header-inner"> <div className="logo"> <a href="#home">
Rounak <span className="dot">.</span> </a> </div>
      {/* Desktop Nav */}
      <nav className="main-nav">
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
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

      {/* Mobile Menu Button */}
      <button className="mobile-toggle" onClick={toggleMenu} aria-label="toggle menu">
        ☰
      </button>
    </div>

    {/* Mobile Nav */}
    <nav className="mobile-nav">
      <ul onClick={closeMenu}>
        <li><a href="#home">Home</a></li>
        <li><a href="#home">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#portfolio">Projects</a></li>
        <li><a href="#certificates">Certificates</a></li>
        <li><a href="#contacts">Contact</a></li>
        <li>
          <a href="/Rounak_Dhatterwal_Resume.pdf" target="_blank" rel="noreferrer">
            Resume
          </a>
        </li>
      </ul>
    </nav>
  </header>

  {/* ✅ Overlay for outside clicks */}
  <div className="menu-overlay" onClick={closeMenu}></div>
</>
);
}
