import { Github, Linkedin, Mail } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/portfolio";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="container section">
      <PageHeader title="Contact" subtitle="Open to internships, collaborations and hackathon teams." />
      <div className="grid grid-2 fade-in">
        <ContactForm />

        <div className="card">
          <h3>Find me online</h3>
          <ul className="contact-list">
            <li>
              <Mail size={18} />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <Github size={18} />
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </li>
            <li>
              <Linkedin size={18} />
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
