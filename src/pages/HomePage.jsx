import { Link } from "react-router";
import portfolio from "../data/portfolio.json";

export default function HomePage() {
  const { profile, projects } = portfolio;

  return (
    <main>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <p className="eyebrow">Frontend Developer · AI Automation Engineer</p>
          <h1>I build useful digital experiences and smarter workflows.</h1>
          <p className="hero-summary">I’m {profile.name}, a developer based in {profile.location}. I turn complex needs into clear interfaces and practical automation.</p>
          <div className="hero-actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}>Contact me</a>
            <a className="button button-secondary" href="#projects">Explore projects</a>
          </div>
        </div>
        <img className="profile-photo" src={profile.photo} alt={`${profile.name}, also known as ${profile.handle}`} />
      </section>

      <section className="section-wrap project-preview" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Projects</h2>
        </div>
        <div className="project-grid">
          {projects.slice(0, 6).map((project) => (
            <article className="project-card" key={project.slug}>
              <img src={project.image} alt="" loading="lazy" />
              <div className="project-card-copy">
                <p className="eyebrow">{project.type}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <Link className="text-link" to={`/projects/${project.slug}`}>View case study <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
