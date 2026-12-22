type SectionHeadingProps = {
  title: string
  description?: string
  eyebrow?: string
  level?: 'h1' | 'h2'
}

const SectionHeading = ({
  title,
  description,
  eyebrow,
  level = 'h2',
}: SectionHeadingProps) => {
  const Heading = level

  return (
    <header className="mb-4 mb-lg-5">
      {eyebrow && (
        <p className="small fw-semibold text-success text-uppercase mb-2">
          {eyebrow}
        </p>
      )}
      <Heading className="display-6 fw-bold mb-3">{title}</Heading>
      {description && <p className="fs-5 text-secondary mb-0">{description}</p>}
    </header>
  )
}

export default SectionHeading
