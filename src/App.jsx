import { Link, Route, Routes } from "react-router";
import { Moon, Sun } from "lucide-react";
import { useMode, useTheme } from "./components/ThemeProvider.jsx";
import portfolio from "./data/portfolio.json";
import HomePage from "./pages/HomePage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function Layout() {
  const { theme, setTheme } = useTheme();
  const { mode, setMode } = useMode();

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="Techienuru home">Techienuru<span>.</span></Link>
        <nav aria-label="Main navigation">
          <Link to="/#about">About</Link>
          <Link to="/#experience">Experience</Link>
          <Link to="/#skills">Skills</Link>
          <Link to="/#resume">Resume</Link>
          <Link to="/#projects">Projects</Link>
          <a href={`mailto:${portfolio.profile.email}`}>Hire me</a>
          <div className="mode-control" aria-label="Hire Me mode">
            <button type="button" aria-pressed={mode === "frontend"} onClick={() => setMode("frontend")}>Frontend</button>
            <button type="button" aria-pressed={mode === "automation"} onClick={() => setMode("automation")}>Automation</button>
          </div>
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
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {portfolio.profile.name}</p>
        <div className="footer-socials">{portfolio.profile.socialLinks.map((social) => <a key={social.label} href={social.url} target="_blank" rel="noreferrer">{social.label}</a>)}</div>
        <a href={`mailto:${portfolio.profile.email}`}>{portfolio.profile.email}</a>
      </footer>
    </div>
  );
}

export default function App() {
  return <Layout />;
}
