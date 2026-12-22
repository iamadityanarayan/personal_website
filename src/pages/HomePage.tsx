import { Link } from 'react-router-dom'
import Banner from '../components/Banner/Banner'
import FeaturedProjectsSection from '../components/sections/FeaturedProjectsSection'
import TechStackSection from '../components/sections/TechStackSection'
import WhatIDoSection from '../components/sections/WhatIDoSection'
import usePageTitle from '../hooks/usePageTitle'
import { profile } from '../data/siteContent'

const HomePage = () => {
  usePageTitle(
    'Home',
    'Adityanarayan Tiwari is a Senior Full Stack Engineer in Hyderabad specializing in React, TypeScript, Node.js, scalable web applications, and AI integrations.',
  )

  return (
    <>
      <Banner />
      <div className="d-flex flex-column gap-4 gap-lg-5">
        <WhatIDoSection />
        <TechStackSection />
        <FeaturedProjectsSection />
        <section className="bg-success-subtle rounded-0 p-4 p-md-5">
          <div className="row align-items-center g-4">
            <div className="col-lg">
              <p className="small fw-semibold text-success text-uppercase mb-2">
                Let&apos;s build something useful
              </p>
              <h2 className="h3 fw-bold mb-2">Have a project in mind?</h2>
              <p className="text-secondary mb-0">
                {profile.availability} Get in touch to discuss your next
                project.
              </p>
            </div>
            <div className="col-lg-auto">
              <Link className="btn btn-success border-1 rounded-0" to="/contact">
                Get in touch
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default HomePage
