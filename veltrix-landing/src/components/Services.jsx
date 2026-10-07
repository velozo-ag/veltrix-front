import { useInView } from '../hooks/useInView';
import { Stethoscope, Dumbbell, Brain } from 'lucide-react';

const areas = [
  { Icon: Stethoscope, title: 'Rehabilitación Clínica', desc: 'Abordaje científico del dolor. Tratamiento de lesiones de columna, patologías discales, post-quirúrgico y disfunciones musculoesqueléticas.' },
  { Icon: Dumbbell,    title: 'Rendimiento Deportivo', desc: 'Planificación del entrenamiento para deportes intermitentes y cíclicos. Fuerza, hipertrofia y prevención de lesiones desde la biomecánica.' },
  { Icon: Brain,       title: 'Evaluación & Diagnóstico', desc: 'Evaluación postural, análisis del movimiento y diagnóstico kinésico. La base de toda intervención efectiva y personalizada.' },
];

export default function Services() {
  const [ref, visible] = useInView();

  return (
    <section id="servicios" style={{ padding: '9rem 2rem', background: '#0F172A', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', bottom: '-10%', left: '50%', transform: 'translateX(-50%)',
        width: '800px', height: '400px',
        background: 'radial-gradient(ellipse at center, rgba(63,124,128,0.15) 0%, transparent 65%)',
        zIndex: 0, pointerEvents: 'none'
      }} />

      <div ref={ref} className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className={`reveal ${visible ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
            <span style={{ width: '24px', height: '1.5px', background: 'var(--color-primary)', display: 'inline-block' }} />
            Áreas de trabajo
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', letterSpacing: '-1px', color: 'white', lineHeight: 1.2 }}>
            En qué puedo ayudarte.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {areas.map(({ Icon, title, desc }, i) => (
            <div
              key={i}
              className={`area-card reveal reveal-delay-${i + 1} ${visible ? 'visible' : ''}`}
              style={{
                padding: '2.5rem', borderRadius: '1.25rem',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                display: 'flex', flexDirection: 'column', gap: '1.5rem'
              }}
            >
              <div className="area-icon-wrap" style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'rgba(63,124,128,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={24} className="area-icon" style={{ color: 'var(--color-primary)' }} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.3rem', color: 'white', marginBottom: '0.75rem' }}>{title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', lineHeight: 1.7 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
