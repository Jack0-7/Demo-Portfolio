import React, { useState } from "react";
import ProjectCard from "./ProjectCard";

const initialProjects = [
  {
    id: 1,
    title: "Pharmacy Management UI",
    desc: "React-based admin UI for managing medicines, orders & customers.",
    tech: ["React", "Bootstrap", "CSS"],
    link: "#",
  },
  {
    id: 2,
    title: "Airline Reservation Demo",
    desc: "Small demo showing flight search & booking flow (mock).",
    tech: ["React", "LocalStorage"],
    link: "#",
  },
  {
    id: 3,
    title: "Weather Widget",
    desc: "Simple weather lookup using Open-Meteo (mock).",
    tech: ["React", "Fetch API"],
    link: "#",
  },
];

export default function App() {
  const [q, setQ] = useState("");
  const [projects] = useState(initialProjects);
  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q.toLowerCase()) ||
      p.desc.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="app">
      <header className="hero">
        <div>
          <h1>Prem's Mini Portfolio</h1>
          <p>Frontend · Java · Web development — small demos & UI screens</p>
        </div>
        <div className="hero-actions">
          <input
            placeholder="Search projects..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="search"
          />
          <a className="btn" href="#contact">
            Contact
          </a>
        </div>
      </header>

      <main className="container">
        <section className="projects">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
          {filtered.length === 0 && <p className="muted">No projects found.</p>}
        </section>

        <section id="contact" className="contact">
          <h2>Contact</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Demo: message sent!");
            }}
          >
            <input required placeholder="Your name" />
            <input required placeholder="Your email" type="email" />
            <textarea required placeholder="Message (short)"></textarea>
            <button className="btn" type="submit">
              Send
            </button>
          </form>
          <p className="muted">.</p>
        </section>
      </main>

      <footer className="footer">
        <small>Made by Prem • Shareable CodeSandbox demo</small>
      </footer>
    </div>
  );
}
