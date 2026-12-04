import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container not-found">
      <span className="eyebrow">404</span>
      <h1>This page went out of focus</h1>
      <p>The link may be old, or the reward page may have moved.</p>
      <div className="not-found-actions">
        <Link to="/" className="btn btn-primary">
          Back to rewards home
        </Link>
        <Link to="/submission-success" className="btn btn-outline">
          Find my reward
        </Link>
      </div>
    </div>
  );
}
