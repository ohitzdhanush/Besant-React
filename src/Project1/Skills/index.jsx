import "./index.css";

function Skills() {
  const skills = [
    "Java",
    "React",
    "Spring Boot",
    "MySQL",
    "HTML",
    "CSS"
  ];

  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;