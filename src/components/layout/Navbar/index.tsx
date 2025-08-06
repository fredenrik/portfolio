import React, { Children, useState } from 'react';
import styles from './Navbar.module.css';

interface NavbarProps {
  isSticky: boolean;
}

const menuItems = [
  { path: 'hero', label: 'Home' },
  { path: 'about', label: 'Sobre mi' },
  { path: 'projects', label: 'Experiencia' },
  { path: 'skills', label: 'Habilidades' },
  { path: 'portfolio', label: 'Portfolio' },
  { path: 'contact', label: 'Escribeme' },
];

const Navbar: React.FC<NavbarProps> = ({ isSticky }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`${styles.navbar} ${isSticky ? styles.sticky : ''}`}>
      <div className={styles.maxWidth}>
        <div className={styles.logo}>
          <a className={styles.logoLink} href='#hero'>
            Portafo
            <span
              className={`${styles.logoText} ${isSticky ? styles.stickyLogoText : ''}`}
            >
              lio.
            </span>
          </a>
        </div>
        <ul
          className={`${styles.menu} ${isMobileMenuOpen ? styles.menuActive : ''}`}
        >
          {Children.toArray(
            menuItems.map(({ path, label }) => (
              <li className={`${styles.menuItem}`}>
                <a
                  className={`${styles.menuItemLink} ${isSticky ? styles.stickyMenuItemLink : ''}`}
                  onClick={() => handleNavClick(path)}
                >
                  {label}
                </a>
              </li>
            ))
          )}
        </ul>
        <div className={styles.menuBtn} onClick={toggleMobileMenu}>
          <i
            className={`fas ${isMobileMenuOpen ? styles.menuBtnImgActive : ''}`}
          ></i>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
