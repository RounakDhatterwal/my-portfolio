import React from "react";

export default function Skills() {
  const skills = [
    {
      category: "Frontend",
      items: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: ["Java", "Spring Boot", "Node.js", "Express.js"],
    },
    {
      category: "Database",
      items: ["MySQL", "MongoDB", "Firebase"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Canva"],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">Technologies & Tools I use</p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <h3>{skill.category}</h3>
              <ul>
                {skill.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
