import { useState } from "react";
import { Link } from "react-router";
import portfolio from "../data/portfolio.json";
import { trackEvent } from "../lib/analytics.js";

const cvFiles = {
  Frontend: "/cv/resume-frontend.pdf",
  Automation: "/cv/resume-ai-workflow-automation.pdf",
  Fullstack: "/cv/resume-fullstack-developer.pdf",
};

export default function InteractiveResume() {
  const [role, setRole] = useState("Frontend");
  const selection = portfolio.resumeProfiles[role];
  const experience = portfolio.experience.filter((item) => selection.experience.includes(item.company));
  const projects = portfolio.projects.filter((item) => selection.projects.includes(item.slug));
  const certifications = portfolio.certifications.filter((item) => selection.certifications.includes(item.name));

  return (
    <section className="section-wrap content-section resume-section" id="resume" aria-labelledby="resume-title">
      <div className="section-heading">
        <p className="eyebrow">A focused view of my work</p>
        <h2 id="resume-title">Choose the experience you want to see</h2>
        <p className="section-intro">Pick a role to see the related experience, projects, skills, and certificates.</p>
      </div>
      <div className="project-filters" role="group" aria-label="Choose resume focus">
        {Object.keys(cvFiles).map((option) => (
          <button type="button" key={option} aria-pressed={role === option} onClick={() => setRole(option)}>{option}</button>
        ))}
      </div>
      <div className="resume-content" aria-live="polite">
        <div className="resume-column">
          <h3>Relevant experience</h3>
          {experience.map((item) => (
            <article className="resume-card" key={item.company}>
              <p className="resume-meta">{item.period} · {item.location}</p>
              <h4>{item.role}</h4>
              <p className="resume-company">{item.company}</p>
              <ul>{item.highlights.slice(0, 3).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="resume-column">
          <h3>Related projects</h3>
          <ul className="resume-project-list">
            {projects.map((item) => <li key={item.slug}><Link to={`/projects/${item.slug}`}>{item.title}</Link><span>{item.summary}</span></li>)}
          </ul>
          <h3>Skills</h3>
          <ul className="tool-list resume-skills">{selection.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          <h3>Certifications</h3>
          <ul className="resume-certifications">{certifications.map((item) => <li key={item.name}><strong>{item.name}</strong><span>{item.issuer} · {item.date}</span></li>)}</ul>
        </div>
      </div>
      <a className="button button-primary resume-download" href={cvFiles[role]} download onClick={() => void trackEvent("cv_download", { cv_type: role.toLowerCase() })}>
        Download {role} CV
      </a>
    </section>
  );
}
