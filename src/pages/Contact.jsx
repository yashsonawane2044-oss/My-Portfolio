import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Contact.css";

const defaultContact = {
  email: "Add your professional email",
  phone: "Add your phone number",
  location: "Add your location"
};

function Contact() {
  const [contact, setContact] = useState(() => {
    try {
      return { ...defaultContact, ...JSON.parse(localStorage.getItem("portfolioContact") || "{}") };
    } catch {
      return defaultContact;
    }
  });

  const [editingDetails, setEditingDetails] = useState(false);
  const [message, setMessage] = useState({ name: "", email: "", subject: "", text: "" });
  const [notice, setNotice] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    localStorage.setItem("portfolioContact", JSON.stringify(contact));
  }, [contact]);

  function updateContact(event) {
    setContact({ ...contact, [event.target.name]: event.target.value });
  }

  function updateMessage(event) {
    setMessage({ ...message, [event.target.name]: event.target.value });
  }

  async function saveMessage(event) {
    event.preventDefault();

    if (sending) return;

    setSending(true);
    setNotice("Sending message...");

    try {
      const response = await fetch("http://127.0.0.1:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(message)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to save your message.");
      }

      setMessage({ name: "", email: "", subject: "", text: "" });
      setNotice("Message sent successfully and saved to SQLite.");
    } catch (error) {
      setNotice("Message could not be sent: " + error.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="contact-page">
      <nav className="contact-nav">
        <Link to="/" className="contact-brand">My Portfolio</Link>
        <div className="contact-nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/contact" className="active">Contact</Link>
        </div>
      </nav>

      <section className="contact-hero">
        <span className="contact-eyebrow">LET'S CONNECT</span>
        <h1>Contact <span>Me</span></h1>
        <p>Have an opportunity, a project idea, or simply want to connect? I'd be glad to hear from you.</p>
      </section>

      <section className="contact-layout">
        <div className="contact-info-column">
          <span className="contact-small-label">GET IN TOUCH</span>
          <h2>Let's start a conversation.</h2>
          <p className="contact-intro">
            I'm interested in AI engineering, web development, and opportunities to learn and build meaningful projects.
          </p>

          <div className="contact-info-card">
            <span className="contact-info-icon">E</span>
            <div>
              <span>Email</span>
              <p>{contact.email}</p>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-info-icon">P</span>
            <div>
              <span>Phone</span>
              <p>{contact.phone}</p>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-info-icon">L</span>
            <div>
              <span>Location</span>
              <p>{contact.location}</p>
            </div>
          </div>

          <button className="contact-edit-details" onClick={() => setEditingDetails(!editingDetails)}>
            {editingDetails ? "Close Details Editor" : "Edit Contact Details"}
          </button>

          {editingDetails && (
            <div className="contact-details-editor">
              <label>Email
                <input name="email" value={contact.email} onChange={updateContact} />
              </label>
              <label>Phone
                <input name="phone" value={contact.phone} onChange={updateContact} />
              </label>
              <label>Location
                <input name="location" value={contact.location} onChange={updateContact} />
              </label>
              <p>Changes are synchronized with the SQLite database.</p>
            </div>
          )}

          <div className="contact-socials">
            <span>Find me online</span>
            <div>
              <a href="https://www.linkedin.com/in/yash-sonawane-b42204372" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/yashsonawane2044-oss" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <span className="contact-small-label">SEND A MESSAGE</span>
          <h2>Tell me about it.</h2>
          <p className="contact-form-description">Fill in the details below and write your message.</p>

          <form onSubmit={saveMessage}>
            <label>Your Name
              <input name="name" value={message.name} onChange={updateMessage} placeholder="Enter your name" required />
            </label>
            <label>Your Email
              <input type="email" name="email" value={message.email} onChange={updateMessage} placeholder="Enter your email address" required />
            </label>
            <label>Subject
              <input name="subject" value={message.subject} onChange={updateMessage} placeholder="What would you like to discuss?" required />
            </label>
            <label>Your Message
              <textarea name="text" value={message.text} onChange={updateMessage} placeholder="Write your message here..." rows="5" required />
            </label>
            <button type="submit" className="contact-submit-button" disabled={sending}>{sending ? "Sending..." : "Send Message"} <span>→</span></button>
            {notice && <p className="contact-notice" role="status">{notice}</p>}
          </form>
          <p className="contact-storage-note">
            Messages are saved to the portfolio SQLite database.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Contact;



