import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Load notes
  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes"));
    if (storedNotes) setNotes(storedNotes);
  }, []);

  // Save notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add / Update
  const handleAddOrUpdate = () => {
    if (input.trim() === "") return;

    if (editId !== null) {
      const updated = notes.map(note =>
        note.id === editId ? { ...note, text: input } : note
      );
      setNotes(updated);
      setEditId(null);
    } else {
      const newNote = {
        id: Date.now(),
        text: input
      };
      setNotes([...notes, newNote]);
    }

    setInput("");
  };

  // Delete
  const handleDelete = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  // Edit
  const handleEdit = (note) => {
    setInput(note.text);
    setEditId(note.id);
  };

  return (
    <div className="container mt-5">
      
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">Notes App (CRUD)</h2>

        {/* Input Section */}
        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter note..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            className={`btn ${editId ? "btn-warning" : "btn-primary"}`}
            onClick={handleAddOrUpdate}
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* Notes List */}
        <ul className="list-group">
          {notes.length === 0 && (
            <li className="list-group-item text-center text-muted">
              No notes yet
            </li>
          )}

          {notes.map(note => (
            <li
              key={note.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>{note.text}</span>

              <div>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(note)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(note.id)}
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