import { Award, BadgeCheck, Trophy } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { achievements } from "@/data/portfolio";

export const metadata = { title: "Achievements" };

const icons = { Certification: BadgeCheck, Hackathon: Trophy, Award: Award };

export default function AchievementsPage() {
  return (
    <div className="container section">
      <PageHeader title="Achievements" subtitle="Certifications, awards and hackathons." />
      <div className="grid grid-3 fade-in">
        {achievements.map((a) => {
          const Icon = icons[a.type] || Award;
          return (
            <article key={a.title} className="card">
              <Icon size={28} className="accent" />
              <span className="chip chip-accent">{a.type}</span>
              <h3>{a.title}</h3>
              <p className="muted">
                {a.issuer} · {a.date}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
