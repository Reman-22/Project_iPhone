import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import './Header.css';

const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/products', label: 'المنتجات' },
  { to: '/about', label: 'من نحن' },
  { to: '/login', label: 'تسجيل الدخول' }
];

export default function Header({ compact = false }) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`site-header ${compact ? 'compact' : ''}`}>
      <div className="page-container site-header__inner glass-card">
        <Link className="site-brand" to="/" onClick={closeMenu}>
          <img
            className="site-brand__logo"
            src="Project_iPhone/images/eb117adfa888f977a9fa9e45d9a590cd.jpg"
            alt="iPhone Mobile"
          />
          <div>
            <strong>iPhone Mobile</strong>
            <span>تجربة تسوق حديثة وسريعة</span>
          </div>
        </Link>

        <button
          className={`menu-toggle ${isOpen ? 'is-open' : ''}`}
          type="button"
          aria-label="فتح القائمة"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-nav ${isOpen ? 'is-open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `site-nav__link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
