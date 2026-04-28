import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const glossary = [
    { tag: "<b>", desc: "Bold text", demo: "<b>Bold</b>", category: "Text" },
    { tag: "<i>", desc: "Italic text", demo: "<i>Italic</i>", category: "Text" },
    { tag: "<u>", desc: "Underline text", demo: "<u>Underline</u>", category: "Text" },
    { tag: "<strong>", desc: "Important text", demo: "<strong>Strong</strong>", category: "Text" },
    { tag: "<em>", desc: "Emphasized text", demo: "<em>Emphasis</em>", category: "Text" },

    { tag: "<h1>", desc: "Heading", demo: "<h5>Heading</h5>", category: "Text" },
    { tag: "<p>", desc: "Paragraph", demo: "<p>Paragraph text</p>", category: "Text" },
    { tag: "<br>", desc: "Line break", demo: "Line<br/>Break", category: "Text" },

    { tag: "<a>", desc: "Hyperlink", demo: '<a href="#">Link</a>', category: "Media" },
    { tag: "<img>", desc: "Image", demo: '<img src="https://via.placeholder.com/40" />', category: "Media" },

    { tag: "<ul>", desc: "Unordered list", demo: "<ul><li>Item</li></ul>", category: "List" },
    { tag: "<ol>", desc: "Ordered list", demo: "<ol><li>Item</li></ol>", category: "List" },
    { tag: "<li>", desc: "List item", demo: "<ul><li>Item</li></ul>", category: "List" },

    { tag: "<table>", desc: "Table", demo: "<table border='1'><tr><td>A</td></tr></table>", category: "Table" },
    { tag: "<tr>", desc: "Table row", demo: "<table border='1'><tr><td>Row</td></tr></table>", category: "Table" },
    { tag: "<td>", desc: "Table cell", demo: "<table border='1'><tr><td>Cell</td></tr></table>", category: "Table" },

    { tag: "<form>", desc: "Form", demo: "<form><input placeholder='Input'/></form>", category: "Form" },
    { tag: "<input>", desc: "Input field", demo: "<input placeholder='Type...'/>", category: "Form" },
    { tag: "<button>", desc: "Button", demo: "<button>Click</button>", category: "Form" },
  ];

  // Filter logic
  const filtered = glossary.filter((item) =>
    (category === "All" || item.category === category) &&
    (item.tag.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase()))
  );

  // Copy function
  const copyTag = (tag) => {
    navigator.clipboard.writeText(tag);
    alert("Copied: " + tag);
  };

  return (
    <div className="bg-light min-vh-100 p-4">
      <div className="container">

        <h3 className="text-center mb-4">HTML Digital Glossary</h3>

        {/* Search + Filter */}
        <div className="row mb-4">
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All</option>
              <option>Text</option>
              <option>Media</option>
              <option>List</option>
              <option>Table</option>
              <option>Form</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-bordered table-hover shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>Tag</th>
                <th>Description</th>
                <th>Demo</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item, index) => (
                  <tr key={index}>
                    <td><code>{item.tag}</code></td>
                    <td>{item.desc}</td>

                    <td
                      dangerouslySetInnerHTML={{ __html: item.demo }}
                    ></td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center text-muted">
                    No results found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}

export default App;