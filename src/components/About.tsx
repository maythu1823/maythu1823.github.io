
import './About.css';

const About = () => {
  return (
    <section className="about section-container" id="about">
      <div className="section-heading">
        <span className="section-label">01 — ABOUT ME</span>
        <h2>
          A little about <span>who I am.</span>
        </h2>
      </div>

      <div className="about-content">
        <div className="about-intro">
          <h3>
            Passionate about technology,
            <br />
            focused on building solutions.
          </h3>

          <p>
            I'm May Thu Khine, a Junior Software Engineer with an
            academic background in Computer Engineering and
            Information Technology from Mandalay Technological
            University.
          </p>

          <p>
            Currently, I'm working as an IT Programmer at GIC
            Myanmar, where I continue to improve my software
            development skills and gain practical experience
            working on real-world projects.
          </p>

          <p>
            My interests include frontend and backend development,
            mobile application development, and exploring how
            artificial intelligence can solve practical problems.
            I enjoy learning new technologies and turning ideas
            into useful applications.
          </p>

          <a
            href="https://github.com/maythu1823"
            target="_blank"
            rel="noreferrer"
            className="about-github"
          >
            Explore my GitHub <span>↗</span>
          </a>
        </div>

        <div className="about-details">
          <div className="about-detail-card">
           
            <div>
              <span>EDUCATION</span>
              <h4>Mandalay Technological University</h4>
              <p>Computer Engineering and Information Technology</p>
            </div>
          </div>

          <div className="about-detail-card">
           
            <div>
              <span>CURRENT POSITION</span>
              <h4>IT Programmer</h4>
              <p>GIC Myanmar Co., Ltd.</p>
            </div>
          </div>

          <div className="about-detail-card">
            
            <div>
              <span>EXPERIENCE</span>
              <h4>Junior Developer Intern</h4>
              <p>GIC Myanmar Co., Ltd.</p>
            </div>
          </div>

          <div className="about-detail-card">
           
            <div>
              <span>AREAS OF INTEREST</span>
              <h4>Continuous Learning</h4>
              <p>Web Development · Mobile Apps · AI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
