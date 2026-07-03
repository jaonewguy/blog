import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap post not-found">
      <h1>404</h1>
      <p>There is nothing here.</p>
      <Link to="/" className="back-link">
        &larr; Back home
      </Link>
    </div>
  )
}
