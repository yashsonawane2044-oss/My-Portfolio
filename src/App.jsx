import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./lib/portfolioStorage";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";

const API_URL = "http://127.0.0.1:5000/api";

const SECTIONS = [
  "portfolioProfile",
  "portfolioAbout",
  "portfolioAboutEducation",
  "portfolioCertifications",
  "portfolioSkills",
  "portfolioProjects",
  "portfolioExperience",
  "portfolioContact"
];

function App() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        const response = await fetch(`${API_URL}/portfolio`);
        if (!response.ok) throw new Error("Could not load SQLite portfolio data.");

        const databaseData = await response.json();

        for (const section of SECTIONS) {
          if (Object.prototype.hasOwnProperty.call(databaseData, section)) {
            localStorage.setItem(section, JSON.stringify(databaseData[section]));
          } else {
            const oldData = localStorage.getItem(section);

            if (oldData !== null) {
              const saveResponse = await fetch(`${API_URL}/portfolio/${section}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content: JSON.parse(oldData) })
              });

              if (!saveResponse.ok) {
                throw new Error(`Could not migrate ${section} to SQLite.`);
              }
            }
          }
        }
      } catch (err) {
        console.error("SQLite initialization failed:", err);
        if (active) setError(err.message);
      } finally {
        if (active) setReady(true);
      }
    }

    initialize();
    return () => { active = false; };
  }, []);

  if (!ready) {
    return <div style={{ padding: 30 }}>Connecting to SQLite...</div>;
  }

  return (
    <BrowserRouter>
      {error && (
        <p style={{ padding: 10, color: "#a00000", textAlign: "center" }}>
          Database sync issue: {error}
        </p>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
