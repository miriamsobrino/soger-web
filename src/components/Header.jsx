import { NavLink } from "react-router-dom";
import Monkey from "./Monkey";

const links = [
  { to: "/", label: "Home" },
  { to: "/works", label: "Works" },
  { to: "/about-me", label: "About me" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="grid grid-cols-3 items-center px-8 py-2">
      <h1 className="text-5xl select-none">SOGER</h1>
      <Monkey className="-my-6 justify-self-center pt-3" />
      <nav className="flex justify-self-end gap-6 uppercase ">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              isActive
                ? "underline underline-offset-4 font-bold "
                : "hover:underline hover:underline-offset-4 hover:-translate-y-[2.5px] "
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
