import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    bio: "",
    image: "",
    skills: "",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setProfile({
      name: "",
      email: "",
      phone: "",
      location: "",
      bio: "",
      image: "",
      skills: "",
    });
  };

  const skillList = profile.skills
    ? profile.skills.split(",").map((s) => s.trim())
    : [];

  return (
    <div className="bg-light min-vh-100">

      {/* HEADER */}
      <div className="bg-dark text-white py-3 mb-4">
        <div className="container">
          <h4 className="mb-0">Profile Preview Dashboard</h4>
        </div>
      </div>

      <div className="container">

        <div className="row g-4">

          {/* LEFT - FORM */}
          <div className="col-lg-5">
            <div className="card shadow-sm p-4 h-100">

              <h5 className="mb-3">Edit Profile</h5>

              <input className="form-control mb-2" name="name" placeholder="Full Name" value={profile.name} onChange={handleChange} />
              <input className="form-control mb-2" name="email" placeholder="Email" value={profile.email} onChange={handleChange} />
              <input className="form-control mb-2" name="phone" placeholder="Phone" value={profile.phone} onChange={handleChange} />
              <input className="form-control mb-2" name="location" placeholder="Location" value={profile.location} onChange={handleChange} />
              <input className="form-control mb-2" name="image" placeholder="Image URL" value={profile.image} onChange={handleChange} />
              <input className="form-control mb-2" name="skills" placeholder="Skills (comma separated)" value={profile.skills} onChange={handleChange} />

              <textarea
                className="form-control mb-3"
                name="bio"
                placeholder="Short Bio"
                rows="3"
                value={profile.bio}
                onChange={handleChange}
              />

              <button className="btn btn-outline-danger w-100" onClick={handleReset}>
                Reset
              </button>

            </div>
          </div>

          {/* RIGHT - PREVIEW */}
          <div className="col-lg-7">
            <div className="card shadow-sm p-4 h-100">

              <div className="d-flex align-items-center mb-4">

                <img
                  src={profile.image || "https://via.placeholder.com/120"}
                  alt="profile"
                  className="rounded-circle border me-4"
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                  }}
                />

                <div>
                  <h4 className="mb-1">{profile.name || "Your Name"}</h4>
                  <p className="text-muted mb-1">{profile.location || "Location"}</p>
                  <p className="text-muted mb-0">{profile.email || "Email"}</p>
                </div>

              </div>

              {/* CONTACT */}
              <p className="text-muted mb-3">
                📞 {profile.phone || "Phone number"}
              </p>

              {/* SKILLS */}
              <div className="mb-3">
                <h6>Skills</h6>
                {skillList.length > 0 ? (
                  skillList.map((skill, i) => (
                    <span key={i} className="badge bg-primary me-2 mb-2">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-muted">No skills added</p>
                )}
              </div>

              {/* BIO */}
              <div className="mb-3">
                <h6>About</h6>
                <p>
                  {profile.bio || "Your professional bio will appear here."}
                </p>
              </div>

              {/* STATS */}
              <div className="d-flex gap-5 mt-3">
                <div>
                  <strong>{skillList.length}</strong>
                  <p className="small text-muted mb-0">Skills</p>
                </div>
                <div>
                  <strong>{profile.bio.length}</strong>
                  <p className="small text-muted mb-0">Bio chars</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;