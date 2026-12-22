import { createBrowserRouter } from 'react-router-dom'
import RouteErrorFallback from '../components/RouteErrorFallback'
import SiteLayout from '../layouts/SiteLayout'
import {
  AboutPage,
  ContactPage,
  HomePage,
  NotFoundPage,
  PortfolioPage,
  ResumePage,
  ServicesPage,
} from './routePages'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SiteLayout />,
    errorElement: <RouteErrorFallback />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'portfolio', element: <PortfolioPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'resume', element: <ResumePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
