import { useEffect } from 'react'
import { profile } from '../data/siteContent'

const setMetaContent = (
  attribute: 'name' | 'property',
  key: string,
  content: string,
) => {
  let meta = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )

  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(attribute, key)
    document.head.append(meta)
  }

  meta.content = content
}

const usePageTitle = (
  pageTitle: string,
  description: string,
  noIndex = false,
) => {
  useEffect(() => {
    const title =
      pageTitle === 'Home'
        ? `${profile.name} | ${profile.role}`
        : `${pageTitle} | ${profile.name}`
    const canonicalUrl = new URL(
      window.location.pathname,
      profile.portfolio,
    ).href
    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }

    document.title = title
    canonical.href = canonicalUrl
    setMetaContent('name', 'description', description)
    setMetaContent('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow')
    setMetaContent('property', 'og:title', title)
    setMetaContent('property', 'og:description', description)
    setMetaContent('property', 'og:url', canonicalUrl)
    setMetaContent('property', 'og:type', 'website')
    setMetaContent('name', 'twitter:title', title)
    setMetaContent('name', 'twitter:description', description)
  }, [pageTitle, description, noIndex])
}

export default usePageTitle
