import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const planesList = [
  {
    name: "Plan Mensual",
    price: "u$d 35",
    desc: "Entrevista virtual inicial + Plan de entrenamiento completo por un mes.",
    features: ["Entrevista Inicial", "Rutina Personalizada", "Soporte Básico"],
    img: "https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&q=80&w=500",
  },
  {
    name: "Seguimiento Quincenal",
    price: "u$d 45",
    desc: "Entrevista de inicio + Reunión a los 15 días para ajustes y progresiones.",
    features: ["2 Reuniones Virtuales", "Ajustes de Carga", "Corrección Técnica"],
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500",
  },
  {
    name: "Pack Trimestral",
    price: "u$d 55",
    desc: "Proceso a largo plazo. Entrevistas quincenales y planificación de 3 meses.",
    features: ["Planificación 90 días", "Seguimiento Continuo", "Objetivos a Largo Plazo"],
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=500",
  },
];

export default function Planes() {
  return (
    <section id="planes" style={{ padding: '9rem 2rem', background: '#0F172A', color: 'white', position: 'relative', overflow: 'hidden' }}>
      
      <div style={{
        position: 'absolute', top: '10%', right: '5%',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle at center, rgba(63,124,128,0.18) 0%, transparent 65%)',
        borderRadius: '50%', zIndex: 0, pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', letterSpacing: '-0.5px', color: 'white' }}>
            Planes de Entrenamiento <span className="text-primary">.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            Programación personalizada con seguimiento profesional continuo.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
          {planesList.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="plan-card"
              style={{
                background: 'rgba(255,255,255,0.04)',
                color: 'white',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
                transition: 'all 0.3s ease'
              }}
            >
              <style>{`
                .plan-card:hover { border-color: rgba(63,124,128,0.5); transform: translateY(-4px); }
                .plan-card:hover .plan-img { transform: scale(1.04); }
                .plan-img { transition: transform 0.7s cubic-bezier(0.16,1,0.3,1); width: 100%; height: 100%; object-fit: cover; opacity: 0.75; }
              `}</style>

              <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                <img src={plan.img} alt={plan.name} className="plan-img" />
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '70%', background: 'linear-gradient(to top, #0F172A, transparent)' }} />
              </div>

              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{plan.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', marginBottom: '2rem', flexGrow: 1 }}>{plan.desc}</p>
                
                <ul style={{ listStyle: 'none', marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {plan.features.map((feat, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.75)' }}>
                      <CheckCircle2 size={18} className="text-primary" /> {feat}
                    </li>
                  ))}
                </ul>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>{plan.price}</span>
                  <button
                    style={{ padding: '0.6rem 1.25rem', display: 'flex', gap: '0.5rem', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '100px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.25s ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    Elegir <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
