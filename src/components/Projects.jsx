import React from "react";

export default function Projects() {
const projects = [
{
title: "Clone of J.Crew (Clientage)",
img: "/images/clientage.PNG",
desc:
"Clone of J.Crew — a multi-brand e-commerce site featuring product pages, cart, pagination, and checkout flows.",
tech: ["JavaScript", "HTML", "CSS"],
responsibility:
"Cart page & shopping bag (add/delete products), purchase flow, and product pagination.",
github: "https://github.com/RounakDhatterwal/Online-Shopping-Clientage",
live: "https://monumental-llama-1f3d4d.netlify.app/index.html",
},
{
title: "Clone of IndustryBuying (HardwareCity)",
img: "/images/HardwareCity.PNG",
desc:
"E-commerce site for industrial tools & accessories — clone of IndustryBuying.",
tech: ["HTML", "CSS", "JavaScript"],
responsibility:
"Built admin panel with CRUD features; handled placed orders and customer details.",
github: "https://github.com/coolroushan/grubby-mitten-8672",
live: "https://resplendent-cascaron-0780c6.netlify.app/",
},
{
title: "Automated Student Registration System",
img: "/images/automatedStudent.PNG",
desc:
"Console-based student registration app for managing course enrollments.",
tech: ["Java", "JDBC", "MySQL"],
responsibility:
"Individually built the project in 5 days, implementing course registration and validation.",
github:
"https://github.com/RounakDhatterwal/Automated-Student-Registration-System",
live:
"https://drive.google.com/drive/u/1/folders/1gwhX66pGzXSJ510V1SxzB8Ihh1EKjpcC?usp=share_link",
},
{
title: "Spring Boot Travel Booking App",
img: "/images/onlineTrip.PNG",
desc:
"Spring Boot application for booking travel packages, hotels, and buses.",
tech: ["Java", "Spring Boot", "MySQL"],
responsibility:
"Developed bus, route, and feedback modules; handled booking and package management.",
github: "https://github.com/RounakDhatterwal/Online_travel_management",
live:
"https://drive.google.com/drive/folders/1r6Oy1gHxfovbllCAcnP8p2eJr2Kb8-Xi?usp=sharing",
},
];

return ( <section id="projects" className="projects-section"> <div className="container"> <h2 className="section-title">Projects</h2> <p className="section-subtitle">Some of my highlighted works</p>
    <div className="projects-grid">
      {projects.map((p, i) => (
        <div className="project-card" key={i}>
          <img src={p.img} alt={p.title} className="project-img" />
          <div className="project-info">
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>

            <p className="project-detail">
              <strong>Technologies Used:</strong> {p.tech.join(", ")}
            </p>
            <p className="project-detail">
              <strong>Responsibility:</strong> {p.responsibility}
            </p>

            <div className="project-links">
              <a href={p.github} target="_blank" rel="noreferrer">
                <i className="fa-brands fa-github"></i> Code
              </a>
              <a href={p.live} target="_blank" rel="noreferrer">
                <i className="fa-solid fa-arrow-up-right-from-square"></i> Live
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
