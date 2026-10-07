import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`navbar-pill ${scrolled ? 'scrolled' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a href="#inicio">
            <img src="/assets/VeltrixLogo.png" alt="Veltrix" style={{ height: '28px', filter: 'brightness(0)' }} />
          </a>

          <div className="desktop-menu" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            <a href="#sobre-mi" className="nav-link">Sobre mí</a>
            <a href="#servicios" className="nav-link">Servicios</a>
            <a href="#instagram" className="nav-link">Instagram</a>
            <a href="#contacto" className="btn-primary" style={{ padding: '0.6rem 1.5rem', borderRadius: '100px', fontSize: '0.9rem' }}>
              Agendar Cita
            </a>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setOpen(!open)}
            style={{ background: 'var(--bg-alt)', border: 'none', cursor: 'pointer', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <div className={`mobile-overlay ${open ? 'open' : ''}`}>
        <img src="/assets/VeltrixLogo.png" alt="Veltrix" style={{ height: '32px', filter: 'brightness(0)', marginBottom: '1rem' }} />
        <a href="#sobre-mi" className="mobile-link" onClick={() => setOpen(false)}>Sobre mí</a>
        <a href="#servicios" className="mobile-link" onClick={() => setOpen(false)}>Servicios</a>
        <a href="#instagram" className="mobile-link" onClick={() => setOpen(false)}>Instagram</a>
        <a href="#contacto" className="btn-primary" onClick={() => setOpen(false)} style={{ marginTop: '1rem', padding: '1rem 3rem', borderRadius: '100px', fontSize: '1.1rem' }}>
          Agendar Cita
        </a>
      </div>
    </>
  );
}
