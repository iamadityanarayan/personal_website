import './PageLoader.css'

type PageLoaderProps = {
  fullScreen: boolean
}

const PageLoader = ({ fullScreen }: PageLoaderProps) => (
  <div
    className={`page-loader d-flex align-items-center justify-content-center ${
      fullScreen
        ? 'page-loader--fullscreen bg-body'
        : 'page-loader--inline'
    }`}
    role="status"
  >
    <span className="page-loader__icon" aria-hidden="true">
      <span className="page-loader__diamond" />
      <span className="page-loader__diamond-core" />
    </span>
    <span className="visually-hidden">Loading page</span>
  </div>
)

export default PageLoader
