import { Link, Route, Routes } from "react-router";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./components/ThemeProvider.jsx";
import portfolio from "./data/portfolio.json";
import HomePage from "./pages/HomePage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function Layout() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="Techienuru home">Techienuru<span>.</span></Link>
        <nav aria-label="Main navigation">
          <Link to="/#projects">Projects</Link>
          <a href={`mailto:${portfolio.profile.email}`}>Contact</a>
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
      <footer className="site-footer">© {new Date().getFullYear()} {portfolio.profile.name}</footer>
    </div>
  );
}

export default function App() {
  return <Layout />;
}
