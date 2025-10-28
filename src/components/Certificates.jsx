import React from "react";

export default function Certificates() {
  // Replace the example certificates with your real ones or add download/view links.
  const certificates = [
    {
      title: "Oracle Certified Java Programmer (example)",
      issuer: "Oracle",
      year: "2023",
      link: "#",
    },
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
    },
  ];

  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <h2 className="section-title">Certificates</h2>
        <p className="section-subtitle">Selected certifications & courses</p>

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

        <p style={{ color: "var(--muted)", marginTop: 14 }}>
          To add real certificates: replace the items in the `certificates` array with your certificate title, issuer, year and the link to the certificate (Drive/credential URL).
        </p>
      </div>
    </section>
  );
}
