import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "Clone of J.Crew (Clientage)",
      img: "/images/clientage.PNG",
      desc:
        "Clone of J.Crew — a multi-brand e-commerce site. Features product pages, cart, pagination and checkout flows.",
      tech: ["JavaScript", "HTML", "CSS"],
      responsibility:
        "Cart page & Shopping Bag (add/delete products), purchase flow, various product pages and pagination.",
      github: "https://github.com/RounakDhatterwal/Online-Shopping-Clientage",
      live: "https://monumental-llama-1f3d4d.netlify.app/index.html",
    },
    {
      title: "Clone of IndustryBuying (HardwareCity)",
      img: "/images/HardwareCity.PNG",
      desc:
        "E-commerce site for heavy tools & accessories — clone of IndustryBuying.",
      tech: ["HTML", "CSS", "JavaScript"],
      responsibility:
        "Developed Admin Panel with CRUD functionality; admin can view placed orders and customers.",
      github: "https://github.com/coolroushan/grubby-mitten-8672",
      live: "https://resplendent-cascaron-0780c6.netlify.app/",
    },
    {
      title: "Automated Student Registration System",
      img: "/images/automatedStudent.PNG",
      desc:
        "Console-based student registration application for course enrollment.",
      tech: ["Java", "JDBC", "MySQL"],
      responsibility:
        "Individual application developed in ~5 days — allows student registration across courses.",
      github:
        "https://github.com/RounakDhatterwal/Automated-Student-Registration-System",
      live:
        "https://drive.google.com/drive/u/1/folders/1gwhX66pGzXSJ510V1SxzB8Ihh1EKjpcC?usp=share_link",
    },
    {
      title: "Spring Boot Travel Booking App",
      img: "/images/onlineTrip.PNG",
      desc:
        "Spring Boot application for booking travel packages (hotels, routes, buses).",
      tech: ["Java", "JDBC", "MySQL", "Spring Boot"],
      responsibility:
        "Handled bus, route and feedback functionalities. Booking & package management features.",
      github: "https://github.com/RounakDhatterwal/Online_travel_management",
      live:
        "https://drive.google.com/drive/folders/1r6Oy1gHxfovbllCAcnP8p2eJr2Kb8-Xi?usp=sharing",
    },
  ];

  return (
    <section id="portfolio" className="projects-section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Some of my highlighted works</p>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <div className="project-card" key={i}>
              <img src={p.img} alt={p.title} className="project-img" />
              <div className="project-info">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <ul style={{ margin: "8px 0 0 18px", color: "var(--muted)" }}>
                  <li className="project-tech-stack">
                    <strong>technologies used - </strong>
                    <span>{p.tech.join(", ")}</span>
                  </li>
                  <li style={{ marginTop: 6 }}>
                    <strong>Area of Responsibility - </strong>
                    <span>{p.responsibility}</span>
                  </li>
                </ul>
                <div className="project-links" style={{ marginTop: 12 }}>
                  <a href={p.github} target="_blank" rel="noreferrer">
                    Code <i className="fa-brands fa-github" style={{ marginLeft: 6 }}></i>
                  </a>
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    style={{ marginLeft: 16 }}
                  >
                    Live <i className="fa-solid fa-arrow-up-right-from-square" style={{ marginLeft: 6 }}></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
