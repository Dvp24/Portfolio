import { useState } from 'react'
import { ExternalLinkIcon, GitHubIcon } from './Icons.jsx'

// One project: screenshot, title, description, tech tags and links.
// Receives a single project object from the `projects` array as props.
function ProjectCard({ title, description, tech, image, github, live }) {
  // If the screenshot is missing or fails to load, show a placeholder instead.
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="project-card">
      {imageFailed || !image ? (
        <div className="project-card__image project-card__image--fallback" aria-hidden="true">
          {title.charAt(0)}
        </div>
      ) : (
        <img
          src={image}
          alt={`Screenshot of ${title}`}
          className="project-card__image"
          width="640"
          height="360"
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}

      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">{description}</p>

        <ul role="list" className="project-card__tech" aria-label="Technologies used">
          {tech.map((item) => (
            <li key={item} className="tag">
              {item}
            </li>
          ))}
        </ul>

        {/* Each link only appears if its URL is filled in */}
        <div className="project-card__links">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon />
              Code
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer">
              <ExternalLinkIcon />
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
