import { Badge, Card } from 'react-bootstrap'
import { FiArrowUpRight } from 'react-icons/fi'
import type { Project } from '../data/siteContent'
import './ProjectCard.css'

type ProjectCardProps = {
  project: Project
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Card className="project-card h-100 border-1 rounded-0 shadow-sm">
      {project.image ? (
        <Card.Img
          variant="top"
          src={project.image}
          alt={`${project.title} project screenshot`}
          className="project-card__image"
        />
      ) : (
        <div
          className="project-card__cover"
          data-project={project.title}
          aria-hidden="true"
        >
          <div className="project-card__mock-window shadow-sm">
            <div className="project-card__mock-toolbar">
              <span />
              <span />
              <span />
              <span className="project-card__mock-url">{project.title}</span>
            </div>
            <div className="project-card__mock-body">
              <div className="project-card__mock-nav">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="project-card__mock-content">
                <span className="project-card__mock-heading" />
                <span className="project-card__mock-copy" />
                <div className="project-card__mock-stats">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="project-card__mock-chart">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <Card.Body className="d-flex flex-column p-4">
        <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
          <Badge bg="success-subtle" text="success" className="rounded-0 fw-semibold">
            {project.category}
          </Badge>
          {project.status && (
            <span className="small text-secondary">{project.status}</span>
          )}
        </div>
        <Card.Title className="h4 mt-3">{project.title}</Card.Title>
        <Card.Text className="text-secondary">{project.description}</Card.Text>
        {project.outcome && (
          <p className="small fw-semibold text-success mb-3">{project.outcome}</p>
        )}
        <div className="d-flex flex-wrap gap-2 mt-auto pt-2">
          {project.technologies.map((technology) => (
            <Badge
              key={technology}
              bg="body-tertiary"
              text="body"
              className="rounded-0 border fw-normal"
            >
              {technology}
            </Badge>
          ))}
        </div>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="project-card__link d-inline-flex align-items-center gap-2 mt-4 text-success fw-semibold text-decoration-none"
          >
            View project
            <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </Card.Body>
    </Card>
  )
}

export default ProjectCard
