import { Col, Row } from 'react-bootstrap'
import { FiArrowUpRight, FiFileText } from 'react-icons/fi'
import { SiJavascript, SiNodedotjs, SiReact, SiTypescript } from 'react-icons/si'
import { Link } from 'react-router-dom'
import { profile, professionalSummary } from '../../data/siteContent'
import './Banner.css'

const techOrbit = [
  { name: 'React JS', icon: SiReact, className: 'banner__tech--react' },
  { name: 'TypeScript', icon: SiTypescript, className: 'banner__tech--typescript' },
  { name: 'JavaScript', icon: SiJavascript, className: 'banner__tech--javascript' },
  { name: 'Node JS', icon: SiNodedotjs, className: 'banner__tech--node' },
]

const Banner = () => {
  return (
    <section className="container" aria-labelledby="banner-title">
      <Row className="align-items-center gx-5 gy-5 my-md-3 my-xl-5">
        <Col lg={6}>
          <h1 id="banner-title" className="display-4 fw-bold lh-sm mb-3">
            {profile.name}
          </h1>
          <h4 className="text-success fw-semibold mb-3">
            {profile.role} · React.js · TypeScript · Node.js
          </h4>
          <p className="fs-5 text-secondary mb-4">
            {professionalSummary}
          </p>
          <div className="d-flex flex-wrap gap-3">
            <Link
              className="btn btn-success border-1 rounded-0 d-inline-flex align-items-center gap-2 px-4 py-2"
              to="/portfolio"
            >
              View Portfolio
              <FiArrowUpRight aria-hidden="true" />
            </Link>
            <Link
              className="btn btn-outline-success border-1 rounded-0 d-inline-flex align-items-center gap-2 px-4 py-2"
              to="/resume"
            >
              View Resume
              <FiFileText aria-hidden="true" />
            </Link>
          </div>
        </Col>
        <Col lg={6} className='ms-auto'>
          <div className="banner__tech-orbit" aria-label="Technology stack">
            <div className="banner__tech-ring banner__tech-ring--outer" aria-hidden="true" />
            <div className="banner__tech-ring banner__tech-ring--middle" aria-hidden="true" />
            <div className="banner__tech-ring banner__tech-ring--inner" aria-hidden="true" />
            {techOrbit.map(({ name, icon: Icon, className }) => (
              <div key={name} className={`banner__tech ${className}`}>
                <div className="banner__tech-card">
                  <Icon aria-hidden="true" />
                  <span className="banner__tech-label">{name}</span>
                </div>
              </div>
            ))}
          </div>
        </Col>
      </Row>
    </section>
  )
}

export default Banner
