import './Skills.css'

const SKILLS = [
  { category: 'Frontend', items: ['React', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Redux'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs'] },
  { category: 'Tools & Platforms', items: ['Git', 'Docker', 'AWS', 'Vercel', 'GitHub'] }
]

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Skills & Technologies</h2>
        <div className="skills-grid">
          {SKILLS.map(skillGroup => (
            <div key={skillGroup.category} className="skill-group">
              <h3>{skillGroup.category}</h3>
              <div className="skill-items">
                {skillGroup.items.map(skill => (
                  <div key={skill} className="skill-item">{skill}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
