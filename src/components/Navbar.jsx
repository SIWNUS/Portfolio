import { useState } from "react";
import { navItems, profile } from "../data/portfolio";
import { trackEvent } from "../utils/analytics";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar({ activeSection, theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  const links = navItems.map((item) => (
    <li key={item.id}>
      <a
        href={`#${item.id}`}
        onClick={() => setIsOpen(false)}
        aria-current={activeSection === item.id ? "true" : undefined}
        className="nav-link block"
      >
        {item.label}
      </a>
    </li>
  ));

  return (
    <header className="sticky top-0 z-50 bg-canvas">
      <nav className="wrap flex min-h-[4rem] items-center justify-between gap-6" aria-label="Main">
        <a href="#top" onClick={() => setIsOpen(false)} className="whitespace-nowrap text-lg font-semibold">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-7 lg:flex">{links}</ul>

        <div className="flex items-center gap-1">
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("Resume View")}
            className="nav-link hidden px-3 sm:block"
          >
            Resume
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="nav-link min-h-[2.75rem] pl-2 lg:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {isOpen && (
        <ul id="mobile-menu" className="wrap space-y-1 border-b border-line pb-5 text-lg lg:hidden">
          {links}
          <li>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="nav-link block">
              Resume (PDF)
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
