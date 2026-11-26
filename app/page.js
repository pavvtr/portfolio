import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import Button from "@/components/Button";
import ProjectCard from "@/components/ProjectCard";
import { profile, projects } from "@/data/portfolio";

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="hero container fade-in">
        <p className="eyebrow">Hi, I&apos;m</p>
        <h1 className="hero-title">{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-text muted">{profile.tagline}</p>
        <p className="hero-text muted">{profile.summary}</p>

        <div className="hero-actions">
          <Button href="/projects">
            View projects <ArrowRight size={16} />
          </Button>
          <Button href="/contact" variant="outline">
            Contact me
          </Button>
          <Button href={profile.resumeUrl} variant="ghost" external>
            <Download size={16} /> Resume
          </Button>
        </div>

        <div className="socials hero-socials">
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Featured projects</h2>
          <Button href="/projects" variant="ghost">
            All projects <ArrowRight size={16} />
          </Button>
        </div>
        <div className="grid grid-3">
          {featured.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>
    </>
  );
}
