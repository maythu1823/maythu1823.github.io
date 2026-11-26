
import './Skills.css';

const skillCategories = [
  {
    number: '01',
    title: 'Frontend Development',
    description: 'Building responsive and interactive user interfaces.',
    skills: [
      { name: 'React' },
      { name: 'React Native' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'HTML5' },
      { name: 'CSS3' },
    ],
  },
  {
    number: '02',
    title: 'Backend Development',
    description: 'Building application logic and server-side functionality.',
    skills: [
      { name: 'Laravel' },
      { name: 'PHP' },
    ],
  },
  {
    number: '03',
    title: 'Database',
    description: 'Managing and working with relational databases.',
    skills: [
      { name: 'MySQL' },
    ],
  },
  {
    number: '04',
    title: 'Development Tools',
    description: 'Tools used for development, testing and collaboration.',
    skills: [
     { name: 'Git' },
    { name: 'GitHub'},
    { name: 'Postman' },
    { name: 'VS Code' },
    { name: 'Vite' },
    { name: 'Expo Go' },
    { name: 'Android Studio' },
    ],
  },
];

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <div className="section-heading">
          <span className="section-label">
            02 — TECHNICAL SKILLS
          </span>

          <h2>
            Technologies I <span>work with.</span>
          </h2>

          <p className="skills-subtitle">
            A collection of technologies and tools I've worked
            with throughout my learning and development journey.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-category" key={category.number}>
              <div className="skill-category-header">
                <span className="skill-number">
                  {category.number}
                </span>

                <h3>{category.title}</h3>
              </div>

              <p className="skill-description">
                {category.description}
              </p>

              <div className="skill-list">
                {category.skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <span className="skill-name">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-note">
          <span className="skills-note-icon">✦</span>

          <p>
            Always learning, always improving. I'm continuously
            exploring new technologies and expanding my
            development skills.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
