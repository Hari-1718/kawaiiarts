"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/shop', label: 'Shop' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact', mobileOnly: true },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleMenuToggle = () => setMenuOpen((open) => !open);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu();
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  return (
    <nav className="navbar" aria-label="Main Navigation">
      <button
        className={menuOpen ? 'navbar-hamburger open striking' : 'navbar-hamburger striking'}
        onClick={handleMenuToggle}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="navbar-links"
        type="button"
      >
        <span className={menuOpen ? 'bar open' : 'bar'}></span>
        <span className={menuOpen ? 'bar open' : 'bar'}></span>
        <span className={menuOpen ? 'bar open' : 'bar'}></span>
      </button>
      {menuOpen && (
        <button
          className="navbar-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}
      <Link className="navbar-logo" href="/" aria-label="Kawaiiarts home" onClick={closeMenu}>
        <img src="/kawaiiarts logo.jpg" alt="" width="48" height="48" />
        <span className="navbar-brand-copy">
          <span className="brand">Kawaiiarts</span>
          <span className="navbar-brand-caption">Handmade string art</span>
        </span>
      </Link>
      <ul
        id="navbar-links"
        className={menuOpen ? 'navbar-links open' : 'navbar-links'}
        tabIndex={menuOpen ? 0 : -1}
      >
        <li className="mobile-menu-header">
          <span>Visit the studio</span>
          <span>Browse handmade work and custom pieces.</span>
        </li>
        {NAV_LINKS.map(({ href, label, mobileOnly }) => (
          <li className={mobileOnly ? 'navbar-contact-link' : undefined} key={href}>
            <Link
              href={href}
              className={pathname === href ? 'active' : ''}
              aria-current={pathname === href ? 'page' : undefined}
              onClick={closeMenu}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <Link className="navbar-order" href="/contact" onClick={closeMenu}>
        Request a custom piece <span aria-hidden="true">↗</span>
      </Link>
    </nav>
  );
};

export default Navbar;
