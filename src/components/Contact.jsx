import { contact, links } from '../data/portfolio.js'
import { MailIcon } from './Icons.jsx'
import SocialLinks from './SocialLinks.jsx'
import './Contact.css'

// A simple call to action. It uses a mailto: link, so no backend or form service is needed.
function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__card">
          <h2 id="contact-title" className="contact__heading">
            {contact.heading}
          </h2>
          <p className="contact__message">{contact.message}</p>

          <a href={`mailto:${links.email}`} className="btn btn-primary">
            <MailIcon />
            Say hello
          </a>
          <p className="contact__email">{links.email}</p>

          <SocialLinks className="contact__social" />
        </div>
      </div>
    </section>
  )
}

export default Contact
