import React from "react";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-inner container">
        <h2 className="section-title">About Me</h2>

        <p className="about-summary">
          I’m <span className="highlight">Rounak Dhatterwal</span>, a 
          <span className="highlight"> Full Stack Developer</span> passionate about creating 
          scalable, efficient, and user-friendly web applications. I specialize in 
          <span className="highlight"> React</span>, <span className="highlight">.NET Core</span>, 
          and <span className="highlight">SQL Server</span>, with strong experience in both 
          frontend and backend development, API integration, and database design.
        </p>

        <p className="about-summary">
          I’ve successfully implemented <span className="highlight">cost-effective solutions</span> 
          that reduced project expenses by <span className="highlight">20%</span> and optimized 
          workflows to improve overall efficiency by <span className="highlight">25%</span>. 
          Leading a team, I delivered a complex engineering project on time and within budget — 
          showcasing my ability to blend <span className="highlight">technical expertise</span> 
          with <span className="highlight">team collaboration</span> and 
          <span className="highlight">project management</span>.
        </p>

        <p className="about-summary">
          I’m continuously exploring new technologies and tools such as 
          <span className="highlight"> Visual Studio</span>, <span className="highlight">Postman</span>, 
          and <span className="highlight">GitHub</span> to deliver modern, maintainable, and 
          high-performance applications. My goal is to keep learning, improving, and 
          contributing to impactful projects that make a difference.
        </p>
      </div>
    </section>
  );
};

export default About;
