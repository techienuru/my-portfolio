import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Braces, Code2, Database, GitBranch, KeyRound, Layers, Pause, Play, Server, Smartphone, Sparkles, Workflow } from "lucide-react";
import portfolio from "../data/portfolio.json";
import { useMode } from "../components/ThemeProvider.jsx";
import ContactSection from "../components/ContactSection.jsx";
import { trackEvent } from "../lib/analytics.js";
import modeCopy from "../data/modeCopy.js";

const skillIcons = {
  React: Code2,
  JavaScript: Braces,
  "Tailwind CSS": Layers,
  Bootstrap: Layers,
  HTML: Code2,
  CSS: Layers,
  Shadcn: Layers,
  "Node.js": Server,
  PHP: Code2,
  "Express.js": Server,
  MySQL: Database,
  MongoDB: Database,
  PostgreSQL: Database,
  Make: Workflow,
  n8n: Workflow,
  Zapier: Workflow,
  Airtable: Layers,
  Vapi: Sparkles,
  "REST APIs": Code2,
  JWT: KeyRound,
  Git: GitBranch,
  "AI integrations": Sparkles,
  "Responsive design": Smartphone,
  OOP: Braces,
};

const experienceSpotlights = {
  "Dotmac Technology": {
    value: "40% → 95%",
    label: "daily staff check-ins",
    detail: "Raised check-ins across more than 60 staff with an ERP-to-Subscription endpoint and reminders.",
  },
  "Nigeria Disability Tech Summit": {
    value: "Registration API",
    label: "built for the summit website",
    detail: "Added server-side validation, field-level errors, duplicate prevention, and authorization checks.",
  },
  "HNG Tech": {
    value: "3 products",
    label: "built and shipped in six weeks",
    detail: "Worked across an online shop, a todo app, and a browser game during the internship.",
  },
};

const cvOptions = [
  { label: "Frontend", href: "/cv/resume-frontend.pdf" },
  { label: "Backend", href: "/cv/resume-backend.pdf" },
  { label: "Full Stack", href: "/cv/resume-fullstack-developer.pdf" },
  { label: "AI Automation", href: "/cv/resume-ai-workflow-automation.pdf" },
];

function getCertificatePreviewUrl(url) {
  const fileId = url?.match(/\/file\/d\/([^/]+)/)?.[1];
  return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : null;
}

function getCertificateDateValue(date) {
  const year = Number(date?.match(/\d{4}/)?.[0]);
  if (!year) return Number.NEGATIVE_INFINITY;

  const monthName = date.match(/^[A-Za-z]+/)?.[0]?.toLowerCase();
  const months = { jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4, may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12 };
  return year * 12 + (months[monthName] ?? 0);
}

export default function HomePage() {
  const { mode, setMode } = useMode();
  const { profile, projects, experience, skills, certifications } = portfolio;
  const orderedCertifications = [...certifications].sort((a, b) => getCertificateDateValue(b.date) - getCertificateDateValue(a.date));
  const heroCopy = modeCopy[mode];
  const [projectFilter, setProjectFilter] = useState("All");
  const [techFilters, setTechFilters] = useState([]);
  const [selectedExperienceIndex, setSelectedExperienceIndex] = useState(0);
  const [selectedCertificationName, setSelectedCertificationName] = useState(orderedCertifications[0]?.name);
  const [spotlightPaused, setSpotlightPaused] = useState(false);
  const featuredCertification = orderedCertifications.find((cert) => cert.name === selectedCertificationName) ?? orderedCertifications[0];
  const selectedExperience = experience[selectedExperienceIndex];
  const selectedExperienceSpotlight = experienceSpotlights[selectedExperience.company];
  const shouldReduceMotion = useReducedMotion();
  const techStacks = [...new Set(projects.flatMap((project) => project.tools))].sort((a, b) => a.localeCompare(b));
  useEffect(() => {
    if (spotlightPaused) return undefined;
    const nextMode = mode === "frontend" ? "automation" : "frontend";
    const timeout = window.setTimeout(() => {
      void trackEvent("hire_mode_auto_switch", { mode: nextMode });
      setMode(nextMode);
    }, 7000);
    return () => window.clearTimeout(timeout);
  }, [mode, setMode, spotlightPaused]);
  const projectsForTech = techFilters.length === 0 ? projects : projects.filter((project) => project.tools.some((tool) => techFilters.includes(tool)));
  const visibleProjects = projectFilter === "All" ? projectsForTech : projectsForTech.filter((project) => project.type === projectFilter);

  return (
    <main className="landing-page">
      <section className="hero section-wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="hero-copy-rotation"
              key={mode}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.38, ease: "easeOut" }}
            >
              <p className="eyebrow">{heroCopy.tagline} · Abuja, Nigeria</p>
              <h1 id="hero-title">{heroCopy.title}</h1>
              <p className="hero-summary">{heroCopy.summary}</p>
            </motion.div>
          </AnimatePresence>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Let’s work together</a>
            <details className="cv-download-picker">
              <summary className="button button-secondary">Grab my CV</summary>
              <div className="cv-download-options" role="group" aria-label="Choose a CV to download">
                {cvOptions.map((option) => (
                  <a key={option.label} href={option.href} download>{option.label}</a>
                ))}
              </div>
            </details>
          </div>
        </div>
        <div className="hero-visual">
          <img className="hero-portrait" src={profile.photo} alt={`${profile.name}, also known as ${profile.handle}`} />
          <motion.div
            className="hero-spotlight"
            role="group"
            aria-label="Automatic role spotlight"
            initial={false}
            animate={{ y: mode === "frontend" ? [8, 0] : [-8, 0], opacity: [0.75, 1] }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
          >
            <button
              className="hero-spotlight-toggle"
              type="button"
              aria-label={`${spotlightPaused ? "Resume" : "Pause"} automatic role spotlight`}
              aria-pressed={spotlightPaused}
              onClick={() => setSpotlightPaused((paused) => !paused)}
            >
              <svg className="hero-spotlight-ring" viewBox="0 0 48 48" aria-hidden="true">
                <circle className="hero-spotlight-ring-track" cx="24" cy="24" r="21" />
                <circle
                  key={`${mode}-${spotlightPaused}`}
                  className={`hero-spotlight-ring-progress${spotlightPaused ? " is-paused" : ""}`}
                  cx="24"
                  cy="24"
                  r="21"
                />
              </svg>
              <span className="hero-spotlight-icon">
                {spotlightPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      <section className="section-wrap content-section" id="experience">
        <div className="section-heading"><p className="eyebrow">Experience</p><h2>Where I’ve made a difference</h2></div>
        <div className="experience-showcase">
          <div className="experience-selectors" role="group" aria-label="Choose a role to view its impact">
            {experience.map((job, index) => (
              <button
                className="experience-selector"
                type="button"
                key={`${job.company}-${job.role}`}
                aria-pressed={selectedExperienceIndex === index}
                onClick={() => setSelectedExperienceIndex(index)}
              >
                <strong>{job.company}</strong>
                <span>{job.period}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              className="experience-spotlight"
              key={`${selectedExperience.company}-${selectedExperience.role}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: "easeOut" }}
              aria-live="polite"
            >
              <div className="experience-spotlight-heading">
                <div>
                  <p className="eyebrow">{selectedExperience.company} · {selectedExperience.location}</p>
                  <h3>{selectedExperience.role}</h3>
                </div>
                <span>{selectedExperience.period}</span>
              </div>
              <div className="experience-impact">
                <strong>{selectedExperienceSpotlight.value}</strong>
                <span>{selectedExperienceSpotlight.label}</span>
              </div>
              <p className="experience-impact-detail">{selectedExperienceSpotlight.detail}</p>
              <details className="experience-details">
                <summary>See all achievements</summary>
                <ul>{selectedExperience.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
              </details>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

      <section className="section-wrap content-section" id="skills">
        <div className="section-heading"><p className="eyebrow">Skills & learning</p><h2>Tools I work with</h2></div>
        <div className="skills-grid">
          {Object.keys(skills).map((group) => (
            <article className="skill-card" key={group}>
              <h3>{group}</h3>
              <ul className="skill-tiles">
                {skills[group].map((skill) => {
                  const Icon = skillIcons[skill] ?? Code2;
                  return <li className="skill-tile" key={skill}><Icon size={16} aria-hidden="true" /><span>{skill}</span></li>;
                })}
              </ul>
            </article>
          ))}
        </div>
        <div className="certifications">
          <div className="certifications-heading">
            <p className="eyebrow">Learning & credentials</p>
            <h3>Training that supports my work</h3>
          </div>
          {featuredCertification && (
            <>
              <div className="certificate-featured">
                {getCertificatePreviewUrl(featuredCertification.url) && (
                  <iframe
                    className="certificate-preview"
                    src={getCertificatePreviewUrl(featuredCertification.url)}
                    title={`Preview of ${featuredCertification.name}`}
                    allowFullScreen
                  />
                )}
                <div className="certificate-featured-info">
                  <p className="eyebrow">Selected certificate</p>
                  <h4>{featuredCertification.name}</h4>
                  <p>{featuredCertification.issuer}</p>
                  <p>{featuredCertification.date}</p>
                  {featuredCertification.url && <a className="certificate-link" href={featuredCertification.url} target="_blank" rel="noreferrer">Open certificate ↗</a>}
                </div>
              </div>
              <div className="certificate-choices" role="group" aria-label="Choose a certificate">
                {orderedCertifications.map((cert) => (
                  <div
                    className={`certificate-choice${cert.name === featuredCertification.name ? " is-selected" : ""}`}
                    key={cert.name}
                  >
                    {getCertificatePreviewUrl(cert.url) && (
                      <iframe
                        className="certificate-choice-preview"
                        src={getCertificatePreviewUrl(cert.url)}
                        title={`Thumbnail preview of ${cert.name}`}
                        loading="lazy"
                        tabIndex="-1"
                        aria-hidden="true"
                      />
                    )}
                    <button
                      type="button"
                      aria-label={`${cert.name}, ${cert.date}`}
                      aria-pressed={cert.name === featuredCertification.name}
                      onClick={() => setSelectedCertificationName(cert.name)}
                    >
                      <span>{cert.name}</span>
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="section-wrap content-section project-preview" id="projects">
        <div className="section-heading"><p className="eyebrow">Proof of work</p><h2>Projects built to be useful</h2></div>
        <div className="project-filter-toolbar">
          <div className="project-filters" role="group" aria-label="Filter projects by type">
            {["All", "Frontend", "Automation", "Fullstack"].map((filter) => <button type="button" key={filter} aria-pressed={projectFilter === filter} onClick={() => setProjectFilter(filter)}>{filter}<span>{filter === "All" ? projectsForTech.length : projectsForTech.filter((project) => project.type === filter).length}</span></button>)}
          </div>
          <details className="project-stack-picker">
            <summary>
              <span>Tech stack</span>
              <strong>{techFilters.length ? `${techFilters.length} selected` : "All technologies"}</strong>
            </summary>
            <div className="project-stack-options" role="group" aria-label="Choose one or more tech stacks">
              <button className="project-stack-clear" type="button" onClick={() => setTechFilters([])} disabled={techFilters.length === 0}>Clear selection</button>
              {techStacks.map((tech) => (
                <label key={tech}>
                  <input
                    type="checkbox"
                    checked={techFilters.includes(tech)}
                    onChange={() => setTechFilters((selected) => selected.includes(tech) ? selected.filter((item) => item !== tech) : [...selected, tech])}
                  />
                  <span>{tech}</span>
                </label>
              ))}
            </div>
          </details>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.slug}>
              <img src={project.image} alt={`${project.title} project screenshot`} loading="lazy" />
              <div className="project-card-copy"><p className="eyebrow">{project.type}</p><h3>{project.title}</h3><p>{project.summary}</p>
                {project.tools.length > 0 && <ul className="project-tool-list" aria-label="Tools used">{project.tools.slice(0, 4).map((tool) => <li key={tool}>{tool}</li>)}{project.tools.length > 4 && <li>+{project.tools.length - 4}</li>}</ul>}
                <div className="project-card-links">
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" onClick={() => void trackEvent("project_link_click", { project_slug: project.slug, link_type: "live" })}>Live project ↗</a>}
                  {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer" onClick={() => void trackEvent("project_link_click", { project_slug: project.slug, link_type: "demo" })}>Demo ↗</a>}
                  {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noreferrer" onClick={() => void trackEvent("project_link_click", { project_slug: project.slug, link_type: "source" })}>Source ↗</a>}
                  {project.documentationUrl && <a href={project.documentationUrl} target="_blank" rel="noreferrer" onClick={() => void trackEvent("project_link_click", { project_slug: project.slug, link_type: "documentation" })}>Docs ↗</a>}
                </div>
                <Link className="text-link" to={`/projects/${project.slug}`} onClick={() => void trackEvent("project_click", { project_slug: project.slug, destination: "case_study" })}>View case study <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
        {visibleProjects.length === 0 && <p className="project-empty-state">No projects match these filters.</p>}
      </section>

      <ContactSection />
    </main>
  );
}
