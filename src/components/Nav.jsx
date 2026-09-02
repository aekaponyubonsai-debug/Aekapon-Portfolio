import { NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner nav__inner--right">
        <nav className="nav__links" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => "nav__link" + (isActive ? " is-active" : "")}>Home</NavLink>
          <NavLink to="/works" className={({ isActive }) => "nav__link" + (isActive ? " is-active" : "")}>Work</NavLink>
          <NavLink to="/about" className={({ isActive }) => "nav__link" + (isActive ? " is-active" : "")}>About Me</NavLink>
        </nav>
      </div>
    </header>
  );
}
