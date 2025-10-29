import React from "react";

const skillsData = [
  { name: "HTML5", image: "/images/html5.svg" },
  { name: "CSS3", image: "/images/css.svg" },
  { name: "JavaScript", image: "/images/javascript.svg" },
  { name: "React", image: "/images/react.svg" },
  { name: ".NET Core", image: "/images/dotnet.svg" },
  { name: "React", image: "/images/react.svg" },
  { name: "C#", image: "/images/c-sharp.png" },
  { name: "SQL Server", image: "/images/sql-server.png" },
  { name: "PostgreSQL", image: "/images/postgresql.png" },
  { name: "GitHub", image: "/images/github.svg" },
  { name: "Postman", image: "/images/postman.svg" },
  { name: "VS Code", image: "/images/visual-studio.png" },
  { name: "Visual Studio", image: "/images/vs.png" },
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <h2 className="skills-title">My <span>Skills</span></h2>
      <p className="skills-intro">
        These are the technologies and tools I work with to build robust, scalable, 
        and efficient web applications.
      </p>

      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div key={index} className="skill-card">
            <img src={skill.image} alt={skill.name} className="skill-icon" />
            <p className="skill-name">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
