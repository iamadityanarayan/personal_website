import { useState } from 'react'
import { Image, Navbar, Offcanvas } from 'react-bootstrap'
import {
  FiBriefcase,
  FiFileText,
  FiHome,
  FiLayers,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiMonitor,
  FiMoon,
  FiSun,
  FiUser,
  FiX,
} from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'
import profilePhoto from '../../assets/user_photo.png'
import { profile } from '../../data/siteContent'
import useColorMode, {
  type AccentPalette,
  type ColorMode,
} from '../../hooks/useColorMode'
import './Sidebar.css'

const navigation = [
  { label: 'Home', to: '/', icon: FiHome },
  { label: 'About me', to: '/about', icon: FiUser },
  { label: 'What I do', to: '/services', icon: FiLayers },
  { label: 'Portfolio', to: '/portfolio', icon: FiBriefcase },
  { label: 'Contact', to: '/contact', icon: FiMail },
  { label: 'Resume', to: '/resume', icon: FiFileText },
]

type SidebarContentsProps = {
  colorMode: ColorMode
  setColorMode: (mode: ColorMode) => void
  accentPalette: AccentPalette
  setAccentPalette: (palette: AccentPalette) => void
  idPrefix: string
  onNavigate?: () => void
}

const ProfileLink = ({ className = '' }: { className?: string }) => (
  <Link
    to="/"
    className={`sidebar__profile-link d-flex flex-column align-items-center text-center text-decoration-none text-body ${className}`}
  >
    <Image
      src={profilePhoto}
      alt={`Portrait of ${profile.name}`}
      className="sidebar__brand-logo flex-shrink-0 rounded-0 border border-2"
    />
    <span className="sidebar__profile-details d-flex flex-column align-items-center mt-3">
      <span className="fs-5 fw-bold">{profile.name}</span>
      <span className=" small text-secondary">{profile.role}</span>
    </span>
  </Link>
)

const SidebarContents = ({
  colorMode,
  setColorMode,
  accentPalette,
  setAccentPalette,
  idPrefix,
  onNavigate,
}: SidebarContentsProps) => (
  <div className="d-flex flex-column flex-grow-1">
    <div className="nav flex-column gap-1 mt-4">
      {navigation.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          onClick={onNavigate}
          className={({ isActive }) =>
            `sidebar__link nav-link d-flex align-items-center gap-3 rounded-0 px-3 py-2 ${
              isActive ? 'active fw-semibold' : 'text-secondary'
            }`
          }
        >
          <Icon size={18} aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </div>
    <fieldset className="mt-4 mt-lg-auto pt-lg-5 border-0 p-0">
      <legend className="sidebar__color-mode-text form-label small text-secondary mb-2">
        Color mode
      </legend>
      <div className="d-flex gap-2">
        <input
          type="radio"
          className="btn-check"
          name={`${idPrefix}-color-mode`}
          id={`${idPrefix}-color-mode-system`}
          value="system"
          checked={colorMode === 'system'}
          onChange={() => setColorMode('system')}
        />
        <label
          htmlFor={`${idPrefix}-color-mode-system`}
          title="Follow system preference"
          className="btn btn-outline-success border-1 rounded-0 d-flex flex-column flex-fill align-items-center justify-content-center gap-1 px-1 py-2"
        >
          <FiMonitor aria-hidden="true" />
          <span className="sidebar__color-mode-text small">System</span>
        </label>
        <input
          type="radio"
          className="btn-check"
          name={`${idPrefix}-color-mode`}
          id={`${idPrefix}-color-mode-light`}
          value="light"
          checked={colorMode === 'light'}
          onChange={() => setColorMode('light')}
        />
        <label
          htmlFor={`${idPrefix}-color-mode-light`}
          className="btn btn-outline-success border-1 rounded-0 d-flex flex-column flex-fill align-items-center justify-content-center gap-1 px-1 py-2"
        >
          <FiSun aria-hidden="true" />
          <span className="sidebar__color-mode-text small">Light</span>
        </label>
        <input
          type="radio"
          className="btn-check"
          name={`${idPrefix}-color-mode`}
          id={`${idPrefix}-color-mode-dark`}
          value="dark"
          checked={colorMode === 'dark'}
          onChange={() => setColorMode('dark')}
        />
        <label
          htmlFor={`${idPrefix}-color-mode-dark`}
          className="btn btn-outline-success border-1 rounded-0 d-flex flex-column flex-fill align-items-center justify-content-center gap-1 px-1 py-2"
        >
          <FiMoon aria-hidden="true" />
          <span className="sidebar__color-mode-text small">Dark</span>
        </label>
      </div>
    </fieldset>
    <fieldset className="mt-4 border-0 p-0">
      <legend className="form-label small text-secondary mb-2">
        Accent color
      </legend>
      <div className="d-flex gap-2">
        <input
          type="radio"
          className="btn-check"
          name={`${idPrefix}-accent-palette`}
          id={`${idPrefix}-accent-green`}
          value="green"
          checked={accentPalette === 'green'}
          onChange={() => setAccentPalette('green')}
        />
        <label
          htmlFor={`${idPrefix}-accent-green`}
          className="btn btn-outline-success border-1 rounded-0 d-flex flex-column flex-fill align-items-center justify-content-center gap-1 px-1 py-2"
        >
          <span
            className="sidebar__palette-swatch sidebar__palette-swatch--green"
            aria-hidden="true"
          />
          <span className="small">Green</span>
        </label>
        <input
          type="radio"
          className="btn-check"
          name={`${idPrefix}-accent-palette`}
          id={`${idPrefix}-accent-purple`}
          value="purple"
          checked={accentPalette === 'purple'}
          onChange={() => setAccentPalette('purple')}
        />
        <label
          htmlFor={`${idPrefix}-accent-purple`}
          className="btn btn-outline-success border-1 rounded-0 d-flex flex-column flex-fill align-items-center justify-content-center gap-1 px-1 py-2"
        >
          <span
            className="sidebar__palette-swatch sidebar__palette-swatch--purple"
            aria-hidden="true"
          />
          <span className="small">Purple</span>
        </label>
        <input
          type="radio"
          className="btn-check"
          name={`${idPrefix}-accent-palette`}
          id={`${idPrefix}-accent-golden`}
          value="golden"
          checked={accentPalette === 'golden'}
          onChange={() => setAccentPalette('golden')}
        />
        <label
          htmlFor={`${idPrefix}-accent-golden`}
          className="btn btn-outline-success border-1 rounded-0 d-flex flex-column flex-fill align-items-center justify-content-center gap-1 px-1 py-2"
        >
          <span
            className="sidebar__palette-swatch sidebar__palette-swatch--golden"
            aria-hidden="true"
          />
          <span className="small">Golden</span>
        </label>
      </div>
    </fieldset>
    <div className="mt-4">
      <p className="small text-secondary mb-3">
        {profile.location}
        <br />
        {profile.availability}
      </p>
      <div className="d-flex gap-3">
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
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="site-social-link text-secondary border p-1 px-2"
        >
          <FiGithub aria-hidden="true" />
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
  </div>
)

const Sidebar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const {
    colorMode,
    setColorMode,
    accentPalette,
    setAccentPalette,
  } = useColorMode()

  return (
    <>
      <div className="sidebar__mobile-header d-flex d-lg-none align-items-center justify-content-between bg-body border-bottom p-3 shadow">
        <Link
          to="/"
          aria-label={`${profile.name} home`}
          className="sidebar__mobile-brand text-decoration-none"
        >
          <Image
            src={profilePhoto}
            alt=""
            className="sidebar__mobile-logo rounded-0 border border-1"
          />
        </Link>
        <button
          type="button"
          aria-label="Open navigation"
          aria-haspopup="dialog"
          aria-expanded={mobileOpen}
          aria-controls="mobile-primary-navigation"
          className="btn sidebar__menu-toggle rounded-0 p-2"
          onClick={() => setMobileOpen(true)}
        >
          <FiMenu size={24} aria-hidden="true" />
        </button>
      </div>
      <Navbar
        aria-label="Primary navigation"
        className="sidebar sticky-lg-top d-none d-lg-flex flex-column align-items-stretch overflow-y-auto bg-body p-3 p-xl-4"
      >
        <ProfileLink className="mb-4" />
        <SidebarContents
          colorMode={colorMode}
          setColorMode={setColorMode}
          accentPalette={accentPalette}
          setAccentPalette={setAccentPalette}
          idPrefix="desktop"
        />
      </Navbar>
      <Offcanvas
        id="mobile-primary-navigation"
        show={mobileOpen}
        onHide={() => setMobileOpen(false)}
        placement="start"
        aria-labelledby="mobile-navigation-title"
        className="sidebar-drawer d-lg-none bg-body"
      >
        <Offcanvas.Header className="sidebar__drawer-header border-bottom p-4">
          <Offcanvas.Title
            id="mobile-navigation-title"
            as="h2"
            className="visually-hidden"
          >
            Primary navigation
          </Offcanvas.Title>
          <ProfileLink className="w-100" />
          <button
            type="button"
            aria-label="Close navigation"
            className="btn sidebar__close position-absolute top-0 end-0 m-3 border-1 rounded-0 p-2"
            onClick={() => setMobileOpen(false)}
          >
            <FiX size={22} aria-hidden="true" />
          </button>
        </Offcanvas.Header>
        <Offcanvas.Body className="d-flex flex-column p-3 p-xl-4">
          <SidebarContents
            colorMode={colorMode}
            setColorMode={setColorMode}
            accentPalette={accentPalette}
            setAccentPalette={setAccentPalette}
            idPrefix="mobile"
            onNavigate={() => setMobileOpen(false)}
          />
        </Offcanvas.Body>
      </Offcanvas>
    </>
  )
}

export default Sidebar
