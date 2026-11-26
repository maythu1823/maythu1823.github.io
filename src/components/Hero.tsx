
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-status">
          <span className="status-dot"></span>
          Junior Software Engineer
        </div>

        <p className="hero-greeting">Hello, I'm</p>

        <h1>
          May Thu
          <br />
          <span>Khine.</span>
        </h1>

        <h2>
          Building digital experiences
          <br />
          through code and creativity.
        </h2>

        <p className="hero-description">
          I'm a software engineer passionate about building
          practical applications and exploring modern technologies.
          Currently working as an IT Programmer at GIC Myanmar.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            Explore My Work 
          </a>

          <a href="#contact" className="btn-secondary">
            Get In Touch
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/maythu1823"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <span>/</span>
          <a href="#contact">Contact</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-card">
          <div className="card-top">
            <span>MY PROFILE</span>
            <span>01 / 01</span>
          </div>

          <div className="hero-avatar">M<span>.</span></div>

          <h3>May Thu Khine</h3>
          <p>Software Engineer</p>

          <div className="card-divider"></div>

          <div className="card-info">
            <div>
              <span>EDUCATION</span>
              <strong>Mandalay Technological University</strong>
            </div>

            <div>
              <span>CURRENT ROLE</span>
              <strong>IT Programmer</strong>
            </div>

            <div>
              <span>COMPANY</span>
              <strong>GIC Myanmar</strong>
            </div>
          </div>

          <div className="card-decoration">
            DEVELOPER / PORTFOLIO
          </div>
        </div>

        <div className="floating-tag tag-one">
          <span>⚡</span> React Developer
        </div>

        <div className="floating-tag tag-two">
          <span>⌘</span> Problem Solver
        </div>
      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span>↓</span>
      </div>
    </section>
  );
};

export default Hero;
