import { skills } from '../data/portfolio.js'
import './Skills.css'

// One card per skill category, each listing its skills as tags.
function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="section-title">
          Skills
        </h2>

        <div className="skills__grid">
          {skills.map((group) => (
            <article key={group.category} className="skills__card">
              <h3 className="skills__category">{group.category}</h3>
              <ul role="list" className="skills__list">
                {group.items.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
