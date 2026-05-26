import './Projects.css'

const PROJECTS = [
  {
    id: 1,
    title: 'Reliable Tree Care Experts',
    description: 'Professional tree removal service website for Queens, NY. A modern React-based frontend showcasing tree removal services with responsive design for homeowners needing hazardous tree solutions.',
    tags: ['React', 'JavaScript', 'HTML5', 'CSS3', 'GitHub Pages'],
    link: 'https://shahed92.github.io/tree-plantation/'
  },
  {
    id: 2,
    title: 'Job Application Tracker',
    description: 'Practical application for managing job search with status tracking, CRUD operations, and local data persistence. Track applications across "Applied," "Interviewed," and "Rejected" statuses with Excel export capability.',
    tags: ['Vanilla JavaScript', 'HTML5', 'CSS3', 'localStorage'],
    link: 'https://shahed92.github.io/job_Aplication_Tracker/'
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'Real-time weather application with location-based forecasts. Integrated with OpenWeather API and responsive design.',
    tags: ['React', 'APIs', 'Chart.js'],
    link: '#'
  }
]

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {PROJECTS.map(project => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <a href={project.link} className="project-link">View Project →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
