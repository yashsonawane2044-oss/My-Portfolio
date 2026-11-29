import React, { useEffect, useMemo, useState } from "react";
import "./Projects.css";

const starterProjects = [
  {
    id: 1,
    title: "Personal Portfolio Website",
    category: "Web Development",
    description:
      "A personal portfolio built to showcase my profile, technical skills, projects and professional journey.",
    technologies: "React, JavaScript, HTML, CSS",
    github: "",
    demo: "",
    image: ""
  }
];

function Projects() {
  const [projects, setProjects] = useState(starterProjects);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const emptyProject = {
    title: "",
    category: "Web Development",
    description: "",
    technologies: "",
    github: "",
    demo: "",
    image: ""
  };

  const [form, setForm] = useState(emptyProject);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolioProjects");
      if (saved) setProjects(JSON.parse(saved));
    } catch {
      setProjects(starterProjects);
    }
  }, []);

  function saveProjects(updatedProjects) {
    setProjects(updatedProjects);
    localStorage.setItem("portfolioProjects", JSON.stringify(updatedProjects));
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
  }

  function openAddForm() {
    setEditingId(null);
    setForm(emptyProject);
    setShowForm(true);
  }

  function openEditForm(project) {
    setEditingId(project.id);
    setForm({ ...emptyProject, ...project });
    setShowForm(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim() || !form.description.trim()) return;

    if (editingId !== null) {
      saveProjects(
        projects.map(project =>
          project.id === editingId ? { ...form, id: editingId } : project
        )
      );
    } else {
      saveProjects([
        ...projects,
        { ...form, id: Date.now() }
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyProject);
  }

  function deleteProject(id) {
    if (window.confirm("Are you sure you want to delete this project?")) {
      saveProjects(projects.filter(project => project.id !== id));
    }
  }

  const categories = [
    "All",
    ...new Set(projects.map(project => project.category).filter(Boolean))
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory =
        category === "All" || project.category === category;

      const searchableText = [
        project.title,
        project.description,
        project.technologies,
        project.category
      ].join(" ").toLowerCase();

      return matchesCategory &&
        searchableText.includes(search.toLowerCase());
    });
  }, [projects, category, search]);

  return (
    <div className="projects-page">
      <nav className="projects-navbar">
        <a href="/" className="projects-logo">My Portfolio</a>

        <div className="projects-nav-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/skills">Skills</a>
          <a href="/projects" className="projects-active-link">Projects</a>
          <a href="/experience">Experience</a>
          <a href="/contact">Contact</a>
        </div>
      </nav>

      <main className="projects-main">
        <section className="projects-heading">
          <p className="projects-eyebrow">MY WORK AND CREATIONS</p>
          <h1>Featured <span>Projects</span></h1>
          <p className="projects-intro">
            A collection of projects where I explore ideas, develop skills
            and build useful digital experiences.
          </p>

          <div className="projects-heading-bottom">
            <div>
              <strong>{projects.length.toString().padStart(2, "0")}</strong>
              <span> Projects</span>
            </div>
            <button className="add-project-btn" onClick={openAddForm}>
              + Add New Project
            </button>
          </div>
        </section>

        {showForm && (
          <section className="project-form-panel">
            <div className="project-form-heading">
              <div>
                <p className="projects-eyebrow">PROJECT MANAGER</p>
                <h2>{editingId !== null ? "Edit Project" : "Add New Project"}</h2>
              </div>
              <button
                type="button"
                className="close-form-btn"
                onClick={() => setShowForm(false)}
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSubmit} className="project-form">
              <label>
                Project Name *
                <input
                  name="title"
                  value={form.title}
                  onChange={updateField}
                  placeholder="Enter project name"
                  required
                />
              </label>

              <label>
                Category
                <select name="category" value={form.category} onChange={updateField}>
                  <option>Web Development</option>
                  <option>Artificial Intelligence</option>
                  <option>Machine Learning</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="form-full">
                Description *
                <textarea
                  name="description"
                  value={form.description}
                  onChange={updateField}
                  placeholder="Describe what your project does..."
                  required
                  rows="4"
                />
              </label>

              <label className="form-full">
                Technologies Used
                <input
                  name="technologies"
                  value={form.technologies}
                  onChange={updateField}
                  placeholder="React, Python, JavaScript..."
                />
              </label>

              <label>
                GitHub URL
                <input
                  name="github"
                  value={form.github}
                  onChange={updateField}
                  placeholder="https://github.com/..."
                />
              </label>

              <label>
                Live Demo URL
                <input
                  name="demo"
                  value={form.demo}
                  onChange={updateField}
                  placeholder="https://..."
                />
              </label>

              <label className="form-full">
                Project Image URL (optional)
                <input
                  name="image"
                  value={form.image}
                  onChange={updateField}
                  placeholder="Paste an image URL"
                />
              </label>

              <div className="project-form-actions form-full">
                <button type="submit" className="add-project-btn">
                  {editingId !== null ? "Save Changes" : "Add Project"}
                </button>
                <button
                  type="button"
                  className="cancel-project-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="projects-toolbar">
          <div className="project-filters">
            {categories.map(item => (
              <button
                key={item}
                className={category === item ? "filter-btn selected" : "filter-btn"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <input
            className="project-search"
            type="search"
            placeholder="Search projects..."
            value={search}
            onChange={event => setSearch(event.target.value)}
            aria-label="Search projects"
          />
        </section>

        <section className="projects-grid">
          {filteredProjects.map(project => (
            <article className="premium-project-card" key={project.id}>
              <div className="project-preview">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={event => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="project-placeholder">
                    <span>{project.category}</span>
                    <strong>{project.title}</strong>
                    <p>PROJECT PREVIEW</p>
                  </div>
                )}
                <span className="project-category">{project.category}</span>
              </div>

              <div className="project-card-content">
                <h2>{project.title}</h2>
                <p className="project-description">{project.description}</p>

                <div className="technology-list">
                  {(project.technologies || "")
                    .split(",")
                    .map(item => item.trim())
                    .filter(Boolean)
                    .map((item, index) => (
                      <span key={index}>{item}</span>
                    ))}
                </div>

                <div className="project-card-footer">
                  <div className="project-external-links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        GitHub ↗
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        Live Demo ↗
                      </a>
                    )}
                  </div>

                  <div className="project-management">
                    <button onClick={() => openEditForm(project)}>Edit</button>
                    <button onClick={() => deleteProject(project.id)}>Delete</button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        {filteredProjects.length === 0 && (
          <div className="projects-empty">
            <h2>No projects found</h2>
            <p>Try another search or add a new project to your collection.</p>
            <button className="add-project-btn" onClick={openAddForm}>
              Add Your First Project
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Projects;
