import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import "./App.css";

import Home from "./pages/Home";
import Project from "./pages/Project";
import ProjectDetail from "./pages/ProjectDetail";
import { Analytics } from "@vercel/analytics/react";

function ScrollToSection() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace("#", "");

      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [location]);

  return null;
}

function App() {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <BrowserRouter>
      <ScrollToSection />

      <div className={`portfolio ${theme}-theme`}>
        {/* NAVBAR */}
        <motion.nav
          className="navbar"
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Link to="/" className="logo">
            AZ.
          </Link>

          {/* NAV LINKS */}
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/#about">About</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/#contact">Contact</Link>
          </div>

          {/* THEME TOGGLE */}
          <motion.button
            className="theme-toggle"
            onClick={toggleTheme}
            whileTap={{ scale: 0.8 }}
            aria-label="Change website theme"
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            <motion.span
              key={theme}
              className="theme-icon"
              initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              whileHover={{
                rotate: theme === "dark" ? 45 : -25,
                scale: 1.2,
              }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              {theme === "dark" ? (
                <Sun size={20} strokeWidth={1.8} />
              ) : (
                <Moon size={20} strokeWidth={1.8} />
              )}
            </motion.span>
          </motion.button>
        </motion.nav>

        {/* PAGE ROUTING */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Project />} />
          <Route path="/projects/:projectId" element={<ProjectDetail />} />
        </Routes>
      </div>

      <Analytics />
    </BrowserRouter>
  );
}

export default App;
