import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo.png";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        "nav-link" + (isActive ? " nav-link--active" : "")
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="Ir para Início">
          <img className="brand-logo" src={logo} alt="" />
          <span className="brand-name">AvalonRP</span>
        </Link>

        <nav className="nav-links" aria-label="Navegação principal">
          <NavItem to="/">Início</NavItem>
          <NavItem to="/receitas">Receitas & Crafting</NavItem>
          <a className="nav-link" href="/#quem-somos">Quem somos</a>
          <a className="nav-link" href="/#sistemas">Sistemas</a>
        </nav>
      </div>
    </header>
  );
}
