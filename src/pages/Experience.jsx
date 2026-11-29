import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Experience.css";

const defaultExperiences = [
  {
    id: 1,
    role: "Web Development Learner",
    organization: "Self Learning",
    duration: "Present",
    description: "Building practical skills in web development through hands-on projects and continuous learning."
  }
];

function Experience() {
  const [experiences, setExperiences] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("portfolioExperience"));
      return Array.isArray(saved) && saved.length ? saved : defaultExperiences;
    } catch {
      return defaultExperiences;
    }
  });

  const [form, setForm] = useState({
    role: "",
    organization: "",
    duration: "",
    description: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    localStorage.setItem("portfolioExperience", JSON.stringify(experiences));
  }, [experiences]);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function saveExperience(event) {
    event.preventDefault();

    if (editingId !== null) {
      setExperiences(items =>
        items.map(item => item.id === editingId ? { ...form, id: editingId } : item)
      );
    } else {
      setExperiences(items => [...items, { ...form, id: Date.now() }]);
    }

    setForm({ role: "", organization: "", duration: "", description: "" });
    setEditingId(null);
    setShowForm(false);
  }

  function editExperience(item) {
    setForm({
      role: item.role || "",
      organization: item.organization || "",
      duration: item.duration || "",
      description: item.description || ""
    });
    setEditingId(item.id);
    setShowForm(true);
  }

  function deleteExperience(id) {
    if (window.confirm("Are you sure you want to delete this experience?")) {
      setExperiences(items => items.filter(item => item.id !== id));
    }
  }

  function cancelForm() {
    setForm({ role: "", organization: "", duration: "", description: "" });
    setEditingId(null);
    setShowForm(false);
  }

  return (
    <main className="experience-page">
      <nav className="experience-nav">
        <Link to="/" className="experience-brand">My Portfolio</Link>
        <div className="experience-nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/experience" className="active">Experience</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      <section className="experience-hero">
        <span className="experience-eyebrow">MY PROFESSIONAL JOURNEY</span>
        <h1>Experience <span>& Growth</span></h1>
        <p>A look at my learning journey, practical work, and the experience I'm building along the way.</p>
      </section>

      <section className="experience-content">
        <div className="experience-heading-row">
          <div>
            <span className="experience-small-label">THE JOURNEY SO FAR</span>
            <h2>My Experience</h2>
          </div>
          <button className="experience-add-button" onClick={() => {
            setForm({ role: "", organization: "", duration: "", description: "" });
            setEditingId(null);
            setShowForm(!showForm);
          }}>
            {showForm ? "Close Form" : "+ Add Experience"}
          </button>
        </div>

        {showForm && (
          <form className="experience-form" onSubmit={saveExperience}>
            <h3>{editingId !== null ? "Edit Experience" : "Add Experience"}</h3>
            <div className="experience-form-grid">
              <label>Role / Position
                <input name="role" value={form.role} onChange={updateField} placeholder="e.g. Web Developer Intern" required />
              </label>
              <label>Company / Organization
                <input name="organization" value={form.organization} onChange={updateField} placeholder="Company or organization" required />
              </label>
              <label className="experience-full-field">Duration
                <input name="duration" value={form.duration} onChange={updateField} placeholder="e.g. June 2025 – Present" required />
              </label>
              <label className="experience-full-field">Description
                <textarea name="description" value={form.description} onChange={updateField} placeholder="Describe your responsibilities, work, or learning..." rows="4" required />
              </label>
            </div>
            <div className="experience-form-actions">
              <button type="submit" className="experience-save-button">Save Experience</button>
              <button type="button" className="experience-cancel-button" onClick={cancelForm}>Cancel</button>
            </div>
          </form>
        )}

        {experiences.length > 0 ? (
          <div className="experience-timeline">
            {experiences.map((item) => (
              <article className="experience-card" key={item.id}>
                <div className="experience-timeline-marker"></div>
                <div className="experience-card-top">
                  <div>
                    <span className="experience-duration">{item.duration}</span>
                    <h3>{item.role || item.title || "Experience"}</h3>
                    <h4>{item.organization || item.company || "Organization"}</h4>
                  </div>
                  <span className="experience-card-symbol">EX</span>
                </div>
                <p>{item.description || item.details || "Experience and professional learning."}</p>
                <div className="experience-card-actions">
                  <button onClick={() => editExperience(item)}>Edit</button>
                  <button onClick={() => deleteExperience(item.id)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="experience-empty">
            <h3>Your journey starts here</h3>
            <p>Add your internship, work experience, training, or practical learning.</p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Experience;

