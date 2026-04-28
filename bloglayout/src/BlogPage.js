import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const BlogPage = ({ blog, onBack }) => {
  return (
    <div className="bg-light min-vh-100">

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container d-flex justify-content-between">
          <span className="navbar-brand">Blog Details</span>
          <button className="btn btn-outline-light btn-sm" onClick={onBack}>
            Back
          </button>
        </div>
      </nav>

      <div className="container py-5">

        <div className="blog-layout card shadow-sm">

          {/* Header */}
          <div className="bg-dark text-white p-3">
            <h3 className="mb-0">{blog.title}</h3>
          </div>

          {/* Body */}
          <div className="row g-0">

            {/* Sidebar */}
            <div className="col-md-3 bg-light p-3 border-end">
              <h6>Info</h6>
              <p className="small text-muted mb-1">Author: You</p>
              <p className="small text-muted mb-1">Category: General</p>
              <p className="small text-muted">Status: Published</p>
            </div>

            {/* Content */}
            <div className="col-md-9 p-4">
              <p>{blog.content}</p>
            </div>

          </div>

          {/* Footer */}
          <div className="bg-light p-2 text-end small text-muted">
            Detailed blog view
          </div>

        </div>

      </div>
    </div>
  );
};

export default BlogPage;