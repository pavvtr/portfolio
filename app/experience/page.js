import { Briefcase } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { experience } from "@/data/portfolio";

export const metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <div className="container section">
      <PageHeader title="Experience" subtitle="Internships, work and activities." />
      <div className="stack fade-in">
        {experience.map((e) => (
          <article key={e.role} className="card">
            <div className="timeline-top">
              <h3 className="card-title"><Briefcase size={18} /> {e.role}</h3>
              <span className="muted">{e.period}</span>
            </div>
            <p className="muted">{e.org}</p>
            <ul className="bullets">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
