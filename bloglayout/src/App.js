import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import BlogPage from "./BlogPage";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedBlog, setSelectedBlog] = useState(null);

  // Add blog
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;

    setBlogs([...blogs, { title, content }]);
    setTitle("");
    setContent("");
  };

  // Delete blog
  const handleDelete = (index) => {
    setBlogs(blogs.filter((_, i) => i !== index));
  };

  // Navigate to blog page
  if (selectedBlog !== null) {
    return (
      <BlogPage
        blog={blogs[selectedBlog]}
        onBack={() => setSelectedBlog(null)}
      />
    );
  }

  return (
    <div className="d-flex min-vh-100">

      {/* Sidebar */}
      <div className="bg-dark text-white p-3" style={{ width: "220px" }}>
        <h4 className="mb-4">Dashboard</h4>

        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <span className="nav-link text-white">Home</span>
          </li>
          <li className="nav-item mb-2">
            <span className="nav-link text-white">Blogs</span>
          </li>
          <li className="nav-item mb-2">
            <span className="nav-link text-white">Analytics</span>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 bg-light">

        {/* Top Navbar */}
        <nav className="navbar navbar-light bg-white shadow-sm px-4">
          <span className="navbar-brand mb-0 h5">Blog Manager</span>
        </nav>

        <div className="container py-4">

          {/* Form */}
          <div className="card p-4 shadow-sm mb-4">
            <form onSubmit={handleSubmit}>
              <input
                className="form-control mb-3"
                placeholder="Blog Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                className="form-control mb-3"
                rows="3"
                placeholder="Blog Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />

              <button className="btn btn-primary w-100">
                Add Blog
              </button>
            </form>
          </div>

          {/* Blog List */}
          <div className="row g-4">
            {blogs.length === 0 && (
              <p className="text-center text-muted">No blogs yet</p>
            )}

            {blogs.map((blog, index) => (
              <div className="col-md-4" key={index}>
                <div className="card shadow-sm p-3 h-100">
                  <h5>{blog.title}</h5>
                  <p className="text-muted">
                    {blog.content.substring(0, 80)}...
                  </p>

                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => setSelectedBlog(index)}
                    >
                      View
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;