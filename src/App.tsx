import { RouterProvider } from 'react-router-dom'
import { router } from './app/router'
import ErrorBoundary from './components/ErrorBoundary'

const App = () => (
  <ErrorBoundary>
    <RouterProvider router={router} />
  </ErrorBoundary>
)

export default App