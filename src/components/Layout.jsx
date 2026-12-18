import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

export function PfwLogo({ inverse = false }) {
  const circleFill = inverse ? "#ffffff" : "#111111";
  const chevronFill = inverse ? "#111111" : "#ffffff";

  return (
    <svg className="h-11 w-11 shrink-0" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill={circleFill} />
      <path d="M50 20 L74 34 L74 43 L50 29 L26 43 L26 34 Z" fill={chevronFill} />
      <path d="M50 36 L74 50 L74 59 L50 45 L26 59 L26 50 Z" fill={chevronFill} />
      <path d="M50 52 L74 66 L74 75 L50 61 L26 75 L26 66 Z" fill={chevronFill} />
    </svg>
  );
}

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact Us" },
];

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-[#111111]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 h-20 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex shrink-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
            <PfwLogo />
            <div className="flex flex-col leading-tight">
              <span className="text-base font-bold tracking-[0.16em] whitespace-nowrap uppercase">PFW</span>
              <span className="text-[10px] tracking-[0.14em] whitespace-nowrap text-neutral-500 uppercase">
                Hardwood Flooring Specialists
              </span>
            </div>
          </Link>

          {/* Desktop Nav (lg+) */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative py-1 text-xs font-medium tracking-[0.12em] whitespace-nowrap uppercase transition-colors ${
                    isActive
                      ? "text-[#111111] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#111111]"
                      : "text-neutral-500 hover:text-[#111111]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/contact"
              className="hidden border border-[#111111] bg-[#111111] px-6 py-3 text-xs font-semibold tracking-[0.12em] whitespace-nowrap text-white uppercase transition hover:bg-neutral-800 lg:inline-flex"
            >
              Free Quote
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-neutral-200 lg:hidden"
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Nav */}
        {menuOpen && (
          <nav className="flex flex-col gap-4 border-b border-neutral-200 bg-white px-6 py-6 lg:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-xs font-semibold tracking-[0.14em] uppercase ${
                    isActive ? "text-[#111111]" : "text-neutral-500"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-neutral-800 bg-[#0e0e0e] pt-16 pb-9 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 border-b border-neutral-800 pb-12 md:grid-cols-4">
            <div className="md:col-span-1">
              <Link to="/" className="mb-4 flex items-center gap-3.5">
                <PfwLogo inverse />
                <div className="flex flex-col leading-tight">
                  <span className="text-base font-bold tracking-[0.16em] text-white uppercase">PFW</span>
                  <span className="text-[10px] tracking-[0.16em] text-neutral-400 uppercase">
                    Hardwood Flooring Specialists
                  </span>
                </div>
              </Link>
              <p className="text-sm leading-relaxed text-neutral-400">
                Bespoke parquet, herringbone, and solid hardwood flooring specialists serving Cardiff, Swansea, Newport, and all of Wales.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-sans text-xs font-semibold tracking-[0.16em] text-neutral-400 uppercase">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm text-neutral-300">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-sans text-xs font-semibold tracking-[0.16em] text-neutral-400 uppercase">
                Services
              </h4>
              <ul className="space-y-2.5 text-sm text-neutral-300">
                <li><Link to="/services" className="hover:text-white">Herringbone &amp; Chevron</Link></li>
                <li><Link to="/services" className="hover:text-white">Engineered Oak</Link></li>
                <li><Link to="/services" className="hover:text-white">Dust-Free Sanding</Link></li>
                <li><Link to="/services" className="hover:text-white">Commercial Fit-Outs</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-sans text-xs font-semibold tracking-[0.16em] text-neutral-400 uppercase">
                Contact
              </h4>
              <ul className="space-y-2.5 text-sm text-neutral-300">
                <li>Cardiff, South Wales, UK</li>
                <li>+44 (0) 29 2000 0000</li>
                <li>info@parquetflooringwales.co.uk</li>
                <li>Mon – Sat: 8:00 AM – 6:00 PM</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-7 text-xs text-neutral-500">
            <span>&copy; 2026 Parquet Flooring Wales (PFW). All rights reserved.</span>
            <span>Black &amp; White Architectural Edition</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
