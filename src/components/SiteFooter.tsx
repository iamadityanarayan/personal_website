import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../data/siteContent'

const SiteFooter = () => {
  return (
    <footer className="border-top bg-body px-3 px-md-4 px-xl-5 py-3">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
        <p className="small text-secondary mb-0">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="d-flex gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="site-social-link text-secondary border p-1 px-2"
          >
            <FiGithub aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="site-social-link text-secondary border p-1 px-2"
          >
            <FiLinkedin aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="site-social-link text-secondary border p-1 px-2"
          >
            <FiMail aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
