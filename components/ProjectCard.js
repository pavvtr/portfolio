import { ExternalLink, Github } from "lucide-react";

export default function ProjectCard({ project }) {
  const { title, description, tech, github, demo } = project;
  return (
    <article className="card project-card">
      <h3>{title}</h3>
      <p className="muted">{description}</p>
      <ul className="chips" aria-label="Technologies used">
        {tech.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
      <div className="card-links">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="link-icon">
            <Github size={16} /> Code
          </a>
        )}
        {demo && (
          <a href={demo} target="_blank" rel="noopener noreferrer" className="link-icon">
            <ExternalLink size={16} /> Live demo
          </a>
        )}
      </div>
    </article>
  );
}
