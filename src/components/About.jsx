import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate JavaScript developer with a love for creating intuitive,
              high-performance web applications. With expertise in React, Node.js, and modern
              web technologies, I help teams build products that users love.
            </p>
            <p>
              When I'm not coding, you can find me exploring new frameworks, contributing
              to open source, or sharing knowledge with the dev community.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-number">20+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat">
              <div className="stat-number">10+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
