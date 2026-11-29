import React, { useState, useEffect } from "react";
const API_URL = "http://127.0.0.1:5000/api";
import "./Home.css";

const defaultProfile = {
  name: "Yash Sopan Sonawane",
  role: "AI Engineer",
  introduction:
    "I am passionate about Artificial Intelligence, web development and building smart digital solutions. I enjoy learning new technologies and turning creative ideas into useful applications.",
  photo: "/images/yashsonawane.png"
};

function Home() {
  const [profile, setProfile] = useState(defaultProfile);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolioProfile");
      if (saved) {
        const parsed = JSON.parse(saved);
        setProfile({ ...defaultProfile, ...parsed });
      }
    } catch {
      setProfile(defaultProfile);
    }
  }, []);

  function updateProfile(event) {
    const { name, value } = event.target;
    setProfile(previous => ({ ...previous, [name]: value }));
  }

  async function saveProfile(event) {
    event.preventDefault();

    try {
      const response = await fetch(`${API_URL}/portfolio/portfolioProfile`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: profile })
      });

      if (!response.ok) {
        throw new Error("SQLite could not save the profile.");
      }

      localStorage.setItem("portfolioProfile", JSON.stringify(profile));
      setEditing(false);
      alert("Profile saved successfully to SQLite.");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="home-page">
      <nav className="navbar">
        <h2 className="logo">My Portfolio</h2>

        <div className="nav-links">
          <a className="active-link" href="/">Home</a>
          <a href="/about">About</a>
          <a href="/skills">Skills</a>
          <a href="/projects">Projects</a>
          <a href="/experience">Experience</a>
          <a href="/contact">Contact</a>
        </div>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <p className="welcome-text">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hello, I'm <span>{profile.name}</span>
          </h1>

          <h2 className="hero-role">{profile.role}</h2>

          <p className="description">{profile.introduction}</p>



          <div className="social-buttons">
            <a
              href="https://www.linkedin.com/in/yash-sonawane-b42204372"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn linkedin-btn"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/yashsonawane2044-oss"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn github-btn"
            >
              GitHub
            </a>
          </div>

          <div className="resume-button-container">
            <a
              href="/files/Yash-Sopan-Sonawane-Resume.pdf"
              download="Yash-Sopan-Sonawane-Resume.pdf"
              className="resume-btn"
            >
              Download My Resume
            </a>
          </div>

          <div className="hero-buttons">
            <a href="/projects" className="primary-btn">
              View My Work
            </a>

            <a href="/contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <button
            className="edit-btn"
            onClick={() => setEditing(!editing)}
          >
            {editing ? "Close Editor" : "Edit Home Information"}
          </button>

          {editing && (
            <form className="profile-editor" onSubmit={saveProfile}>
              <h3>Edit Home Information</h3>

              <label>Your Name</label>
              <input name="name" value={profile.name} onChange={updateProfile} />

              <label>Professional Title</label>
              <input name="role" value={profile.role} onChange={updateProfile} />

              <label>Introduction</label>
              <textarea
                name="introduction"
                value={profile.introduction}
                onChange={updateProfile}
              />

              <button type="submit" className="primary-btn">
                Save Changes
              </button>
            </form>
          )}
        </div>

        <div className="hero-image">
          <div className="photo-background">
            <img
              src="/images/yashsonawane.png"
              alt="Yash Sopan Sonawane"
              className="profile-photo"
            />
          </div>
          
        </div>
      </main>

      
    </div>
  );
}

export default Home;








