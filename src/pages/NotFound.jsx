
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="empty-state container">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" className="hero-btn">Back to Home</Link>
    </div>
  );
}

export default NotFound;
