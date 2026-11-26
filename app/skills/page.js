import PageHeader from "@/components/PageHeader";
import { skills } from "@/data/portfolio";

export const metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <div className="container section">
      <PageHeader title="Skills" subtitle="Technologies and tools I work with." />
      <div className="grid grid-2 fade-in">
        {skills.map((group) => (
          <div key={group.category} className="card">
            <h3>{group.category}</h3>
            <ul className="chips">
              {group.items.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
