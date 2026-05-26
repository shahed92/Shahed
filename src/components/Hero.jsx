import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>Hi, I'm a Full-Stack Developer</h1>
          <p>I build fast, scalable web applications with modern JavaScript</p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get in Touch</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="code-block">
            <code>const portfolio = <span>{'{'}</span><br />
              &nbsp;&nbsp;name: 'Shahed Chowdhury',<br />
              &nbsp;&nbsp;role: 'JavaScript Developer',<br />
              &nbsp;&nbsp;passion: 'Building the web'<br />
              <span>{'}'}</span></code>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
