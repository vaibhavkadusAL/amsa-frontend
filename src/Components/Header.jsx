import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";
import logoWhite from "../assets/Navbar/logowhite.png";
import logoBlack from "../assets/Navbar/logoblack.png";
import menuIconDefault from "../assets/Background/menu.png";
import menuIconScrolled from "../assets/Background/menu (2).png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const menuItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/services", label: "Services" },
    { path: "/career", label: "Career" },
    { path: "/blog", label: "Blog" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        {/* LOGO */}
        <div className="logo">
          <Link to="/" aria-label="Go to Home">
            <img
              src={scrolled ? logoBlack : logoWhite}
              alt="AMSA Overseas Logo"
              className="logo-img"
            />
          </Link>
        </div>

        {/* MENU ICON - only for mobile, changes on scroll */}
        <img
          src={scrolled ? menuIconDefault : menuIconScrolled}
          alt="Toggle Menu"
          className="menu-icon"
          onClick={toggleMenu}
          role="button"
          tabIndex="0"
          onKeyDown={(e) => { if (e.key === 'Enter') toggleMenu(); }}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        />

        {/* NAV */}
        <nav className={`nav ${menuOpen ? "open" : ""}`} aria-label="Main Navigation">
          <div className="nav-links">
            {menuItems.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                onClick={closeMenu}
                className={location.pathname === path ? "active" : ""}
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
