import { useState } from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import {
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/siteContent'
import usePageTitle from '../hooks/usePageTitle'
import './ContactPage.css'

const contactMethods = [
  {
    label: 'Email',
    value: profile.email,
    copyValue: profile.email,
    href: `mailto:${profile.email}`,
    icon: FiMail,
  },
  {
    label: 'Phone',
    value: profile.phone,
    copyValue: profile.phone,
    href: `tel:${profile.phone.replaceAll(' ', '')}`,
    icon: FiPhone,
  },
  {
    label: 'LinkedIn',
    value: 'Connect professionally',
    copyValue: profile.linkedin,
    href: profile.linkedin,
    icon: FiLinkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'View repositories',
    copyValue: profile.github,
    href: profile.github,
    icon: FiGithub,
    external: true,
  },
]

const ContactPage = () => {
  const [copyFeedback, setCopyFeedback] = useState<{
    label: string
    status: 'copied' | 'error'
  } | null>(null)

  usePageTitle(
    'Contact',
    'Contact Adityanarayan Tiwari about full-stack engineering opportunities, software projects, or collaborations. Based in Hyderabad, India; open to remote, hybrid, and in-office roles.',
  )

  const copyToClipboard = async (label: string, value: string) => {
    if (!navigator.clipboard) {
      setCopyFeedback({ label, status: 'error' })
      return
    }

    try {
      await navigator.clipboard.writeText(value)
      setCopyFeedback({ label, status: 'copied' })
    } catch (error) {
      console.error(`Unable to copy ${label} to the clipboard.`, error)
      setCopyFeedback({ label, status: 'error' })
    }
  }

  return (
    <>
      <SectionHeading
        level="h1"
        eyebrow="Contact"
        title="Let’s talk about what you’re building"
        description="Open to remote, in-office, and hybrid opportunities. Get in touch to discuss product engineering roles or collaborations."
      />
      <Row className="g-4">
        {contactMethods.map(
          ({ label, value, copyValue, href, icon: Icon, external }) => (
            <Col key={label} md={6}>
              <Card className="h-100 border-1 rounded-0 shadow-sm">
                <Card.Body className="d-flex align-items-center gap-3 p-4">
                  <span className="rounded-0 bg-success-subtle text-success p-3 border ">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div className="contact-card__details flex-grow-1">
                    <h2 className="h6 fw-bold mb-1">{label}</h2>
                    <p className="contact-card__value">
                      <a
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noreferrer' : undefined}
                        className="text-secondary text-decoration-none"
                      >
                        {value}
                      </a>
                    </p>
                    {copyFeedback?.label === label && (
                      <span
                        className={`small ${
                          copyFeedback.status === 'copied'
                            ? 'text-success'
                            : 'text-danger'
                        }`}
                        role="status"
                      >
                        {copyFeedback.status === 'copied'
                          ? 'Copied to clipboard'
                          : 'Unable to copy. Please try again.'}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline-secondary contact-card__copy-button rounded-0 p-2"
                    aria-label={`Copy ${label}`}
                    title={`Copy ${label}`}
                    onClick={() => void copyToClipboard(label, copyValue)}
                  >
                    {copyFeedback?.label === label &&
                    copyFeedback.status === 'copied' ? (
                      <FiCheck aria-hidden="true" />
                    ) : (
                      <FiCopy aria-hidden="true" />
                    )}
                  </button>
                </Card.Body>
              </Card>
            </Col>
          ),
        )}
        <Col md={6}>
          <Card className="h-100 border-1 rounded-0 shadow-sm">
            <Card.Body className="d-flex align-items-center gap-3 p-4">
              <span className="rounded-0 bg-success-subtle text-success p-3 border">
                <FiMapPin size={22} aria-hidden="true" />
              </span>
              <div>
                <h2 className="h6 fw-bold mb-1">Location</h2>
                <p className="text-secondary mb-0">
                  {profile.location} · {profile.availability}
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Card className="border-1 rounded-0 bg-success-subtle mt-4">
        <Card.Body className="p-4 p-md-5">
          <h2 className="h4 fw-bold">Prefer email?</h2>
          <p className="text-secondary">
            Email me and I’ll respond as soon as possible.
          </p>
          <a
            className="btn btn-success border-1 rounded-0"
            href={`mailto:${profile.email}?subject=Portfolio%20inquiry`}
          >
            Email Adityanarayan
          </a>
        </Card.Body>
      </Card>
    </>
  )
}

export default ContactPage
