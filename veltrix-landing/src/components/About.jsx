import { useInView } from '../hooks/useInView';
import { CheckCircle2 } from 'lucide-react';

const credentials = [
  'Licenciado en Kinesiología y Fisiatría',
  'Especialización en Biomecánica del Movimiento',
  'Entrenamiento para deportes intermitentes y cíclicos',
  'Rehabilitación de columna y lesiones musculares',
];

export default function About() {
  const [ref, visible] = useInView();

  return (
    <section id="sobre-mi" style={{ padding: '9rem 2rem', background: 'var(--bg-surface)', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: '50%', right: '-5%', transform: 'translateY(-50%)',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle at center, rgba(82,156,159,0.07) 0%, transparent 65%)',
        borderRadius: '50%', zIndex: 0, pointerEvents: 'none'
      }} />

      <div ref={ref} className="container" style={{ position: 'relative', zIndex: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>

        <div className={`about-img-col reveal ${visible ? 'visible' : ''}`} style={{ position: 'relative' }}>
          <div style={{ borderRadius: '2rem', overflow: 'hidden', aspectRatio: '4/5', boxShadow: '0 20px 50px -10px rgba(0,0,0,0.12)' }}>
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=700"
              alt="Evaluación clínica"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div style={{
            position: 'absolute', bottom: '-2rem', right: '-2rem',
            background: 'var(--bg-main)', border: '1px solid var(--metal-light)',
            borderRadius: '1.25rem', padding: '2rem',
            boxShadow: '0 8px 24px rgba(0,0,0,0.07)', maxWidth: '220px'
          }}>
            <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}>5+</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.35rem' }}>Años de experiencia clínica y deportiva</p>
          </div>
        </div>

        <div className={`about-text-col reveal reveal-delay-1 ${visible ? 'visible' : ''}`}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
            <span style={{ width: '24px', height: '1.5px', background: 'var(--color-primary)', display: 'inline-block' }} />
            Sobre mí
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-1px', lineHeight: 1.15, marginBottom: '1.5rem' }}>
            Ciencia aplicada al cuerpo humano.
          </h2>

          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
            Soy kinesiólogo especializado en la intersección entre la rehabilitación clínica y el alto rendimiento deportivo. Mi metodología se basa en entender el cuerpo desde su biomecánica para tratar la causa, no el síntoma.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
            Trabajo con deportistas, pacientes con lesiones crónicas y personas que quieren moverse mejor, vivir sin dolor y alcanzar su máximo potencial.
          </p>

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {credentials.map((item, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.95rem', color: 'var(--text-main)' }}>
                <CheckCircle2 size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '1px' }} />
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
