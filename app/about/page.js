import { GraduationCap, Target, Sparkles } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { about } from "@/data/portfolio";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="container section">
      <PageHeader title="About me" subtitle="A bit about who I am and where I'm headed." />

      <div className="stack fade-in">
        <div className="card">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="grid grid-2">
          <div className="card">
            <h3 className="card-title"><Sparkles size={18} /> Interests</h3>
            <ul className="chips">
              {about.interests.map((i) => (
                <li key={i} className="chip">{i}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3 className="card-title"><Target size={18} /> Career goals</h3>
            <ul className="bullets">
              {about.goals.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title"><GraduationCap size={18} /> Education</h3>
          {about.education.map((e) => (
            <div key={e.title} className="timeline-item">
              <div className="timeline-top">
                <strong>{e.title}</strong>
                <span className="muted">{e.period}</span>
              </div>
              <p className="muted">{e.place}</p>
              <p>{e.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
