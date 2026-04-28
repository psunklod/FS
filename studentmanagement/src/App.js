
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const API = "http://localhost:5001/api/students";

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    branch: "",
    email: "",
    phone: "",
    address: "",
  });
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setStudents(data.data || []);
  };


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.rollNo.trim()) newErrors.rollNo = "Roll No is required";
    if (!form.branch.trim()) newErrors.branch = "Branch is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = "Invalid email";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    else if (!/^\d{10}$/.test(form.phone)) newErrors.phone = "Enter 10 digit phone";
    if (!form.address.trim()) newErrors.address = "Address is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const method = editId ? "PUT" : "POST";
    const url = editId ? `${API}/${editId}` : API;

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      const data = await res.json();
      alert(data.message || "Error");
      return;
    }

    setForm({ name: "", rollNo: "", branch: "", email: "", phone: "", address: "" });
    setEditId(null);
    setErrors({});
    fetchStudents();
  };


  const handleEdit = (student) => {
    setForm({
      name: student.name,
      rollNo: student.rollNo,
      branch: student.branch,
      email: student.email,
      phone: student.phone,
      address: student.address,
    });
    setEditId(student._id);
    setErrors({});
  };


  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    await fetch(`${API}/${id}`, { method: "DELETE" });
    fetchStudents();
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Student Management</h2>

      {/* FORM */}
      <div className="card p-4 mb-4 shadow-sm">
        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                name="name"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>
            <div className="col-md-6">
              <label className="form-label">Roll No</label>
              <input
                type="text"
                className={`form-control ${errors.rollNo ? "is-invalid" : ""}`}
                name="rollNo"
                placeholder="e.g. 12345"
                value={form.rollNo}
                onChange={handleChange}
              />
              {errors.rollNo && <div className="invalid-feedback">{errors.rollNo}</div>}
            </div>
            <div className="col-md-6">
              <label className="form-label">Branch</label>
              <input
                type="text"
                className={`form-control ${errors.branch ? "is-invalid" : ""}`}
                name="branch"
                placeholder="e.g. CSE, ECE, MECH"
                value={form.branch}
                onChange={handleChange}
              />
              {errors.branch && <div className="invalid-feedback">{errors.branch}</div>}
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                name="email"
                placeholder="e.g. student@email.com"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                name="phone"
                placeholder="10 digit phone"
                value={form.phone}
                onChange={handleChange}
              />
              {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
            </div>
            <div className="col-md-6">
              <label className="form-label">Address</label>
              <input
                type="text"
                className={`form-control ${errors.address ? "is-invalid" : ""}`}
                name="address"
                placeholder="Enter address"
                value={form.address}
                onChange={handleChange}
              />
              {errors.address && <div className="invalid-feedback">{errors.address}</div>}
            </div>
          </div>
          <div className="d-flex gap-2 mt-4">
            <button className="btn btn-primary flex-grow-1" type="submit">
              {editId ? "Update Student" : "Add Student"}
            </button>
            <button
              className="btn btn-secondary flex-grow-1"
              type="button"
              onClick={() => {
                setForm({ name: "", rollNo: "", branch: "", email: "", phone: "", address: "" });
                setEditId(null);
                setErrors({});
              }}
            >
              Clear
            </button>
          </div>
        </form>
      </div>

      {/* TABLE */}
      <div className="card p-3 shadow-sm">
        <div className="table-responsive">
          <table className="table table-bordered table-striped align-middle mb-0">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Branch</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted">No students found.</td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>{s.rollNo}</td>
                    <td>{s.branch}</td>
                    <td>{s.email}</td>
                    <td>{s.phone}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(s)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(s._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
