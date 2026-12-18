import { Link } from "react-router";
import { useProfileData } from "../context/profile-context";
import { useActiveSection } from "../hooks/useActiveSection";

const NAV_LINKS = [
  { href: "#about", label: "./about" },
  { href: "#skills", label: "./skills" },
  { href: "#projects", label: "./projects" },
  { href: "#experience", label: "./experience" }
];

const SECTION_IDS = ["about", "skills", "projects", "experience"];

export default function SiteNav() {
  const { identity } = useProfileData();
  const active = useActiveSection(SECTION_IDS);
  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <Link to="#top" className="nav-brand">
          <span className="arrow">❯</span>
          {identity.handle}
        </Link>
        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={
                active === link.href.slice(1) ? "nav-link active" : "nav-link"
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
