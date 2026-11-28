import { CONTACT_DATA, NAV_LINKS } from '../data/resume';

export function Nav() {
  return (
    <header className="site-nav sticky top-0 z-50 flex items-center justify-between">
      <a href="#top" className="nav-logo">
        {CONTACT_DATA.name}
      </a>
      <nav aria-label="Primary navigation" className="flex items-center gap-6 flex-wrap">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="nav-link">
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
