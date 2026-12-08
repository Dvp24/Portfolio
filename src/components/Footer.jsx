import { profile } from '../data/portfolio.js'
import './Footer.css'

// Worked out once when the page loads (outside the component, so rendering stays
// "pure": same input → same output). The copyright year never goes stale.
const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {year} {profile.name}. Built with React &amp; Vite.
        </p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default Footer
