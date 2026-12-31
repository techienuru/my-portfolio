import { Link, Route, Routes, useLocation } from "react-router";
import { useEffect, useState } from "react";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { useTheme } from "./components/ThemeProvider.jsx";
import { trackEvent } from "./lib/analytics.js";
import portfolio from "./data/portfolio.json";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function Layout() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 480);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection(location.pathname === "/about" ? "about" : "");
      return undefined;
    }

    const sections = ["experience", "skills", "projects", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio);
      if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="Techienuru home">Techienuru<span>.</span></Link>
        <nav aria-label="Main navigation">
          <Link to="/about" aria-current={activeSection === "about" ? "page" : undefined}>About</Link>
          <a href="/#experience" aria-current={activeSection === "experience" ? "location" : undefined}>Experience</a>
          <a href="/#skills" aria-current={activeSection === "skills" ? "location" : undefined}>Skills</a>
          <a href="/#projects" aria-current={activeSection === "projects" ? "location" : undefined}>Projects</a>
          <a href="/#contact" aria-current={activeSection === "contact" ? "location" : undefined}>Contact</a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {showBackToTop && (
        <button
          className="back-to-top"
          type="button"
          aria-label="Back to top"
          onClick={() => {
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
          }}
        >
          <ArrowUp size={18} aria-hidden="true" />
          <span>Back to top</span>
        </button>
      )}
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {portfolio.profile.name}</p>
        <div className="footer-socials">{portfolio.profile.socialLinks.map((social) => <a key={social.label} href={social.url} target="_blank" rel="noreferrer" onClick={() => void trackEvent("social_link_click", { social_platform: social.label })}>{social.label}</a>)}</div>
        <a href={`mailto:${portfolio.profile.email}`}>{portfolio.profile.email}</a>
      </footer>
    </div>
  );
}

export default function App() {
  return <Layout />;
}
