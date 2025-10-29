import React from "react";

export default function Certificates() {
  // Replace the example certificates with your real ones or add download/view links.
  const certificates = [
    {
      title: "Full Stack Web Development",
      issuer: "Masai",
      year: "2023",
      img: "#",
    }
    /*,
    {
      title: "Spring Boot Fundamentals (example)",
      issuer: "Coursera",
      year: "2024",
      link: "#",
    },
    {
      title: "Full Stack Web Development (example)",
      issuer: "freeCodeCamp",
      year: "2022",
      link: "#",
    },*/
  ];

  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <h2 className="section-title">Certificates</h2>
        <p className="section-subtitle">Certifications & Courses</p>

        <div className="cert-grid">
          {certificates.map((c, i) => (
            <div className="cert-card" key={i}>
              <div className="cert-meta">
                <h4>{c.title}</h4>
                <div className="cert-issuer">{c.issuer} • {c.year}</div>
              </div>
              <div className="cert-actions">
                <a href={c.link} target="_blank" rel="noreferrer" className="cta small">
                  View
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
