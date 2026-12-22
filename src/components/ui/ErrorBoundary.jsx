import { Component } from 'react'
import { Link } from 'react-router-dom'

/**
 * Graceful React Error Boundary catching runtime errors on public routes.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="on-navy flex min-h-[60vh] flex-col items-center justify-center bg-navy px-6 py-20 text-center text-white">
          <p className="eyebrow">Something went wrong</p>
          <h1 className="mt-3 !text-3xl font-extrabold !text-white">
            We hit an unexpected display error
          </h1>
          <p className="mt-3 max-w-md text-[15px] text-white/80">
            Reload the page or return to the homepage to continue exploring SAN Engineering Solutions.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn inline-flex min-h-[46px] items-center rounded-[5px] bg-amber px-6 text-sm font-bold text-white hover:bg-orange"
            >
              Reload page
            </button>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="btn inline-flex min-h-[46px] items-center rounded-[5px] border border-white/45 px-6 text-sm font-semibold text-white hover:bg-white hover:text-navy"
            >
              Go home
            </Link>
          </div>
        </section>
      )
    }
    return this.props.children
  }
}
