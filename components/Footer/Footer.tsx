// components/Footer/Footer.tsx
import React from 'react';
import { Radar, Mail, MapPin, Phone, Twitter, Linkedin, Github, Instagram } from 'lucide-react';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerGrid}>
          {/* Logo y Descripción */}
          <div className={styles.logoSection}>
            <Link href="/" className={styles.logo}>
              <div className={styles.logoWrapper}>
                <div className={styles.logoGlow}></div>
                <Radar className={styles.logoIcon} />
              </div>
              <span className={styles.logoText}>Radar Talento</span>
            </Link>
            <p className={styles.description}>
              Conectando profesionales con oportunidades extraordinarias a través de matchmaking inteligente.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className={styles.socialLink} aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Producto */}
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>Producto</h3>
            <ul className={styles.columnList}>
              <li>
                <Link href="#" className={styles.columnLink}>
                  ¿Cómo Funciona?
                </Link>
              </li>
              <li>
                <Link href="#" className={styles.columnLink}>
                  Características
                </Link>
              </li>
              <li>
                <Link href="#" className={styles.columnLink}>
                  Precios
                </Link>
              </li>
              <li>
                <Link href="#" className={styles.columnLink}>
                  Testimonios
                </Link>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>Empresa</h3>
            <ul className={styles.columnList}>
              <li>
                <Link href="#" className={styles.columnLink}>
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="#" className={styles.columnLink}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className={styles.columnLink}>
                  Carreras
                </Link>
              </li>
              <li>
                <Link href="#" className={styles.columnLink}>
                  Prensa
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>Contacto</h3>
            <ul className={styles.columnList}>
              <li className={styles.contactItem}>
                <Mail className={styles.contactIcon} />
                <a href="mailto:hola@radartalento.com" className={styles.contactLink}>
                  hola@radartalento.com
                </a>
              </li>
              <li className={styles.contactItem}>
                <Phone className={styles.contactIcon} />
                <a href="tel:+52-555-1234-567" className={styles.contactLink}>
                  +52 555 1234 567
                </a>
              </li>
              <li className={styles.contactItem}>
                <MapPin className={styles.contactIcon} />
                <span>Ciudad de México, México</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.bottomContent}>
            <p className={styles.copyright}>
              © {currentYear} Radar Talento. Todos los derechos reservados.
            </p>
            <div className={styles.legalLinks}>
              <Link href="#" className={styles.legalLink}>
                Términos de Servicio
              </Link>
              <Link href="#" className={styles.legalLink}>
                Política de Privacidad
              </Link>
              <Link href="#" className={styles.legalLink}>
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}