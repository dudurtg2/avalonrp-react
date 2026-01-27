import { useState } from "react"; 
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png"; 
import DiscordIcon from "./DiscordIcon";
import PlayButton from "./PlayButton";
import "../assets/Navbar.css";

function NavItem({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick} 
      className={({ isActive }) =>
        "nav-link" + (isActive ? " nav-link--active" : "")
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); 

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">

        {/* LOGO aqui se tiver... */}

        {/* 1. BOTÃO PLAY DO MOBILE (Visível só no celular, fora do menu) */}
        <div className="mobile-play-btn">
          <PlayButton />
        </div>

        {/* 2. ÍCONE HAMBÚRGUER (Abre/Fecha Menu) */}
        <button
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Abrir menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* 3. MENU DROPDOWN */}
        <div className={`nav-menu-wrapper ${isOpen ? "active" : ""}`}>

          <nav className="nav-links" aria-label="Navegação principal">
            <NavItem to="/" onClick={() => setIsOpen(false)}>INÍCIO</NavItem>
            <NavItem to="/guias" onClick={() => setIsOpen(false)}>GUIAS</NavItem>
            <NavItem to="/postagens" onClick={() => setIsOpen(false)}>POSTAGENS</NavItem>
          </nav>

          <nav className="nav-actions" aria-label="Ações">
            <a
              href="https://discord.avalonrp.com.br"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discord"
              className="nav-icon-link"
            >
              <DiscordIcon style={{ width: '28px', height: '28px' }} />
            </a>
            
            {/* 4. BOTÃO PLAY DO DESKTOP (Este vai sumir no mobile via CSS) */}
            <div className="play-btn-wrapper desktop-only"> 
              <PlayButton />
            </div>
          </nav>
        </div>

      </div>
    </header>
  );
}