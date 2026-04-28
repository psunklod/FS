import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [events, setEvents] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState("");

  const [form, setForm] = useState({
    eventId: "",
    name: "",
    email: "",
    phone: "",
    category: "Student",
  });

  const [eventForm, setEventForm] = useState({
    eventName: "",
  });

  const [message, setMessage] = useState("");
  const [eventMsg, setEventMsg] = useState("");

  // =========================
  // FETCH EVENTS
  // =========================
  const fetchEvents = async () => {
    const res = await fetch("http://localhost:5001/api/events");
    const data = await res.json();
    if (data.success) setEvents(data.data);
  };

  // =========================
  // FETCH ALL PARTICIPANTS (WITH EVENT DATA)
  // =========================
  const fetchParticipants = async () => {
    const res = await fetch("http://localhost:5001/api/participants");
    const data = await res.json();

    if (data.success) {
      setParticipants(data.data);
    }
  };

  useEffect(() => {
    fetchEvents();
    fetchParticipants();
  }, []);

  // =========================
  // HANDLERS
  // =========================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEventChange = (e) => {
    setEventForm({ ...eventForm, [e.target.name]: e.target.value });
  };

  // =========================
  // ADD EVENT
  // =========================
  const handleEventSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5001/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(eventForm),
    });

    const data = await res.json();

    if (data.success) {
      setEventMsg("✅ Event added");
      setEventForm({ eventName: "" });
      fetchEvents();
    } else {
      setEventMsg("❌ " + data.message);
    }
  };

  // =========================
  // REGISTER PARTICIPANT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5001/api/participants", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      setMessage("✅ Registered");
      fetchParticipants(); // 🔥 refresh all
    } else {
      setMessage("❌ " + data.message);
    }
  };

  // =========================
  // FILTER (OPTIONAL)
  // =========================
  const filteredParticipants = selectedEvent
    ? participants.filter((p) => p.event?._id === selectedEvent)
    : participants;

  return (
    <div className="bg-light min-vh-100 p-4">
      <div className="container">

        <h3 className="text-center mb-4">Event System</h3>

        <div className="row g-4">

          {/* LEFT */}
          <div className="col-md-4">

            {/* ADD EVENT */}
            <div className="card p-3 mb-3">
              <h5>Add Event</h5>
              <form onSubmit={handleEventSubmit}>
                <input
                  className="form-control mb-2"
                  placeholder="Event Name"
                  value={eventForm.eventName}
                  onChange={(e) =>
                    setEventForm({ eventName: e.target.value })
                  }
                />
                <button className="btn btn-primary w-100">Add</button>
              </form>
              {eventMsg && <small>{eventMsg}</small>}
            </div>

            {/* REGISTER */}
            <div className="card p-3">
              <h5>Register</h5>

              <form onSubmit={handleSubmit}>
                <select
                  className="form-select mb-2"
                  name="eventId"
                  onChange={handleChange}
                >
                  <option>Select Event</option>
                  {events.map((e) => (
                    <option key={e._id} value={e._id}>
                      {e.eventName}
                    </option>
                  ))}
                </select>

                <input
                  className="form-control mb-2"
                  name="name"
                  placeholder="Name"
                  onChange={handleChange}
                />

                <input
                  className="form-control mb-2"
                  name="email"
                  placeholder="Email"
                  onChange={handleChange}
                />

                <input
                  className="form-control mb-2"
                  name="phone"
                  placeholder="Phone"
                  onChange={handleChange}
                />

                <button className="btn btn-success w-100">
                  Register
                </button>
              </form>

              {message && <small>{message}</small>}
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-md-8">

            <div className="card p-3">
              <h5>Participants</h5>

              {/* FILTER */}
              <select
                className="form-select mb-3"
                onChange={(e) => setSelectedEvent(e.target.value)}
              >
                <option value="">All Events</option>
                {events.map((e) => (
                  <option key={e._id} value={e._id}>
                    {e.eventName}
                  </option>
                ))}
              </select>

              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Event</th>
                    <th>Location</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredParticipants.map((p) => (
                    <tr key={p._id}>
                      <td>{p.name}</td>
                      <td>{p.email}</td>
                      <td>{p.event?.eventName}</td>
                      <td>{p.event?.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;