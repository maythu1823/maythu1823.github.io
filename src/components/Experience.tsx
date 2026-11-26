
import './Experience.css';

const experiences = [
  {
    number: '01',
    period: 'Current',
    type: 'FULL-TIME',
    position: 'IT Programmer',
    company: 'GIC Myanmar Co., Ltd.',
    description:
      'Working as part of the Development Team, contributing to software development and improving technical skills through practical experience.',
  },
  
{
  number: '02',
  period: '3 Months',
  type: 'INTERNSHIP',
  position: 'Junior Developer Intern',
  company: 'GIC Myanmar Co., Ltd.',
  description:
    'Completed a 3-month internship, gaining practical experience in frontend and backend development through an Event Management Project using React, Laravel, and MySQL.',
},
];

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <div className="section-heading">
          <span className="section-label">
            04 — EXPERIENCE
          </span>

          <h2>
            My professional <span>journey.</span>
          </h2>

          <p className="experience-subtitle">
            My work experience and professional development journey.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((experience) => (
            <article
              className="experience-card"
              key={experience.number}
            >
              <div className="experience-number">
                {experience.number}
              </div>

              <div className="experience-content">
                <div className="experience-meta">
                  <span className="experience-type">
                    {experience.type}
                  </span>
                  <span className="experience-period">
                    {experience.period}
                  </span>
                </div>

                <h3>{experience.position}</h3>

                <h4>{experience.company}</h4>

                <p>{experience.description}</p>
              </div>

             
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;