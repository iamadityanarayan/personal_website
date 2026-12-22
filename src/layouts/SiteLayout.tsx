import { Suspense } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import SiteFooter from '../components/SiteFooter'
import Sidebar from '../components/Sidebar/Sidebar'

const SiteLayout = () => {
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
              <Suspense
                fallback={
                  <div className="d-flex min-vh-50 align-items-center justify-content-center">
                    <span className="spinner-border text-success" role="status">
                      <span className="visually-hidden">Loading page</span>
                    </span>
                  </div>
                }
              >
                <Outlet />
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
