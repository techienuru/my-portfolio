import { Link, useParams } from "react-router";
import portfolio from "../data/portfolio.json";

function getDrivePreviewUrl(url) {
  const fileId = url?.match(/^https?:\/\/drive\.google\.com\/file\/d\/([^/]+)/)?.[1];
  return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : null;
}

export default function ProjectPage() {
  const { slug } = useParams();
  const project = portfolio.projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="section-wrap message-page">
        <p className="eyebrow">Project not found</p>
        <h1>That project isn’t here.</h1>
        <Link className="text-link" to="/">Return to the home page →</Link>
      </main>
    );
  }

  const demoPreviewUrl = project.type === "Automation" ? getDrivePreviewUrl(project.demoUrl) : null;
  const links = [
    project.liveUrl && { label: "Visit live project", url: project.liveUrl, primary: true },
    project.demoUrl && { label: demoPreviewUrl ? "Open demo in Drive" : "View demo", url: project.demoUrl, primary: !project.liveUrl },
    project.repositoryUrl && { label: "View source code", url: project.repositoryUrl },
    project.documentationUrl && { label: "Read documentation", url: project.documentationUrl },
  ].filter(Boolean);

  return (
    <main className="section-wrap case-study">
      <Link className="case-back text-link" to="/#projects">← Back to projects</Link>

      <header className="case-heading">
        <p className="eyebrow">{project.type} project</p>
        <h1>{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
        {project.impact && <p className="impact-note"><span>Result</span><strong>{project.impact}</strong></p>}
        {links.length > 0 && (
          <div className="case-actions" aria-label="Project links">
            {links.map((link) => <a className={`button ${link.primary ? "button-primary" : "button-secondary"}`} key={link.label} href={link.url} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}
          </div>
        )}
      </header>

      <section className="case-media" aria-label="Project preview">
        <img className="case-image" src={project.image} alt={`${project.title} screenshot`} />
      </section>

      {project.caseStudy && (
        <section className="case-story" aria-labelledby="case-story-title">
          <div className="case-section-heading"><p className="eyebrow">Behind the work</p><h2 id="case-story-title">The project story</h2></div>
          <div className="case-story-grid">
            <article><h3>The challenge</h3><p>{project.caseStudy.challenge}</p></article>
            <article><h3>What I built</h3><p>{project.caseStudy.approach}</p></article>
            <article><h3>The result</h3><p>{project.caseStudy.outcome}</p></article>
          </div>
        </section>
      )}

      {demoPreviewUrl && (
        <section className="demo-embed" aria-labelledby="demo-title">
          <div className="case-section-heading"><p className="eyebrow">See it in action</p><h2 id="demo-title">Workflow demo</h2></div>
          <div className="demo-frame-wrap">
            <iframe src={demoPreviewUrl} title={`${project.title} video demo`} loading="lazy" allow="autoplay" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          </div>
          <p className="demo-fallback">If the preview doesn’t load, <a href={project.demoUrl} target="_blank" rel="noreferrer">open the demo in Google Drive</a>.</p>
        </section>
      )}

      {project.tools.length > 0 && (
        <section className="case-tools" aria-labelledby="tools-title">
          <div className="case-section-heading"><p className="eyebrow">Built with</p><h2 id="tools-title">Tools used</h2></div>
          <ul className="tool-list">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </section>
      )}
    </main>
  );
}
