import { Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { projects } from '../../data/siteContent'
import ProjectCard from '../ProjectCard'
import SectionHeading from '../SectionHeading'

const FeaturedProjectsSection = () => {
  return (
    <section id="selected-work" className="py-4 py-lg-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4 mb-lg-5">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects with purpose"
          description="Selected enterprise and personal projects demonstrating end-to-end product development."
        />
        <Link
          className="btn btn-outline-success border-1 rounded-0 mb-lg-5 flex-shrink-0"
          to="/portfolio"
        >
          All projects
        </Link>
      </div>
      <Row className="g-4">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <Col key={project.title} md={6}>
              <ProjectCard project={project} />
            </Col>
          ))}
      </Row>
    </section>
  )
}

export default FeaturedProjectsSection
