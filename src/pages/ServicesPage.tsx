import SectionHeading from '../components/SectionHeading'
import TechStackSection from '../components/sections/TechStackSection'
import WhatIDoSection from '../components/sections/WhatIDoSection'
import usePageTitle from '../hooks/usePageTitle'

const ServicesPage = () => {
  usePageTitle(
    'What I do',
    'Explore full-stack product development, React and TypeScript frontend engineering, API integration, system design, testing, and performance.',
  )

  return (
    <>
      <SectionHeading
        level="h1"
        eyebrow="Capabilities"
        title="What I do"
        description="Frontend-focused full-stack engineering, system design, and technical delivery grounded in hands-on product experience."
      />
      <WhatIDoSection />
      <TechStackSection />
    </>
  )
}

export default ServicesPage
