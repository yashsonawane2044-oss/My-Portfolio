import React, { useEffect, useState } from "react";
import "./About.css";

const defaultAbout = {
  introduction:
    "I am passionate about technology, Artificial Intelligence and web development. I enjoy learning new skills and building useful digital solutions.",
  interests: "Artificial Intelligence, Web Development, Programming",
  goals:
    "To develop my technical skills, work on real-world projects and grow as an AI Engineer and Web Developer."
};

const emptyEducation = {
  qualification: "",
  institution: "",
  period: "",
  percentage: "",
  details: ""
};

const emptyCertificate = {
  title: "",
  issuer: "",
  year: "",
  link: ""
};

function About() {
  const [about, setAbout] = useState(defaultAbout);
  const [education, setEducation] = useState([]);
  const [certifications, setCertifications] = useState([]);

  const [aboutEditing, setAboutEditing] = useState(false);
  const [educationFormOpen, setEducationFormOpen] = useState(false);
  const [certificateFormOpen, setCertificateFormOpen] = useState(false);

  const [educationEditingId, setEducationEditingId] = useState(null);
  const [certificateEditingId, setCertificateEditingId] = useState(null);

  const [educationForm, setEducationForm] = useState(emptyEducation);
  const [certificateForm, setCertificateForm] = useState(emptyCertificate);

  useEffect(() => {
    try {
      const savedAbout = localStorage.getItem("portfolioAbout");
      const savedEducation = localStorage.getItem("portfolioAboutEducation");
      const savedCertificates = localStorage.getItem("portfolioCertifications");

      if (savedAbout) {
        const parsed = JSON.parse(savedAbout);

        setAbout(previous => ({
          ...previous,
          ...(typeof parsed === "object" && parsed !== null ? parsed : {})
        }));
      }

      if (savedEducation) {
        const parsed = JSON.parse(savedEducation);
        if (Array.isArray(parsed)) setEducation(parsed);
      }

      if (savedCertificates) {
        const parsed = JSON.parse(savedCertificates);
        if (Array.isArray(parsed)) setCertifications(parsed);
      }
    } catch {
      console.error("Could not load saved About page information.");
    }
  }, []);

  function saveAbout(event) {
    event.preventDefault();
    localStorage.setItem("portfolioAbout", JSON.stringify(about));
    setAboutEditing(false);
  }

  function updateAbout(event) {
    const { name, value } = event.target;
    setAbout(previous => ({ ...previous, [name]: value }));
  }

  function saveEducation(event) {
    event.preventDefault();

    if (educationEditingId !== null) {
      const updated = education.map(item =>
        item.id === educationEditingId
          ? { ...educationForm, id: educationEditingId }
          : item
      );
      setEducation(updated);
      localStorage.setItem("portfolioAboutEducation", JSON.stringify(updated));
    } else {
      const updated = [...education, { ...educationForm, id: Date.now() }];
      setEducation(updated);
      localStorage.setItem("portfolioAboutEducation", JSON.stringify(updated));
    }

    setEducationForm(emptyEducation);
    setEducationEditingId(null);
    setEducationFormOpen(false);
  }

  function editEducation(item) {
    setEducationForm({
      qualification: item.qualification || "",
      institution: item.institution || "",
      period: item.period || "",
      percentage: item.percentage || "",
      details: item.details || ""
    });
    setEducationEditingId(item.id);
    setEducationFormOpen(true);
  }

  function deleteEducation(id) {
    if (!window.confirm("Delete this education entry?")) return;

    const updated = education.filter(item => item.id !== id);
    setEducation(updated);
    localStorage.setItem("portfolioAboutEducation", JSON.stringify(updated));
  }

  function saveCertificate(event) {
    event.preventDefault();

    if (certificateEditingId !== null) {
      const updated = certifications.map(item =>
        item.id === certificateEditingId
          ? { ...certificateForm, id: certificateEditingId }
          : item
      );
      setCertifications(updated);
      localStorage.setItem("portfolioCertifications", JSON.stringify(updated));
    } else {
      const updated = [
        ...certifications,
        { ...certificateForm, id: Date.now() }
      ];
      setCertifications(updated);
      localStorage.setItem("portfolioCertifications", JSON.stringify(updated));
    }

    setCertificateForm(emptyCertificate);
    setCertificateEditingId(null);
    setCertificateFormOpen(false);
  }

  function editCertificate(item) {
    setCertificateForm({
      title: item.title || "",
      issuer: item.issuer || "",
      year: item.year || "",
      link: item.link || ""
    });
    setCertificateEditingId(item.id);
    setCertificateFormOpen(true);
  }

  function deleteCertificate(id) {
    if (!window.confirm("Delete this certification?")) return;

    const updated = certifications.filter(item => item.id !== id);
    setCertifications(updated);
    localStorage.setItem("portfolioCertifications", JSON.stringify(updated));
  }

  return (
    <div className="about-page">
      <nav className="about-navbar">
        <a href="/" className="about-logo">My Portfolio</a>

        <div className="about-nav-links">
          <a href="/">Home</a>
          <a href="/about" className="about-active-link">About</a>
          <a href="/skills">Skills</a>
          <a href="/projects">Projects</a>
          <a href="/experience">Experience</a>
          <a href="/contact">Contact</a>
        </div>
      </nav>

      <main className="about-main">
        <section className="about-hero">
          <p className="about-eyebrow">GET TO KNOW ME</p>
          <h1>About <span>Me</span></h1>
          <p className="about-lead">
            My background, education and the journey behind my work.
          </p>
        </section>

        <section className="about-card about-introduction">
          <div className="about-section-heading">
            <div>
              <p className="about-eyebrow">MY STORY</p>
              <h2>Who I Am</h2>
            </div>
            <button
              className="about-action-btn"
              onClick={() => setAboutEditing(!aboutEditing)}
            >
              {aboutEditing ? "Close Editor" : "Edit About"}
            </button>
          </div>

          {aboutEditing ? (
            <form className="about-form" onSubmit={saveAbout}>
              <label>
                Introduction
                <textarea
                  name="introduction"
                  rows="4"
                  value={about.introduction}
                  onChange={updateAbout}
                />
              </label>

              <label>
                Interests
                <input
                  name="interests"
                  value={about.interests}
                  onChange={updateAbout}
                />
              </label>

              <label>
                Career Goals
                <textarea
                  name="goals"
                  rows="3"
                  value={about.goals}
                  onChange={updateAbout}
                />
              </label>

              <button className="about-action-btn" type="submit">
                Save About Information
              </button>
            </form>
          ) : (
            <div className="about-story-content">
              <p>{about.introduction}</p>
              <div className="about-detail-block">
                <h3>My Interests</h3>
                <p>{about.interests}</p>
              </div>
              <div className="about-detail-block">
                <h3>My Career Goals</h3>
                <p>{about.goals}</p>
              </div>
            </div>
          )}
        </section>

        <section className="about-section" id="education">
          <div className="about-section-heading">
            <div>
              <p className="about-eyebrow">ACADEMIC BACKGROUND</p>
              <h2>My Education</h2>
              <p className="about-section-description">
                My academic journey and educational qualifications.
              </p>
            </div>

            <button
              className="about-action-btn"
              onClick={() => {
                setEducationForm(emptyEducation);
                setEducationEditingId(null);
                setEducationFormOpen(!educationFormOpen);
              }}
            >
              + Add Education
            </button>
          </div>

          {educationFormOpen && (
            <form className="about-form about-entry-form" onSubmit={saveEducation}>
              <h3>{educationEditingId !== null ? "Edit Education" : "Add Education"}</h3>

              <label>
                Degree / Qualification *
                <input
                  required
                  value={educationForm.qualification}
                  onChange={event => setEducationForm({
                    ...educationForm,
                    qualification: event.target.value
                  })}
                  placeholder="e.g. B.Tech in Computer Science"
                />
              </label>

              <label>
                College / Institution *
                <input
                  required
                  value={educationForm.institution}
                  onChange={event => setEducationForm({
                    ...educationForm,
                    institution: event.target.value
                  })}
                  placeholder="College or university name"
                />
              </label>

              <label>
                Study Period
                <input
                  value={educationForm.period}
                  onChange={event => setEducationForm({
                    ...educationForm,
                    period: event.target.value
                  })}
                  placeholder="e.g. 2024 - 2027"
                />
              </label>
              <label>
                Percentage / CGPA
                <input
                  type="text"
                  value={educationForm.percentage}
                  onChange={event => setEducationForm({
                    ...educationForm,
                    percentage: event.target.value
                  })}
                  placeholder="e.g. 75% or 8.5 CGPA"
                />
              </label>


              <label>
                Additional Details
                <textarea
                  rows="3"
                  value={educationForm.details}
                  onChange={event => setEducationForm({
                    ...educationForm,
                    details: event.target.value
                  })}
                  placeholder="Specialization, achievements or relevant details"
                />
              </label>

              <div className="about-form-actions">
                <button className="about-action-btn" type="submit">
                  Save Education
                </button>
                <button
                  className="about-cancel-btn"
                  type="button"
                  onClick={() => {
                    setEducationFormOpen(false);
                    setEducationEditingId(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {education.length > 0 ? (
            <div className="education-list">
              {education.map(item => (
                <article className="education-card" key={item.id}>
                  <div className="education-marker"></div>
                  <div className="education-card-content">
                    <span className="education-period">{item.period || "Education"}</span>
                    <h3>{item.qualification}</h3>
                    <h4>{item.institution}</h4>
                                        {item.percentage && (
                      <p>
                        <strong>
                          {String(item.percentage).includes("%") ? "Percentage:" : "CGPA:"}
                        </strong>{" "}
                        {String(item.percentage).replace(/%|CGPA/gi, "").trim()}
                        {String(item.percentage).includes("%") ? "%" : ""}
                      </p>
                    )}
                    {item.details && <p>{item.details}</p>}
                    <div className="about-card-actions">
                      <button onClick={() => editEducation(item)}>Edit</button>
                      <button onClick={() => deleteEducation(item.id)}>Delete</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="about-empty-state">
              <h3>Your education journey starts here</h3>
              <p>Add your degree, college and study period to show your academic background.</p>
            </div>
          )}
        </section>

        <section className="about-section" id="certifications">
          <div className="about-section-heading">
            <div>
              <p className="about-eyebrow">LEARNING AND ACHIEVEMENTS</p>
              <h2>Certifications</h2>
              <p className="about-section-description">
                Courses, professional training and certificates I have earned.
              </p>
            </div>

            <button
              className="about-action-btn"
              onClick={() => {
                setCertificateForm(emptyCertificate);
                setCertificateEditingId(null);
                setCertificateFormOpen(!certificateFormOpen);
              }}
            >
              + Add Certificate
            </button>
          </div>

          {certificateFormOpen && (
            <form className="about-form about-entry-form" onSubmit={saveCertificate}>
              <h3>{certificateEditingId !== null ? "Edit Certificate" : "Add Certificate"}</h3>

              <label>
                Certificate Name *
                <input
                  required
                  value={certificateForm.title}
                  onChange={event => setCertificateForm({
                    ...certificateForm,
                    title: event.target.value
                  })}
                  placeholder="e.g. Python Programming"
                />
              </label>

              <label>
                Issuing Organization *
                <input
                  required
                  value={certificateForm.issuer}
                  onChange={event => setCertificateForm({
                    ...certificateForm,
                    issuer: event.target.value
                  })}
                  placeholder="e.g. Coursera, Google, Microsoft"
                />
              </label>

              <label>
                Year
                <input
                  value={certificateForm.year}
                  onChange={event => setCertificateForm({
                    ...certificateForm,
                    year: event.target.value
                  })}
                  placeholder="e.g. 2026"
                />
              </label>

              <label>
                Certificate URL (optional)
                <input
                  type="url"
                  value={certificateForm.link}
                  onChange={event => setCertificateForm({
                    ...certificateForm,
                    link: event.target.value
                  })}
                  placeholder="https://..."
                />
              </label>

              <div className="about-form-actions">
                <button className="about-action-btn" type="submit">
                  Save Certificate
                </button>
                <button
                  className="about-cancel-btn"
                  type="button"
                  onClick={() => {
                    setCertificateFormOpen(false);
                    setCertificateEditingId(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {certifications.length > 0 ? (
            <div className="certification-grid">
              {certifications.map(item => (
                <article className="certification-card" key={item.id}>
                  <div className="certificate-symbol">CERTIFICATE</div>
                  <h3>{item.title}</h3>
                  <p className="certificate-issuer">{item.issuer}</p>
                  {item.year && <p className="certificate-year">{item.year}</p>}

                  {item.link && (
                    <a
                      className="certificate-view-link"
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Certificate ↗
                    </a>
                  )}

                  <div className="about-card-actions">
                    <button onClick={() => editCertificate(item)}>Edit</button>
                    <button onClick={() => deleteCertificate(item.id)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="about-empty-state">
              <h3>Showcase your achievements</h3>
              <p>Add certificates from courses, training programs and professional learning.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default About;


