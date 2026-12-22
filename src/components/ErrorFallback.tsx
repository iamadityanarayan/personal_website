type ErrorFallbackProps = {
  onReload: () => void
}

const ErrorFallback = ({ onReload }: ErrorFallbackProps) => (
  <main className="container min-vh-100 d-flex align-items-center justify-content-center py-5">
    <section
      className="card border-0 rounded-0 shadow-sm text-center"
      role="alert"
    >
      <div className="card-body p-4 p-md-5">
        <p className="small fw-semibold text-success text-uppercase mb-2">
          Unexpected error
        </p>
        <h1 className="h2 fw-bold">This page couldn’t load</h1>
        <p className="text-secondary mb-4">
          Something went wrong. Reload the page or return to the homepage.
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <button
            type="button"
            className="btn btn-success border-1 rounded-0"
            onClick={onReload}
          >
            Reload page
          </button>
          <a
            href="/"
            className="btn btn-outline-success border-1 rounded-0"
          >
            Go to homepage
          </a>
        </div>
      </div>
    </section>
  </main>
)

export default ErrorFallback
