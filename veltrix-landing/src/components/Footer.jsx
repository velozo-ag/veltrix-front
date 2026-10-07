export default function Footer() {
  return (
    <footer style={{ background: 'var(--text-main)', color: 'white', padding: '4rem 2rem 2rem' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
        <div>
          <div style={{ marginBottom: '1.25rem' }}>
            <img
              src="/assets/VeltrixLogo.png"
              alt="Veltrix"
              style={{ height: '24px', width: 'auto' }}
            />
          </div>
          <p style={{ color: 'var(--metal-dark)', fontSize: '0.9rem', maxWidth: '300px' }}>
            Elevando los estándares de la Kinesiología y el Alto Rendimiento mediante la aplicación del conocimiento científico.
          </p>
        </div>
        
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: '1.5rem', color: 'white' }}>Navegación</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--metal-dark)' }}>
            <a href="#sobre-mi" style={{ transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'white'} onMouseOut={e => e.target.style.color = 'var(--metal-dark)'}>Sobre mí</a>
            <a href="#servicios" style={{ transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'white'} onMouseOut={e => e.target.style.color = 'var(--metal-dark)'}>Servicios</a>
            <a href="#instagram" style={{ transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'white'} onMouseOut={e => e.target.style.color = 'var(--metal-dark)'}>Instagram</a>
            <a href="#contacto" style={{ transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'white'} onMouseOut={e => e.target.style.color = 'var(--metal-dark)'}>Contacto</a>
          </div>
        </div>

        <div>
          <h4 style={{ fontWeight: 700, marginBottom: '1.5rem', color: 'white' }}>Contacto</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--metal-dark)' }}>
            <p>Buenos Aires, Argentina</p>
            <a href="https://www.instagram.com/veltrix.ar/" target="_blank" rel="noreferrer" style={{ transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'white'} onMouseOut={e => e.target.style.color = 'var(--metal-dark)'}>@veltrix.ar</a>
            <a href="mailto:contacto@veltrix.com" style={{ transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'white'} onMouseOut={e => e.target.style.color = 'var(--metal-dark)'}>contacto@veltrix.com</a>
          </div>
        </div>
      </div>
      
      <div className="container" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8rem', color: 'var(--metal-dark)' }}>
        <p>&copy; {new Date().getFullYear()} Veltrix. Todos los derechos reservados.</p>
        <p>Diseño por Antigravity</p>
      </div>
    </footer>
  );
}
