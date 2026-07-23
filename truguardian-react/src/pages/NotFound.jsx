import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'

export default function NotFound() {
  return (
    <div className="notfound">
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist." path="/404" noindex />
      <div className="code">404</div>
      <h1>We couldn't find that page</h1>
      <p>The page you're looking for may have moved or no longer exists.</p>
      <Link to="/" className="btn btn-mar">
        Back to Home
      </Link>
    </div>
  )
}
