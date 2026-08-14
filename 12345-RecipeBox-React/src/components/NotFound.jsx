import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Sorry, that page doesn’t exist.</p>
      <Link to="/" className="back-home">
        ← Back to My Recipes
      </Link>
    </div>
  );
}

export default NotFound;
