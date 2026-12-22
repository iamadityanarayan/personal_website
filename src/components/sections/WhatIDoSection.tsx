import { Card, Col, Row } from 'react-bootstrap'
import SectionHeading from '../SectionHeading'
import { expertise } from '../../data/siteContent'

type WhatIDoSectionProps = {
  showHeading?: boolean
}

const WhatIDoSection = ({ showHeading = true }: WhatIDoSectionProps) => {
  return (
    <section
      id="what-i-do"
      className={showHeading ? 'py-4 py-lg-5' : 'pb-4 pb-lg-5'}
    >
      {showHeading && (
        <SectionHeading
          eyebrow="Expertise"
          title="What I do"
          description="I guide products from technical design through implementation, optimization, and release."
        />
      )}
      <Row className="g-4">
        {expertise.map(({ title, description, highlights, icon: Icon }) => (
          <Col key={title} md={6} xl={4}>
            <Card className="h-100 border-1 rounded-0 shadow-sm">
              <Card.Body className="p-4">
                <Icon className="text-success mb-3" size={28} aria-hidden="true" />
                <Card.Title className="h5">{title}</Card.Title>
                <Card.Text className="text-secondary">{description}</Card.Text>
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                  {highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="small d-flex align-items-start gap-2"
                    >
                      <span className="text-success" aria-hidden="true">
                        &#10003;
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default WhatIDoSection
