import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import usePageTitle from '../hooks/usePageTitle'

const NotFoundPage = () => {
  usePageTitle(
    'Page not found',
    'The requested page could not be found. Return to Adityanarayan Tiwari’s portfolio homepage.',
    true,
  )

  return (
    <div className="text-center py-5">
      <SectionHeading
        level="h1"
        eyebrow="404"
        title="This page isn’t here"
        description="The link may be outdated, or the page may have moved."
      />
      <Link className="btn btn-success border-1 rounded-0" to="/">
        Back to home
      </Link>
    </div>
  )
}

export default NotFoundPage
