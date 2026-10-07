import { useInView } from '../hooks/useInView';
import { Instagram, MessageCircle, Mail } from 'lucide-react';

export default function Contact() {
  const [ref, visible] = useInView();

  return (
    <section id="contacto" style={{ padding: '9rem 2rem', background: 'var(--bg-alt)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '700px', height: '400px', background: 'radial-gradient(ellipse at center, rgba(82,156,159,0.07) 0%, transparent 65%)', zIndex: 0, pointerEvents: 'none' }} />

      <div ref={ref} className="container" style={{ position: 'relative', zIndex: 10, maxWidth: '720px', textAlign: 'center' }}>
        <div className={`reveal ${visible ? 'visible' : ''}`}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
            <span style={{ width: '24px', height: '1.5px', background: 'var(--color-primary)', display: 'inline-block' }} />
            Contacto
          </div>

          <h2 style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: '1.25rem' }}>
            ¿Listo para empezar?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '3.5rem' }}>
            Escribime por Instagram o WhatsApp y coordinamos una entrevista inicial para entender tu situación y ver cómo puedo ayudarte.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="https://www.instagram.com/veltrix.ar/"
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 2rem', borderRadius: '100px', background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)', color: 'white', fontWeight: 700, fontSize: '1rem', transition: 'transform 0.25s ease, box-shadow 0.25s ease', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 32px rgba(0,0,0,0.15)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'; }}
            >
              <Instagram size={20} /> Instagram
            </a>

            <a
              href="https://wa.me/5491112345678"
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 2rem', borderRadius: '100px', background: '#25D366', color: 'white', fontWeight: 700, fontSize: '1rem', transition: 'transform 0.25s ease', boxShadow: '0 8px 24px rgba(37,211,102,0.2)' }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <MessageCircle size={20} /> WhatsApp
            </a>

            <a
              href="mailto:contacto@veltrix.com"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 2rem', borderRadius: '100px', background: 'white', color: 'var(--text-main)', border: '1px solid var(--metal-light)', fontWeight: 700, fontSize: '1rem', transition: 'transform 0.25s ease, border-color 0.25s ease, color 0.25s ease', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.color = 'var(--color-primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--metal-light)'; e.currentTarget.style.color = 'var(--text-main)'; }}
            >
              <Mail size={20} /> Email
            </a>
          </div>

          <p style={{ marginTop: '3rem', fontSize: '0.85rem', color: 'var(--text-light)' }}>
            Respondo en menos de 24 horas · Buenos Aires, Argentina
          </p>
        </div>
      </div>
    </section>
  );
}
