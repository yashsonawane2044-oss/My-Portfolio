import React, { useEffect, useState } from "react";
import "./Skills.css";

const defaultSkills = [
  { id: 1, name: "HTML", category: "Web Development", level: "Intermediate" },
  { id: 2, name: "CSS", category: "Web Development", level: "Intermediate" },
  { id: 3, name: "JavaScript", category: "Programming", level: "Beginner" },
  { id: 4, name: "React", category: "Web Development", level: "Beginner" },
  { id: 5, name: "Python", category: "Programming", level: "Beginner" },
  { id: 6, name: "Artificial Intelligence", category: "AI & Machine Learning", level: "Beginner" },
  { id: 7, name: "Git & GitHub", category: "Tools", level: "Beginner" }
];

const emptySkill = {
  name: "",
  category: "Programming",
  level: "Beginner"
};

function Skills() {
  const [skills, setSkills] = useState(defaultSkills);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptySkill);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolioSkills");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          const normalized = parsed.map((item, index) => ({
            id: item.id ?? Date.now() + index,
            name: item.name ?? item.skill ?? item.title ?? "",
            category: item.category ?? "Programming",
            level: item.level ?? "Beginner"
          })).filter(item => item.name);

          setSkills(normalized);
        }
      }
    } catch {
      setSkills(defaultSkills);
    }
  }, []);

  function saveSkills(updated) {
    setSkills(updated);
    localStorage.setItem("portfolioSkills", JSON.stringify(updated));
  }

  function openAddForm() {
    setEditingId(null);
    setForm(emptySkill);
    setShowForm(true);
  }

  function openEditForm(skill) {
    setEditingId(skill.id);
    setForm({
      name: skill.name,
      category: skill.category,
      level: skill.level
    });
    setShowForm(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim()) return;

    if (editingId !== null) {
      saveSkills(skills.map(item =>
        item.id === editingId ? { ...form, id: editingId } : item
      ));
    } else {
      saveSkills([...skills, { ...form, id: Date.now() }]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptySkill);
  }

  function deleteSkill(id) {
    if (!window.confirm("Are you sure you want to delete this skill?")) return;
    saveSkills(skills.filter(item => item.id !== id));
  }

  const categories = [
    "All",
    ...new Set(skills.map(item => item.category))
  ];

  const filteredSkills = skills.filter(item => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const levelWidth = {
    Beginner: "35%",
    Intermediate: "65%",
    Advanced: "85%",
    Expert: "100%"
  };

  const levelDescription = {
    Beginner: "Learning",
    Intermediate: "Practicing",
    Advanced: "Confident",
    Expert: "Highly proficient"
  };

  return (
    <div className="skills-page">
      <nav className="skills-navbar">
        <a href="/" className="skills-logo">My Portfolio</a>

        <div className="skills-nav-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/skills" className="skills-active-link">Skills</a>
          <a href="/projects">Projects</a>
          <a href="/experience">Experience</a>
          <a href="/contact">Contact</a>
        </div>
      </nav>

      <main className="skills-main">
        <section className="skills-hero">
          <p className="skills-eyebrow">MY TECHNICAL EXPERTISE</p>
          <h1>Skills & <span>Technologies</span></h1>
          <p>
            The technologies and tools I am learning and using to build
            practical digital solutions.
          </p>

          <div className="skills-overview">
            <div className="skills-stat">
              <strong>{skills.length.toString().padStart(2, "0")}</strong>
              <span>Skills</span>
            </div>
            <div className="skills-stat">
              <strong>{categories.length - 1}</strong>
              <span>Categories</span>
            </div>
          </div>
        </section>

        <section className="skills-controls">
          <div className="skills-filters">
            {categories.map(item => (
              <button
                key={item}
                className={category === item ? "skills-filter active" : "skills-filter"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="skills-search"
            placeholder="Search skills..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />

          <button className="skills-add-btn" onClick={openAddForm}>
            + Add Skill
          </button>
        </section>

        {showForm && (
          <section className="skills-form-panel">
            <h2>{editingId !== null ? "Edit Skill" : "Add a New Skill"}</h2>

            <form onSubmit={handleSubmit} className="skills-form">
              <label>
                Skill Name
                <input
                  required
                  value={form.name}
                  onChange={event => setForm({ ...form, name: event.target.value })}
                  placeholder="e.g. Python"
                />
              </label>

              <label>
                Category
                <select
                  value={form.category}
                  onChange={event => setForm({ ...form, category: event.target.value })}
                >
                  <option>Programming</option>
                  <option>Web Development</option>
                  <option>AI & Machine Learning</option>
                  <option>Tools</option>
                  <option>Database</option>
                  <option>Other</option>
                </select>
              </label>

              <label>
                Proficiency
                <select
                  value={form.level}
                  onChange={event => setForm({ ...form, level: event.target.value })}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                  <option>Expert</option>
                </select>
              </label>

              <div className="skills-form-actions">
                <button type="submit" className="skills-add-btn">
                  Save Skill
                </button>
                <button
                  type="button"
                  className="skills-cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="skills-grid">
          {filteredSkills.map((skill, index) => (
            <article className="skill-card" key={skill.id}>
              <div className="skill-card-top">
                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="skill-category-label">{skill.category}</span>
              </div>

              <h2>{skill.name}</h2>
              <p className="skill-level">
                {skill.level} <span>{levelDescription[skill.level]}</span>
              </p>

              <div
                className="skill-progress-track"
                role="img"
                aria-label={`${skill.level} proficiency`}
              >
                <div
                  className="skill-progress-fill"
                  style={{ width: levelWidth[skill.level] || "35%" }}
                />
              </div>

              <div className="skill-card-actions">
                <button onClick={() => openEditForm(skill)}>Edit</button>
                <button onClick={() => deleteSkill(skill.id)}>Delete</button>
              </div>
            </article>
          ))}
        </section>

        {filteredSkills.length === 0 && (
          <div className="skills-empty">
            <h2>No skills found</h2>
            <p>Try a different search or add a new skill.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Skills;
