
import './Projects.css';

const projects = [
  {
    number: '01',
    category: 'WEB APPLICATION',
    projectType: 'Individual Thesis Project',
    title: 'Smart Online Examination System',
    description:
      'An individual university thesis project focused on building a web-based examination platform with integrated anti-cheating mechanisms.',
    responsibilities: [
      'Designed and implemented the frontend and backend',
      'Implemented role-based Admin, Teacher and Student access',
      'Developed examination, automatic grading and result features',
      'Implemented browser activity monitoring and violation logging',
    ],
    technologies: [
      'React',
      'Laravel',
      'PHP',
      'MySQL',
      'Tailwind CSS',
    ],
    featured: true,
  },
  {
    number: '02',
    category: 'AI / MACHINE LEARNING',
    projectType: 'Group Project',
    title: 'AI-Based Crop Recommendation System',
    description:
      'A collaborative project exploring the use of artificial intelligence and machine learning to recommend suitable crops.',
    responsibilities: [
      'Designed and implemented frontend interfaces',
      'Prepared project documentation',
    ],
    technologies: ['Python'],
    featured: false,
  },
  {
    number: '03',
    category: 'AI / MACHINE LEARNING',
    projectType: 'Group Project',
    title: 'Intelligent Wellness Monitoring System',
    description:
      'A collaborative project focused on applying intelligent technology to wellness monitoring.',
    responsibilities: [
      'Prepared and organized project documentation',
      'Performed software testing to check system functionality',
    ],
    technologies: ['Next.js','OLLAMA','SQLite'],
    featured: false,
  },
  {
    number: '04',
    category: 'DESKTOP APPLICATION',
    projectType: 'Group Project',
    title: 'Monthly Expense Tracking System',
    description:
      'A collaborative desktop application designed to help users manage and track their monthly expenses.',
    responsibilities: [
      'Designed the user interface (UI)',
      'Designed the database structure',
    ],
    technologies: ['Java','MySQL'],
    featured: false,
  },

{
  number: '05',
  category: 'WEB APPLICATION',
  projectType: 'Internship Project',
  contribution: 'Full-Stack Project Experience',
  title: 'Event Management System',
  description:
    'A web-based application designed to help organizations plan, organize, manage, and monitor events, participants, and attendance.',
  responsibilities: [
    'Worked with React for component-based frontend development',
    'Worked with Laravel RESTful APIs and Sanctum authentication',
    'Used MySQL to manage users, events, participants, and attendance records',
    'Worked with QR code generation and email queue functionality',
  ],
  technologies: [
    'React',
    'Laravel',
    'MySQL',
    'Axios',
    'Laravel Sanctum',
  ],
  featured: false,
},
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <div className="section-heading">
          <span className="section-label">
            03 — SELECTED PROJECTS
          </span>

          <h2>
            Things I've <span>worked on.</span>
          </h2>

          <p className="projects-subtitle">
            A selection of academic projects reflecting my
            interest in software development and problem-solving.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className={`project-card ${
                project.featured ? 'featured-project' : ''
              }`}
              key={project.number}
            >
              <div className="project-card-top">
                <span className="project-number">
                  {project.number}
                </span>

               
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <div className="project-meta">
                <span className="project-type">
                  {project.projectType}
                </span>
                
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-features">
                <h4>MY RESPONSIBILITIES</h4>
                <ul>
                  {project.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="project-technologies">
                {project.technologies.length > 0 ? (
                  project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer">
          <p>
            Interested in my work and development journey?
          </p>

          <a
            href="https://github.com/maythu1823"
            target="_blank"
            rel="noreferrer"
          >
            Visit My GitHub <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
