import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import Monkey from "./Monkey";

const links = [
  { to: "/", label: "Home" },
  { to: "/works", label: "Works" },
  { to: "/about-me", label: "About me" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `${isActive ? "xl:underline xl:underline-offset-4 font-bold" : ""}
     lg:hover:underline lg:hover:underline-offset-4 lg:hover:-translate-y-[2.5px]`;

  return (
    <header className="relative grid grid-cols-2 lg:grid-cols-3 items-center px-5 md:px-8 py-2">
      <h1 className="text-4xl md:text-5xl select-none">
        <Link to="/">SOGER</Link>
      </h1>

      <Monkey className="hidden lg:block -my-6 justify-self-center pt-3" />

      {/* Menú escritorio */}
      <nav className="hidden lg:flex justify-self-end gap-6 uppercase">
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === "/"} className={linkClass}>
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Botón móvil */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        className="lg:hidden justify-self-end text-3xl"
      >
        {menuOpen ? "×" : "☰"}
      </button>

      {/* Menú móvil */}
      <div
        className={`absolute top-full left-0 z-50 w-full overflow-hidden bg-background shadow-md lg:hidden
          transition-[max-height,opacity] duration-500 ease-in-out
          ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"}`}
      >
        <nav className="px-5 py-3">
          <div
            className={`flex flex-col items-end uppercase transition-transform duration-500 ease-out
              ${menuOpen ? "translate-y-0" : "-translate-y-4"}`}
          >
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `${isActive ? "font-bold " : ""}
                   w-full text-right border-b border-text py-4 last:border-b-0`
                }
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
