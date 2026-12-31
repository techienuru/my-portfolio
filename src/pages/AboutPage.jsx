import { motion, useReducedMotion } from "framer-motion";
import portfolio from "../data/portfolio.json";
import modeCopy from "../data/modeCopy.js";
import { useMode } from "../components/ThemeProvider.jsx";

export default function AboutPage() {
  const { mode } = useMode();
  const { profile, journey } = portfolio;
  const shouldReduceMotion = useReducedMotion();
  const copy = modeCopy[mode];

  return (
    <main className="about-page">
      <section className="about-section section-wrap" aria-labelledby="about-title">
        <img className="profile-photo" src={profile.photo} alt={`${profile.name}, also known as ${profile.handle}`} />
        <div className="about-copy">
          <p className="eyebrow">A little about me</p>
          <h1 id="about-title">Good work starts with understanding people.</h1>
          <p>{copy.about}</p>
          <p className="fun-fact"><strong>Family fun fact:</strong> {profile.familyFunFact}</p>
          <div className="highlight-grid">
            <div><strong>70%</strong><span>better understanding of AI-generated pages</span></div>
            <div><strong>10+ hrs</strong><span>manual triage saved each week by an automation project</span></div>
            <div><strong>90%</strong><span>fewer inventory data-entry errors</span></div>
          </div>
        </div>
      </section>

      <section className="section-wrap content-section journey-section" aria-labelledby="journey-title">
        <div className="section-heading">
          <p className="eyebrow">The path so far</p>
          <h2 id="journey-title">My tech journey</h2>
          <p className="section-intro">From finding web development during school to building products and workflows with teams.</p>
        </div>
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
    </main>
  );
}
