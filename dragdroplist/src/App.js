import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [items, setItems] = useState([
    "Learn React",
    "Build Project",
    "Practice DSA",
  ]);

  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [dragIndex, setDragIndex] = useState(null);

  // Add / Update
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (editIndex !== null) {
      const updated = [...items];
      updated[editIndex] = input;
      setItems(updated);
      setEditIndex(null);
    } else {
      setItems([...items, input]);
    }

    setInput("");
  };

  // Edit
  const handleEdit = (index) => {
    setInput(items[index]);
    setEditIndex(index);
  };

  // Delete
  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // Drag Start
  const handleDragStart = (index) => {
    setDragIndex(index);
  };

  // Drag Over
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Drop (Reorder)
  const handleDrop = (index) => {
    const updated = [...items];
    const draggedItem = updated[dragIndex];

    updated.splice(dragIndex, 1);
    updated.splice(index, 0, draggedItem);

    setItems(updated);
    setDragIndex(null);
  };

  return (
    <div className="bg-light min-vh-100 p-4">
      <div className="container">

        <h3 className="text-center mb-4">Drag & Drop List (CRUD)</h3>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card p-3 shadow-sm mb-4">
          <div className="d-flex gap-2">
            <input
              className="form-control"
              placeholder="Enter item..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn btn-primary">
              {editIndex !== null ? "Update" : "Add"}
            </button>
          </div>
        </form>

        {/* List */}
        <ul className="list-group shadow-sm">
          {items.map((item, index) => (
            <li
              key={index}
              className="list-group-item d-flex justify-content-between align-items-center"
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(index)}
              style={{ cursor: "grab" }}
            >
              <span>{item}</span>

              <div>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(index)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default App;