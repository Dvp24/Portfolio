import { projects } from '../data/portfolio.js'
import ProjectCard from './ProjectCard.jsx'
import './Projects.css'

// A grid with one ProjectCard per entry in the `projects` array.
function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="section-title">
          Projects
        </h2>

        <div className="projects__grid">
          {projects.map((project) => (
            // {...project} passes every field (title, description, …) as a separate prop
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
