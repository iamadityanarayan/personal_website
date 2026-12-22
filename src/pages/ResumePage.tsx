import { Card } from 'react-bootstrap'
import { FiDownload, FiExternalLink } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import usePageTitle from '../hooks/usePageTitle'

const resumeUrl = '/assets/Adityanarayan_Tiwari_Resume.pdf'

const ResumePage = () => {
  usePageTitle(
    'Resume',
    'View or download the resume of Adityanarayan Tiwari, Senior Full Stack Engineer, featuring experience in React, TypeScript, Node.js, and enterprise software.',
  )

  return (
    <>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start gap-3">
        <SectionHeading
          level="h1"
          eyebrow="Experience and skills"
          title="Resume"
          description="View or download my complete resume."
        />
        <div className="d-flex flex-wrap gap-2">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-success border-1 rounded-0 d-inline-flex align-items-center gap-2"
          >
            Open PDF <FiExternalLink aria-hidden="true" />
          </a>
          <a
            href={resumeUrl}
            download
            className="btn btn-success border-1 rounded-0 d-inline-flex align-items-center gap-2"
          >
            Download <FiDownload aria-hidden="true" />
          </a>
        </div>
      </div>
      <Card className="border-0 rounded-0 shadow-sm overflow-hidden">
        <iframe
          src={resumeUrl}
          title="Adityanarayan Tiwari resume"
          className="resume-preview w-100 border-0"
        />
      </Card>
    </>
  )
}

export default ResumePage
