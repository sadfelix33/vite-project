import React from "react";
import "./Project.css";
import {  FaArrowLeft, FaArrowRight } from "react-icons/fa";

const projects= [
  {
    id: 1,
    title: "E-commerce Website",
    description: "A fully responsive e-commerce store built with React and CSS.",
    image: "/download (4).jpeg",
    link: "#"
  },
  {
    id: 2,
    title: "Portfolio Website",
    description: "Personal portfolio site showcasing my projects and skills.",
    image: "/Screenshot (45).png",
    link: "#"
  },
  {
    id: 3,
    title: "Landing Page",
    description: "A clean and animated landing page for a startup.",
    image: "/Screenshot (46).png",
    link: "#"
  },
   {
    id: 3,
    title: "Crypto Dashboard",
    description: "A clean crypto dashboard.",
    image: "/Screenshot (47).png",
    link: "#"
  }
];

const Project = () => {
  return (
    <section className="projects" id="projects">
     <div className="intro">
        <FaArrowLeft size={20} className="left-arrow"/>
       <div className="work-para">
         <h2 className="headline">My Works</h2>
            <p className="sub-para">Here are a few design projects I've worked on recently. Want to see more? Email me.</p>
       </div>
      <FaArrowRight size={20} className="right-arrow"/>
     </div> 

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card" style={{ backgroundImage: `url(${project.image})` }}>
            <img src={project.image} alt={project.title} />
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-link">
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                View Project
              </a>
                </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Project;
