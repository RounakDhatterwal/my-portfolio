import React from "react";

const skillsData = [
  { name: ".NET Core", image: "/images/net.png" },
  { name: "C#", image: "/images/c-sharp.png" },
  { name: "SQL Server", image: "/images/sql-server.png" },
  { name: "PostgreSQL", image: "/images/postgresql.png" },
  { name: "React", image: "/images/react.png" },
  { name: "GitHub", image: "/images/github.png" },
  { name: "Postman", image: "/images/postman.png" },
  { name: "VS Code", image: "/images/visual-studio.png" },
  { name: "Visual Studio", image: "/images/vs.png" },
  { name: "API", image: "/images/restapi.png" },
  { name: "Jira", image: "/images/jira.png" },
  //{ name: "Azure", image: "/images/azure.png" },
  { name: "Json", image: "/images/json.png" },
  { name: "Docker", image: "/images/docker.png" },
  { name: "ASP", image: "/images/asp.png" },
  { name: "GIT", image: "/images/git.png" },
  { name: "HTML5", image: "/images/html.png" },
  { name: "CSS3", image: "/images/css.png" },
  { name: "Java", image: "/images/java.png" },
  { name: "JavaScript", image: "/images/javascript.png" },
  //{ name: "SpringBoot", image: "/images/springboot.png" },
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
