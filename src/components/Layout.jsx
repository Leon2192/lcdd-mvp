import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';
import { logo } from '../data/products';

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/tienda', label: 'Tienda' },
  { to: '/#quienes-somos', label: 'Quiénes somos' },
  { to: '/#contacto', label: 'Contacto' },
];

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar__inner container">
          <button type="button" className="icon-button" aria-label="Abrir menú" onClick={() => setMenuOpen(true)}>
            <Menu size={22} />
          </button>

          <Link to="/" className="brand brand--image" aria-label="Ir al inicio">
            <img src={logo} alt="La Casa del Detalle" className="brand__logo" />
          </Link>

          <div className="topbar__spacer" aria-hidden="true" />
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu__overlay" onClick={() => setMenuOpen(false)}>
          <aside className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu__header">
              <div>
                <p className="eyebrow">Menú</p>
                <h3>Navegación</h3>
              </div>
              <button type="button" className="icon-button" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)}>
                <X size={22} />
              </button>
            </div>
            <nav className="mobile-menu__nav">
              {links.map((link) => (
                <NavLink key={link.label} to={link.to} className="mobile-menu__link" onClick={() => setMenuOpen(false)}>
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </aside>
        </div>
      )}

      <main className="page">{children}</main>

      <footer className="footer" id="contacto">
        <div className="container footer__content">
          <div>
            <p className="eyebrow">La Casa del Detalle</p>
            <h2>Souvenirs personalizados para eventos inolvidables</h2>
          </div>
          <div className="footer__contact">
            <p>Catálogo visual, productos a medida y asesoramiento personalizado para cada tipo de evento.</p>
            <a href="mailto:hola@lacasadeldetalle.com">hola@lacasadeldetalle.com</a>
            <a href="https://wa.me/5490000000000" target="_blank" rel="noreferrer">WhatsApp comercial</a>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
