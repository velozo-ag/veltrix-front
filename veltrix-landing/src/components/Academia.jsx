import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight } from 'lucide-react';

const courses = [
  {
    title: "Biomecánica Aplicada",
    desc: "Análisis del movimiento aplicado al fitness y levantamiento olímpico de pesas. Entiende la física detrás del ejercicio.",
    tag: "Profesional",
  },
  {
    title: "Nutrición y Suplementación",
    desc: "Bases de nutrición deportiva y suplementación. Trabajo interdisciplinario con nutricionistas.",
    tag: "Salud",
  },
  {
    title: "Prevención de Lesiones",
    desc: "Rol del kinesiólogo en lesiones musculares, postura y cadenas miofasciales.",
    tag: "Interdisciplinario",
  },
  {
    title: "Personal Trainer",
    desc: "Capacitación integral para el entrenador moderno. Desde la evaluación hasta la planificación.",
    tag: "Certificación",
  },
];

export default function Academia() {
  return (
    <section id="academia" style={{ padding: '9rem 2rem 7rem', background: 'var(--bg-alt)', position: 'relative', overflow: 'hidden' }}>
      
      <div style={{
        position: 'absolute', top: '30%', left: '50%',
        transform: 'translateX(-50%)',
        width: '900px', height: '500px',
        background: 'radial-gradient(ellipse at center, rgba(82,156,159,0.09) 0%, transparent 65%)',
        zIndex: 0, pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1rem', display: 'block' }}>Educación Continua</span>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', letterSpacing: '-0.5px' }}>
            Workshops & Capacitaciones <span className="text-primary">.</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            Talleres especializados para entrenadores y profesionales de la salud. Ciencia aplicada al gimnasio.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {courses.map((curso, i) => (
            <motion.div
              key={i}
              className="course-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              style={{
                background: 'rgba(255,255,255,0.75)',
                border: '1px solid rgba(255,255,255,0.9)',
                padding: '2.5rem 2rem',
                borderRadius: 'var(--radius-lg)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                transition: 'all 0.3s ease'
              }}
            >
              <style>{`
                .course-card:hover { transform: translateY(-4px); background: rgba(255,255,255,0.95); box-shadow: 0 12px 32px rgba(0,0,0,0.08); border-color: white; }
                .course-card:hover .course-icon { color: var(--color-primary); transform: scale(1.1); }
              `}</style>
              
              <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', background: 'radial-gradient(circle, rgba(82,156,159,0.08) 0%, transparent 70%)', borderRadius: '50%', transform: 'translate(25%, -25%)', pointerEvents: 'none' }} />
              
              <div style={{ position: 'relative', zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <GraduationCap size={36} className="text-muted course-icon" style={{ transition: 'all 0.3s ease', color: 'var(--text-light)' }} />
                <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-primary)', background: 'rgba(63,124,128,0.08)', padding: '0.35rem 0.85rem', borderRadius: '1rem', border: '1px solid rgba(63,124,128,0.15)' }}>
                  {curso.tag}
                </span>
              </div>
              
              <div style={{ position: 'relative', zIndex: 10, flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>{curso.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>{curso.desc}</p>
              </div>

              <div style={{ position: 'relative', zIndex: 10, borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '1.5rem' }}>
                <a href="#contacto" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--text-main)', fontSize: '0.9rem', transition: 'color 0.25s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-main)'}
                >
                  Ver Temario Completo <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
