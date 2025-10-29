import React, { useState, useEffect } from "react";

export default function Footer() {
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.body.scrollHeight;
      setIsAtBottom(scrollTop + windowHeight >= fullHeight - 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <footer className={`site-footer ${isAtBottom ? "visible" : ""}`}>
        <div className="container footer-inner">
          <div>© {new Date().getFullYear()} Rounak Dhatterwal</div>
          <div className="footer-links">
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
              style={{ marginLeft: 12 }}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
}
