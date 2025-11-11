import React from "react";

export default function Education() {
  const educationData = [
    {
      degree: "M.Tech in Software Engineering (Pursuing)",
      institute: "Birla Institute of Technology & Science (BITS), Pilani",
      detail: "Specialized in Software Architecture, DevOps, and Product Strategy.",
    },
    {
      degree: "Bachelor of Technology",
      institute: "SKIT, Jaipur",
      detail: "Studied software development, databases, and web technologies. Worked with Java, C while improving teamwork and communication skills.",
    },
  ];

  return (
    <section id="education" className="education-section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">My Academic Background</p>

        <div className="education-grid">
          {educationData.map((edu, i) => (
            <div className="education-card" key={i}>
              <h3>{edu.degree}</h3>
              <p className="institute">{edu.institute}</p>
              <p className="year">{edu.year}</p>
              <p className="detail">{edu.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
