import { links } from '../data/portfolio.js'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx'
import './SocialLinks.css'

// One list of social links, reused in the Hero and Contact sections.
const SOCIALS = [
  { label: 'GitHub', href: links.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: links.linkedin, Icon: LinkedInIcon },
  { label: 'Email', href: `mailto:${links.email}`, Icon: MailIcon },
]

function SocialLinks({ className = '' }) {
  return (
    <ul role="list" className={`social-links ${className}`}>
      {SOCIALS.map(({ label, href, Icon }) => {
        // Web links open in a new tab; the mailto: link opens the email app instead.
        const isExternal = href.startsWith('http')
        return (
          <li key={label}>
            <a
              href={href}
              className="social-links__link"
              aria-label={label}
              {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <Icon />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default SocialLinks
