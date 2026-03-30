import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="page-wrapper">
      <div className="container">
        <div className="not-found-card">
          <h1>404</h1>
          <h2>Page not found</h2>
          <p>
            The page you are looking for does not exist or may have been moved.
          </p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;