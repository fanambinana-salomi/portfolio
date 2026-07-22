import { navLinks } from "../data/cvData";
import { scrollToSection, useActiveSection, useMobileNav } from "../hooks/useAnimations";

export default function Navbar() {
  const { open, toggle, close } = useMobileNav();
  const active = useActiveSection(navLinks.map((l) => l.href));

  const handleNav = (e, href) => {
    e.preventDefault();
    close();
    scrollToSection(href, 72);
  };

  return (
    <nav className="bg-white/80 backdrop-blur border-b border-sky-100 shadow-sm fixed w-full z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a
            href="#accueil"
            onClick={(e) => handleNav(e, "#accueil")}
            className="font-semibold tracking-tight text-gray-900 hover:text-indigo-600 transition-colors"
          >
            Fidinirina
          </a>

          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className={`transition-colors ${
                    active === link.href.slice(1)
                      ? "text-indigo-600 font-semibold"
                      : "text-gray-800 hover:text-indigo-500"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-xl border border-sky-100 bg-white/70 px-3 py-2 text-gray-900 shadow-sm hover:bg-white transition"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={toggle}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="pt-4 pb-2 flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="block rounded-xl px-4 py-2 text-gray-800 hover:bg-indigo-50 hover:text-indigo-700 transition"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
