import { Menu, Waves, X } from 'lucide-react';

const Navbar = ({ isOpen, setIsOpen }) => {
  const closeMenu = () => setIsOpen(false);

  const navItems = [
    { label: 'Marine Life', href: '#marine-life' },
    { label: 'Conservation', href: '#conservation' },
    { label: 'Expeditions', href: '#expeditions' },
    { label: 'About Us', href: '#about' },
  ];

  return (
    <header className="site-header">
      <div className="container nav-wrapper">
        <a href="#top" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Waves size={16} />
          </span>
          <span className="brand-text">DeepBlue</span>
        </a>

        <nav className="desktop-nav">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href="#newsletter" className="nav-button">
            Subscribe
          </a>
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-menu ${isOpen ? 'mobile-menu-open' : ''}`}>
        <nav className="mobile-nav">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a href="#newsletter" className="nav-button mobile-subscribe" onClick={closeMenu}>
            Subscribe
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;