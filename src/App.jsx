import { useEffect } from "react";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Konvo } from "./components/Konvo";
import { Migration } from "./components/Migration";
import { Navbar } from "./components/Navbar";
import { Questions } from "./components/Questions";
import { Workflow } from "./components/Workflow";
import { navItems } from "./data/portfolio";
import { useActiveSection } from "./hooks/useActiveSection";
import { useTheme } from "./hooks/useTheme";
import { trackPageView } from "./utils/analytics";

// "questions" has no nav link, so nothing is highlighted while it is on screen
const sectionIds = ["top", ...navItems.flatMap(({ id }) => (id === "contact" ? ["questions", id] : [id]))];

function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    trackPageView();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Konvo />
        <Migration />
        <Workflow />
        <Experience />
        <Questions />
        <Contact />
      </main>
    </>
  );
}

export default App;
