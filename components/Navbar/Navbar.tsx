// components/Navbar/Navbar.tsx
'use client';

import React from 'react';
import { Radar, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useNavbar } from './useNavbar';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { isScrolled, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useNavbar();

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.navbarScrolled : styles.navbarTransparent}`}>
      <div className={styles.navContainer}>
        <div className={styles.navContent}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <div className={styles.logoWrapper}>
              <div className={styles.logoGlow}></div>
              <Radar className={styles.logoIcon} />
            </div>
            <span className={styles.logoText}>Radar Talento</span>
          </Link>

          {/* Desktop Menu */}
          <div className={styles.desktopMenu}>
            <Link href="#como-funciona" className={styles.navLink}>
              ¿Cómo Funciona?
            </Link>
            <Link href="#testimonios" className={styles.navLink}>
              Testimonios
            </Link>
            <Link href="#contacto" className={styles.navLink}>
              Contacto
            </Link>
            <Link href="/login" className={styles.navLink}>
              Iniciar Sesión
            </Link>
            <button className={styles.ctaButton}>
              Comenzar Gratis
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className={styles.mobileMenuButton}
          >
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobileMenuContent}>
            <Link
              href="#como-funciona"
              className={styles.mobileNavLink}
              onClick={closeMobileMenu}
            >
              ¿Cómo Funciona?
            </Link>
            <Link
              href="#testimonios"
              className={styles.mobileNavLink}
              onClick={closeMobileMenu}
            >
              Testimonios
            </Link>
            <Link
              href="#contacto"
              className={styles.mobileNavLink}
              onClick={closeMobileMenu}
            >
              Contacto
            </Link>
            <Link
              href="/login"
              className={styles.mobileNavLink}
              onClick={closeMobileMenu}
            >
              Iniciar Sesión
            </Link>
            <button className={styles.mobileCtaButton}>
              Comenzar Gratis
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}