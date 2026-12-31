import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { motion, useReducedMotion } from "framer-motion";
import portfolio from "../data/portfolio.json";
import { useMode } from "../components/ThemeProvider.jsx";
import ContactSection from "../components/ContactSection.jsx";
import { trackEvent } from "../lib/analytics.js";

const modeCopy = {
  frontend: {
    title: "I build clear, useful web experiences.",
    tagline: "Frontend Developer",
    summary: "I turn complex product needs into approachable interfaces that help people get things done.",
    about: "I’m a Frontend Developer with experience improving ERP, CRM, and subscription products. At Dotmac Technology, I’ve made customer search faster, reduced data entry errors, and helped people understand AI-generated pages.",
    skillGroups: ["Frontend", "Backend", "Databases", "Other"],
  },
  automation: {
    title: "I make busy work simpler with automation.",
    tagline: "AI Automation Engineer",
    summary: "I connect tools and build practical workflows that reduce manual work and help teams respond faster.",
    about: "I’m an AI Automation Engineer who builds useful workflows with Make, n8n, Airtable, and connected business tools. My projects include AI-powered support ticket triage, social media alerts, employee leave management, and crypto price monitoring.",
    skillGroups: ["Automation", "Other", "Frontend"],
  },
};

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
  const { mode } = useMode();
  const { profile, projects, experience, skills, certifications, journey } = portfolio;
  const orderedCertifications = [...certifications].sort((a, b) => getCertificateDateValue(b.date) - getCertificateDateValue(a.date));
  const copy = modeCopy[mode];
  const [projectFilter, setProjectFilter] = useState(mode === "automation" ? "Automation" : "Frontend");
  const certificationTrack = useRef(null);
  const [certificationScroll, setCertificationScroll] = useState({ previous: false, next: true });
  const shouldReduceMotion = useReducedMotion();
  useEffect(() => setProjectFilter(mode === "automation" ? "Automation" : "Frontend"), [mode]);
  useEffect(() => {
    const track = certificationTrack.current;
    if (!track) return undefined;

    const updateScrollButtons = () => {
      setCertificationScroll({
        previous: track.scrollLeft > 1,
        next: track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
      });
    };

    updateScrollButtons();
    track.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      track.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [certifications.length]);

  function scrollCertifications(direction) {
    const track = certificationTrack.current;
    const firstCard = track?.querySelector("li");
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }

  const visibleProjects = projectFilter === "All" ? projects : projects.filter((project) => project.type === projectFilter);

  return (
    <main className="landing-page">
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

      <section className="section-wrap content-section journey-section" id="journey">
        <div className="section-heading"><p className="eyebrow">The path so far</p><h2>My tech journey</h2><p className="section-intro">From finding web development during school to building products and workflows with teams.</p></div>
        <ol className="journey-list">
          {journey.map((milestone, index) => (
            <motion.li
              className="journey-item"
              key={`${milestone.period}-${milestone.title}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
            >
              <span className="journey-marker" aria-hidden="true" />
              <p className="journey-period">{milestone.period}</p>
              <h3>{milestone.title}</h3>
              <p>{milestone.description}</p>
            </motion.li>
          ))}
        </ol>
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
        <div className="certifications">
          <div className="certifications-heading">
            <h3>Certifications</h3>
            <div className="certification-controls" role="group" aria-label="Browse certifications">
              <button type="button" aria-label="Previous certificates" onClick={() => scrollCertifications(-1)} disabled={!certificationScroll.previous}>← Previous</button>
              <button type="button" aria-label="Next certificates" onClick={() => scrollCertifications(1)} disabled={!certificationScroll.next}>Next →</button>
            </div>
          </div>
          <ul ref={certificationTrack} id="certifications-list" tabIndex="0" aria-label="Certifications. Scroll horizontally to view each certificate.">{orderedCertifications.map((cert) => (
            <li key={cert.name}>
              {getCertificatePreviewUrl(cert.url) && (
                <iframe
                  className="certificate-preview"
                  src={getCertificatePreviewUrl(cert.url)}
                  title={`Preview of ${cert.name}`}
                  loading="lazy"
                  allowFullScreen
                />
              )}
              <strong>{cert.name}</strong>
              <span>{cert.issuer} · {cert.date}</span>
              {cert.url && <a className="certificate-link" href={cert.url} target="_blank" rel="noreferrer">Open certificate ↗</a>}
            </li>
          ))}</ul>
        </div>
      </section>

      <section className="section-wrap content-section project-preview" id="projects">
        <div className="section-heading"><p className="eyebrow">Proof of work</p><h2>Projects built to be useful</h2><p className="section-intro">Browse all work or narrow the list by project type.</p></div>
        <div className="project-filters" role="group" aria-label="Filter projects by type">
          {["All", "Frontend", "Automation", "Fullstack"].map((filter) => <button type="button" key={filter} aria-pressed={projectFilter === filter} onClick={() => setProjectFilter(filter)}>{filter}<span>{filter === "All" ? projects.length : projects.filter((project) => project.type === filter).length}</span></button>)}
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
      </section>

      <ContactSection />
    </main>
  );
}
