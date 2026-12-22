import { Card, Col, Row } from 'react-bootstrap'
import SectionHeading from '../SectionHeading'
import { technologyGroups } from '../../data/siteContent'

const TechStackSection = () => {
  return (
    <section id="tech-stack" className="py-4 py-lg-5">
      <SectionHeading
        eyebrow="Tools of the trade"
        title="Tech stack"
        description="A practical toolkit for building, testing, and shipping full-stack products."
      />
      <Row className="g-4">
        {technologyGroups.map(({ title, icon: GroupIcon, items }) => (
          <Col key={title} md={6}>
            <Card className="h-100 border-1 rounded-0 shadow-sm">
              <Card.Body className="p-4">
                <h3 className="h5 d-flex align-items-center gap-2 mb-3">
                  <GroupIcon className="text-success" size={22} aria-hidden="true" />
                  {title}
                </h3>
                <div className="d-flex flex-wrap gap-2">
                  {items.map(({ name, icon: Icon = GroupIcon }) => (
                    <span
                      key={name}
                      className="badge rounded-0 bg-body-tertiary text-body border d-inline-flex align-items-center gap-2 px-3 py-2"
                    >
                      <Icon className="text-success" aria-hidden="true" />
                      {name}
                    </span>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default TechStackSection
