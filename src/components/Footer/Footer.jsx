
import { FaGithub, FaLinkedin, FaAngleDoubleUp } from 'react-icons/fa'
import './Footer.css'

const SOCIALS = [
  { icon: <FaGithub />, label: 'GitHub', href: 'https://github.com/' },
  { icon: <FaLinkedin />, label: 'LinkedIn', href: 'https://linkedin.com/' },
]

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__info">
          <p className="footer__name">R. Vasunthara</p>
          <p className="footer__role">Full Stack Developer</p>
          <p className="footer__thanks">
            Thank you for taking the time to explore my portfolio!
          </p>
        </div>

        <div className="footer__actions">
          <div className="footer__socials">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="footer__social-btn"
                aria-label={social.label}
                target="_blank"
                rel="noreferrer"
              >
                {social.icon}
              </a>
            ))}
          </div>

          <button
            className="footer__back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <FaAngleDoubleUp />
          </button>
        </div>
      </div>

      <p className="footer__copy">
        © 2026 R. Vasunthara. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
