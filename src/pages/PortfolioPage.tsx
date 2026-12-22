import { Col, Row } from 'react-bootstrap'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data/siteContent'
import usePageTitle from '../hooks/usePageTitle'

const PortfolioPage = () => {
  usePageTitle(
    'Portfolio',
    'Explore Adityanarayan Tiwari’s portfolio of full-stack, enterprise, and AI-enabled projects built with React, TypeScript, Node.js, and more.',
  )

  return (
    <>
      <SectionHeading
        level="h1"
        eyebrow="Selected work"
        title="Portfolio"
        description="A curated selection of enterprise and independent projects spanning frontend architecture, full-stack development, and AI-enabled solutions."
      />
      <Row className="g-4">
        {projects.map((project) => (
          <Col key={project.title} md={6} xxl={4}>
            <ProjectCard project={project} />
          </Col>
        ))}
      </Row>
    </>
  )
}

export default PortfolioPage
