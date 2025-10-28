import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>© {new Date().getFullYear()} Rounak Dhatterwal</div>
        <div className="footer-links">
          <a href="https://github.com/RounakDhatterwal" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/rounak-dhatterwal/" target="_blank" rel="noreferrer" style={{ marginLeft: 12 }}>LinkedIn</a>
        </div>
      </div>

      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </footer>
  );
}
