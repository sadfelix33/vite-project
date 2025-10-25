import React, { useEffect, useState, useRef } from "react";
import "./Techstack.css";

const skills = [
  { id: 1, name: "HTML", icon: "/HTML5.png" },
  { id: 2, name: "CSS", icon: "/CSS3.png" },
  { id: 3, name: "JavaScript", icon: "/JavaScript.png" },
  { id: 4, name: "React", icon: "/React.png" },
  { id: 5, name: "Git", icon: "/git.png" },
  { id: 6, name: "Figma", icon: "/Figma (1).png" },
];

const Techskills = [
  { id: 1, name: "HTML", level: 95 },
  { id: 2, name: "CSS", level: 90 },
  { id: 3, name: "JavaScript", level: 85 },
  { id: 4, name: "React", level: 80 },
  { id: 5, name: "Git", level: 75 },
  { id: 6, name: "Figma", level: 70 },
];

const Techstack = () => {
  const [progress, setProgress] = useState(Techskills.map(() => 0));
  const sectionRef = useRef(null);

  useEffect(() => {
     let timers =[] 

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {

     timers = Techskills.map((skill, index) => {
      let current = 0;
      return setInterval(() => {
        current += 1;
        if (current <= skill.level) {
          setProgress((prev) => {
            const newProgress = [...prev];
            newProgress[index] = current;
            return newProgress;
          });
        }
      }, 20);
    });
  }else {
          setProgress(Techskills.map(() => 0));
          timers.forEach((t) => clearInterval(t));
        }
      },
      { threshold: 0.3 }
    );

if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => { observer.disconnect();
    timers.forEach((t) => clearInterval(t));
  };
  }, []);

  return (
    <section className="skills" ref={sectionRef}>
      <h2 className="skills-heading">⚡ Tech Stack</h2>

      <div className="tech-intro">
        <div className="tech-heading">
          <h2 className="professional">My Professional</h2>
          <h3 className="background-skills"> Background Skills And Accomplishment</h3>
          <p className="skills-description">
            Here are some of the technologies <br className="wordbreak" /> I've been working with recently:
          </p>
        </div>
        <p className="tech-description">
          My tech stack includes a variety of tools and technologies that I use to build efficient and scalable web applications. From front-end frameworks to version control systems, these are the key components that help me deliver high-quality projects.
        </p>
      </div>

      {/* 3 left + 3 right skill icons */}
      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.id} className="skill-card">
            <img src={skill.icon} alt={skill.name} className="skill-icon" />
            <p>{skill.name}</p>
          </div>
        ))}
      </div>

      {/* Progress bars */}
      <div className="skills-list">
        {Techskills.map((Techskill, index) => (
          <div key={Techskill.id} className="skill">
            <div className="skill-header">
              <span>{Techskill.name}</span>
              <span>{progress[index]}%</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress[index]}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Techstack;
