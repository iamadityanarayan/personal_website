import { useEffect } from 'react'
import { useRouteError } from 'react-router-dom'
import ErrorFallback from './ErrorFallback'

const RouteErrorFallback = () => {
  const error = useRouteError()

  useEffect(() => {
    console.error('A route failed to render.', error)
  }, [error])

  return <ErrorFallback onReload={() => window.location.reload()} />
}

export default RouteErrorFallback
