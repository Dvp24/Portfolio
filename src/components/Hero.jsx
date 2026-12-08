import { profile } from '../data/portfolio.js'
import { DownloadIcon } from './Icons.jsx'
import SocialLinks from './SocialLinks.jsx'
import './Hero.css'

// The first screen visitors see: who you are, what you do, and two clear actions.
function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <p className="hero__greeting">Hi, my name is</p>
        <h1 id="hero-title" className="hero__name">
          {profile.name}
        </h1>
        <p className="hero__title">{profile.title}</p>
        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__actions">
          <a href="#projects" className="btn btn-primary">
            View my work
          </a>
          <a href={profile.resume} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
            <DownloadIcon />
            Résumé
          </a>
        </div>

        <SocialLinks className="hero__social" />
      </div>
    </section>
  )
}

export default Hero
