import { useState } from 'react'
import { profile } from '../data/portfolio.js'
import { MapPinIcon } from './Icons.jsx'
import './About.css'

function About() {
  // If public/profile.jpg is missing or fails to load, show your initials instead.
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <h2 id="about-title" className="section-title">
          About me
        </h2>

        <div className="about__grid">
          {photoFailed ? (
            <div className="about__photo about__photo--fallback" aria-hidden="true">
              {profile.initials}
            </div>
          ) : (
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              className="about__photo"
              width="320"
              height="320"
              loading="lazy"
              onError={() => setPhotoFailed(true)}
            />
          )}

          <div className="about__text">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="about__location">
              <MapPinIcon />
              {profile.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
