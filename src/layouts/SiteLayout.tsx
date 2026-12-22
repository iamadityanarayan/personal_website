import { Suspense, useCallback, useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import PageLoader from '../components/PageLoader'
import SiteFooter from '../components/SiteFooter'
import Sidebar from '../components/Sidebar/Sidebar'

type RouteLoadTrackerProps = {
  onLoaded: () => void
}

const RouteLoadTracker = ({ onLoaded }: RouteLoadTrackerProps) => {
  useEffect(() => {
    onLoaded()
  }, [onLoaded])

  return null
}

const SiteLayout = () => {
  const [hasLoadedRoute, setHasLoadedRoute] = useState(false)
  const markRouteLoaded = useCallback(() => setHasLoadedRoute(true), [])

  return (
    <>
      <a href="#main-content" className="visually-hidden-focusable">
        Skip to content
      </a>
      <Container fluid className="px-0">
        <Row className="g-0 min-vh-100">
          <Col lg={3} xl={2} className="site-layout__sidebar bg-body border-end">
            <Sidebar />
          </Col>
          <Col lg={9} xl={10} className="d-flex flex-column">
            <main
              id="main-content"
              className="container-fluid flex-grow-1 p-3 p-md-4 p-xl-5"
            >
              <Suspense fallback={<PageLoader fullScreen={!hasLoadedRoute} />}>
                <>
                  <Outlet />
                  <RouteLoadTracker onLoaded={markRouteLoaded} />
                </>
              </Suspense>
            </main>
            <SiteFooter />
          </Col>
        </Row>
      </Container>
      <ScrollRestoration />
    </>
  )
}

export default SiteLayout
