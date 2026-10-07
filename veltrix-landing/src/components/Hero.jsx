import { useInView } from '../hooks/useInView';
import { ArrowRight, ArrowDown } from 'lucide-react';

export default function Hero() {
  const [ref, visible] = useInView();

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      background: 'var(--bg-main)',
      position: 'relative',
      overflow: 'hidden',
      padding: '10rem 2rem 6rem'
    }}>
      <div style={{
        position: 'absolute', top: '-15%', right: '-10%',
        width: '700px', height: '700px',
        background: 'radial-gradient(circle at center, rgba(82,156,159,0.09) 0%, transparent 65%)',
        borderRadius: '50%', zIndex: 0, pointerEvents: 'none'
      }} />

      <div
        ref={ref}
        className="container"
        style={{ position: 'relative', zIndex: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}
      >
        <div className={`hero-text-col reveal ${visible ? 'visible' : ''}`}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            fontSize: '0.78rem', fontWeight: 700, letterSpacing: '2px',
            textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: '2rem'
          }}>
            <span style={{ width: '24px', height: '1.5px', background: 'var(--color-primary)', display: 'inline-block' }} />
            Licenciado en Kinesiología y Fisiatría
          </div>

          <h1 style={{ fontSize: 'clamp(3rem, 5.5vw, 5rem)', letterSpacing: '-2px', lineHeight: 1.08, marginBottom: '1.25rem' }}>
            Ve más allá de <br className="desktop-break" />
            <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>
              tus límites.
            </span>
          </h1>

          <p style={{ fontSize: '1.05rem', fontWeight: 400, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-light)', marginBottom: '2rem', fontFamily: 'var(--font-display)' }}>
            Move beyond limits
          </p>

          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '480px', lineHeight: 1.75, marginBottom: '3rem' }}>
            Kinesiólogo especializado en rehabilitación clínica y alto rendimiento deportivo. Ciencia aplicada al movimiento humano.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="#contacto" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1rem', display: 'inline-flex', gap: '0.5rem', borderRadius: '100px' }}>
              Agendar consulta <ArrowRight size={18} />
            </a>
            <a href="#instagram" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-muted)', transition: 'color 0.25s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              Ver actividad <ArrowDown size={16} />
            </a>
          </div>
        </div>

        <div className="hero-img-col" style={{ position: 'relative', height: '580px' }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '2rem', overflow: 'hidden',
            boxShadow: '0 30px 60px -10px rgba(0,0,0,0.15)'
          }}>
            <img
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800"
              alt="Kinesiólogo en acción"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.35) 0%, transparent 50%)' }} />
          </div>

          <div className="float-up" style={{
            position: 'absolute', bottom: '2rem', left: '-2rem',
            background: 'white', border: '1px solid var(--metal-light)',
            borderRadius: '1rem', padding: '1.25rem 1.5rem',
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)', zIndex: 20, minWidth: '200px'
          }}>
            <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '1px', marginBottom: '0.35rem' }}>Especialidad</p>
            <p style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)' }}>Clínica & Rendimiento</p>
          </div>

          <div className="float-down" style={{
            position: 'absolute', top: '2rem', right: '-2rem',
            background: 'white', border: '1px solid var(--metal-light)',
            borderRadius: '1rem', padding: '1.25rem 1.5rem',
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)', zIndex: 20
          }}>
            <p style={{ color: 'var(--color-primary)', fontWeight: 800, fontSize: '1.75rem', lineHeight: 1 }}>+500</p>
            <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '1px' }}>Pacientes</p>
          </div>
        </div>
      </div>
    </section>
  );
}
