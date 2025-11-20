import React from "react";

export default function ProjectCard({ project }) {
  return (
    <article className="card">
      <div className="card-body">
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <div className="tags">
          {project.tech.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className="card-actions">
          <a
            className="btn-sm"
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            Live
          </a>
          <a
            className="btn-sm"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              alert("Open source link/demo");
            }}
          >
            Code
          </a>
        </div>
      </div>
    </article>
  );
}
