import { Link, useParams } from "react-router";
import portfolio from "../data/portfolio.json";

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

  return (
    <main className="section-wrap case-study">
      <Link className="text-link back-link" to="/">← All projects</Link>
      <p className="eyebrow">{project.type}</p>
      <h1>{project.title}</h1>
      <p className="case-summary">{project.summary}</p>
      {project.impact && <p className="impact-note">{project.impact}</p>}
      <img className="case-image" src={project.image} alt={`${project.title} project preview`} />
      <h2>Tools used</h2>
      <ul className="tool-list">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
      <div className="project-links">
        {project.liveUrl && <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">Visit project ↗</a>}
        {project.demoUrl && <a className="text-link" href={project.demoUrl} target="_blank" rel="noreferrer">View demo ↗</a>}
        {project.repositoryUrl && <a className="text-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">View source ↗</a>}
        {project.documentationUrl && <a className="text-link" href={project.documentationUrl} target="_blank" rel="noreferrer">Read documentation ↗</a>}
      </div>
    </main>
  );
}
