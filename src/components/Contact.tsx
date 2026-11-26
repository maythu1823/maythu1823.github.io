
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="section-heading">
          <span className="section-label">
            06 — GET IN TOUCH
          </span>

          <h2>
            Let's work <span>together.</span>
          </h2>

          <p className="contact-subtitle">
            I'm interested in software development opportunities
            and connecting with people in the tech community.
            Feel free to reach out!
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-main">
            <span className="contact-small-label">
              HAVE A PROJECT OR OPPORTUNITY?
            </span>

            <h3>
              Let's create something
              <span> meaningful.</span>
            </h3>

            <p>
              Whether you have a job opportunity, a project idea,
              or simply want to connect, I'd be happy to hear from you.
            </p>

           <a
  href="/May-Thu-Khine-CV.pdf"
  download="May-Thu-Khine-CV.pdf"
  className="contact-email-button"
>
  Download My CV <span>↓</span>
</a>
          </div>

          <div className="contact-links">
            <div
             
              className="contact-link"
            >
              <div>
                <span className="contact-link-label">EMAIL</span>
                <h4>maythukhine200112@gmail.com</h4>
              </div>
             
            </div>
            <div
             
              className="contact-link"
            >
              <div>
                <span className="contact-link-label">PHONE</span>
                <h4>09 266 901 940</h4>
              </div>
            
            </div>

            <div className="contact-link contact-location">
              <div>
                <span className="contact-link-label">LOCATION</span>
                <h4>Mandalay, Myanmar</h4>
              </div>
             
            </div>

            <a
              href="https://github.com/maythu1823"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <div>
                <span className="contact-link-label">GITHUB</span>
                <h4>maythu1823</h4>
              </div>
              <span className="contact-link-arrow">↗</span>
            </a>
          </div>
        </div>

        <div className="contact-footer">
          <p>© {new Date().getFullYear()} May Thu Khine</p>

          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;