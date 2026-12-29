import { Link } from "react-router";
import portfolio from "../data/portfolio.json";
import { useMode } from "../components/ThemeProvider.jsx";

const modeCopy = {
  frontend: {
    title: "I build clear, useful web experiences.",
    tagline: "Frontend Developer",
    summary: "I turn complex product needs into approachable interfaces that help people get things done.",
    about: "I’m a Frontend Developer with experience improving ERP, CRM, and subscription products. At Dotmac Technology, I’ve made customer search faster, reduced data entry errors, and helped people understand AI-generated pages.",
    skillGroups: ["Frontend", "Backend", "Databases", "Other"],
    projectTypes: ["Frontend", "Fullstack"],
  },
  automation: {
    title: "I make busy work simpler with automation.",
    tagline: "AI Automation Engineer",
    summary: "I connect tools and build practical workflows that reduce manual work and help teams respond faster.",
    about: "I’m an AI Automation Engineer who builds useful workflows with Make, n8n, Airtable, and connected business tools. My projects include AI-powered support ticket triage, social media alerts, employee leave management, and crypto price monitoring.",
    skillGroups: ["Automation", "Other", "Frontend"],
    projectTypes: ["Automation"],
  },
};

export default function HomePage() {
  const { mode } = useMode();
  const { profile, projects, experience, skills, certifications } = portfolio;
  const copy = modeCopy[mode];
  const featuredProjects = projects.filter((project) => copy.projectTypes.includes(project.type)).slice(0, 4);

  return (
    <main>
      <section className="hero section-wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{copy.tagline} · Abuja, Nigeria</p>
          <h1 id="hero-title">{copy.title}</h1>
          <p className="hero-summary">{copy.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}>Let’s work together</a>
            <a className="button button-secondary" href="#projects">See selected work</a>
          </div>
        </div>
        <div className="hero-note"><span>Currently</span><strong>Building thoughtful digital products and workflows.</strong></div>
      </section>

      <section className="about-section section-wrap" id="about">
        <img className="profile-photo" src={profile.photo} alt={`${profile.name}, also known as ${profile.handle}`} />
        <div className="about-copy">
          <p className="eyebrow">A little about me</p>
          <h2>Good work starts with understanding people.</h2>
          <p>{copy.about}</p>
          <p className="fun-fact"><strong>Family fun fact:</strong> {profile.familyFunFact}</p>
          <div className="highlight-grid">
            <div><strong>70%</strong><span>better understanding of AI-generated pages</span></div>
            <div><strong>10+ hrs</strong><span>manual triage saved each week by an automation project</span></div>
            <div><strong>90%</strong><span>fewer inventory data-entry errors</span></div>
          </div>
        </div>
      </section>

      <section className="section-wrap content-section" id="experience">
        <div className="section-heading"><p className="eyebrow">Experience</p><h2>Where I’ve made a difference</h2></div>
        <div className="experience-list">
          {experience.map((job) => (
            <article className="experience-card" key={`${job.company}-${job.role}`}>
              <div className="experience-top"><div><h3>{job.role}</h3><p>{job.company} · {job.location}</p></div><span>{job.period}</span></div>
              <details><summary>View achievements</summary><ul>{job.highlights.map((item) => <li key={item}>{item}</li>)}</ul></details>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap content-section" id="skills">
        <div className="section-heading"><p className="eyebrow">Skills & learning</p><h2>Tools I work with</h2></div>
        <div className="skills-grid">
          {copy.skillGroups.map((group) => <article className="skill-card" key={group}><h3>{group}</h3><ul className="tool-list">{skills[group].map((skill) => <li key={skill}>{skill}</li>)}</ul></article>)}
        </div>
        <div className="certifications"><h3>Certifications</h3><ul>{certifications.map((cert) => <li key={cert.name}><strong>{cert.name}</strong><span>{cert.issuer} · {cert.date}</span></li>)}</ul></div>
      </section>

      <section className="section-wrap content-section project-preview" id="projects">
        <div className="section-heading"><p className="eyebrow">Selected work · {mode === "frontend" ? "Frontend" : "Automation"}</p><h2>Projects built to be useful</h2></div>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <article className="project-card" key={project.slug}>
              <img src={project.image} alt={`${project.title} project screenshot`} loading="lazy" />
              <div className="project-card-copy"><p className="eyebrow">{project.type}</p><h3>{project.title}</h3><p>{project.summary}</p>
                <Link className="text-link" to={`/projects/${project.slug}`}>View case study <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
