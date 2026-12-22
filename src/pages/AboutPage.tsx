import { Badge, Card, Col, Row } from 'react-bootstrap'
import SectionHeading from '../components/SectionHeading'
import {
  certifications,
  education,
  experience,
  professionalSummary,
  profile,
} from '../data/siteContent'
import usePageTitle from '../hooks/usePageTitle'

const AboutPage = () => {
  usePageTitle(
    'About me',
    'Learn about Adityanarayan Tiwari’s full-stack engineering experience, projects, education, certifications, and career journey in Hyderabad, India.',
  )

  return (
    <>
      <SectionHeading
        level="h1"
        eyebrow="A little about me"
        title="Building software from idea to release"
        description={professionalSummary}
      />
      <Row className="g-4 g-xl-5">
        <Col xl={8}>
          <section aria-labelledby="experience-heading">
            <h2 id="experience-heading" className="h3 fw-bold mb-4">
              Experience
            </h2>
            <div className="d-flex flex-column gap-3">
              {experience.map((position) => (
                <Card
                  key={`${position.employer ?? position.role}-${position.period}`}
                  className="border-1 rounded-0 shadow-sm"
                >
                  <Card.Body className="p-4">
                    <div className="d-flex flex-column flex-md-row justify-content-between gap-2">
                      <div>
                        <h3 className="h5 fw-bold mb-1">{position.role}</h3>
                        {(position.employer || position.location) && (
                          <p className="text-secondary mb-2">
                            {position.employer}
                            {position.employer && position.location && ' · '}
                            {position.location}
                          </p>
                        )}
                      </div>
                      <Badge
                        bg="success-subtle"
                        text="success"
                        className="rounded-0 align-self-start text-nowrap"
                      >
                        {position.period}
                      </Badge>
                    </div>
                    {position.clients && (
                      <p className="small text-secondary">
                        Clients: {position.clients}
                      </p>
                    )}
                    <ul className="mb-0 ps-3">
                      {position.highlights.map((highlight) => (
                        <li key={highlight} className="mb-2">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              ))}
            </div>
          </section>
        </Col>
        <Col xl={4}>
          <div className="d-flex flex-column gap-4">
            <Card className="border-1 rounded-0 shadow-sm">
              <Card.Body className="p-4">
                <h2 className="h4 fw-bold">Education</h2>
                <h3 className="h6 fw-semibold mb-1">{education.degree}</h3>
                <p className="text-secondary mb-1">{education.institution}</p>
                <p className="small text-secondary mb-0">{education.period}</p>
              </Card.Body>
            </Card>
            <Card className="border-1 rounded-0 shadow-sm">
              <Card.Body className="p-4">
                <h2 className="h4 fw-bold mb-3">Certifications</h2>
                <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                  {certifications.map((certification) => (
                    <li key={certification.title}>
                      {certification.url ? (
                        <a
                          href={certification.url}
                          target="_blank"
                          rel="noreferrer"
                          className="fw-semibold text-body text-decoration-none"
                        >
                          {certification.title}
                        </a>
                      ) : (
                        <span className="fw-semibold">
                          {certification.title}
                        </span>
                      )}
                      <div className="small text-secondary">
                        {certification.issuer}
                        {certification.date && ` · ${certification.date}`}
                      </div>
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
            <Card className="border-1 rounded-0 bg-success-subtle">
              <Card.Body className="p-4">
                <h2 className="h5 fw-bold">Based in {profile.location}</h2>
                <p className="text-secondary mb-0">{profile.availability}</p>
              </Card.Body>
            </Card>
          </div>
        </Col>
      </Row>
    </>
  )
}

export default AboutPage
