import { useState, useRef, useEffect, useCallback } from 'react';
import { Instagram, Heart, MessageCircle, MapPin, ExternalLink } from 'lucide-react';

const posts = [
  { img: "https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&q=80&w=700", likes: 124, comments: 18, caption: "La clave no es entrenar más duro, sino entrenar más inteligente. Biomecánica aplicada al rendimiento real.", tag: "Biomecánica", date: "hace 2 días" },
  { img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=700", likes: 302, comments: 41, caption: "Evaluación postural completa antes de cualquier planificación. Así encontramos la raíz del problema.", tag: "Evaluación", date: "hace 4 días" },
  { img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=700", likes: 89, comments: 9, caption: "La fuerza no se improvisa. Cada semana, cada serie, cada rep tiene un propósito dentro del plan.", tag: "Fuerza", date: "hace 1 semana" },
  { img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=700", likes: 415, comments: 62, caption: "Nutrición como herramienta de rendimiento. Ciencia aplicada a la vida cotidiana del deportista.", tag: "Nutrición", date: "hace 2 semanas" },
  { img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=700", likes: 201, comments: 27, caption: "La rehabilitación no es el final del camino, es el punto de partida hacia tu mejor versión.", tag: "Kinesio", date: "hace 3 semanas" },
  { img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=700", likes: 178, comments: 22, caption: "Trabajo, consistencia y un método que funciona. Así se construyen los resultados reales.", tag: "Rendimiento", date: "hace 4 semanas" },
];

const CARD_W = 300;
const GAP = 20;
const STEP = CARD_W + GAP;
const N = posts.length;
const allPosts = [...posts, ...posts, ...posts];

export default function InstagramFeed() {
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = N * STEP;
  }, []);

  const getCenter = useCallback((el) => {
    const center = el.scrollLeft + el.clientWidth / 2;
    const idx = Math.round((center - CARD_W / 2) / STEP);
    return ((idx % N) + N) % N;
  }, []);

  const silentLoop = useCallback((el) => {
    const set = N * STEP;
    if (el.scrollLeft < set * 0.6) {
      el.scrollLeft += set;
    } else if (el.scrollLeft > set * 2.4) {
      el.scrollLeft -= set;
    }
  }, []);

  const onScroll = useCallback(() => {
    if (ticking.current) return;
    ticking.current = true;
    requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) {
        silentLoop(el);
        setActiveIdx(getCenter(el));
      }
      ticking.current = false;
    });
  }, [silentLoop, getCenter]);

  const snapTo = useCallback((realIdx) => {
    const el = scrollRef.current;
    if (!el) return;
    const currentSet = Math.floor(el.scrollLeft / (N * STEP));
    const targetScroll = (currentSet * N + realIdx) * STEP;
    el.scrollTo({ left: targetScroll, behavior: 'smooth' });
    setActiveIdx(realIdx);
  }, []);

  const onPointerDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX;
    scrollStart.current = scrollRef.current.scrollLeft;
    scrollRef.current.setPointerCapture(e.pointerId);
    scrollRef.current.style.cursor = 'grabbing';
  };

  const onPointerMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - startX.current;
    scrollRef.current.scrollLeft = scrollStart.current - dx;
  };

  const onPointerUp = (e) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    scrollRef.current.style.cursor = 'grab';
    const el = scrollRef.current;
    const nearest = Math.round(el.scrollLeft / STEP);
    el.scrollTo({ left: nearest * STEP, behavior: 'smooth' });
    setTimeout(() => setActiveIdx(getCenter(el)), 350);
  };

  return (
    <section id="instagram" style={{ background: '#0A0F1E', position: 'relative', overflow: 'hidden' }}>

      <div style={{ position: 'absolute', top: '15%', left: '8%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(63,124,128,0.12) 0%, transparent 65%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(131,58,180,0.08) 0%, transparent 65%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ padding: '7rem 0 5rem' }}>

        {/* PROFILE HEADER */}
        <div className="container" style={{ marginBottom: '4.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
            <div style={{ width: '90px', height: '90px', borderRadius: '50%', padding: '3px', background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)', flexShrink: 0 }}>
              <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', background: '#0A0F1E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src="/assets/ig-profile.png" alt="Veltrix Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>

            <div style={{ flexGrow: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.4rem', color: 'white', fontWeight: 700, letterSpacing: '-0.5px' }}>veltrix.ar</h2>
                <a href="https://www.instagram.com/veltrix.ar/" target="_blank" rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.45rem 1.1rem', borderRadius: '100px', background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)', color: 'white', fontWeight: 700, fontSize: '0.82rem', transition: 'opacity 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.85'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                  <Instagram size={13} /> Seguir
                </a>
                <a href="https://www.instagram.com/veltrix.ar/" target="_blank" rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.45rem 1.1rem', borderRadius: '100px', background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.8)', fontWeight: 600, fontSize: '0.82rem', border: '1px solid rgba(255,255,255,0.12)', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.14)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                >
                  <ExternalLink size={13} /> Ver perfil
                </a>
              </div>
              <div style={{ display: 'flex', gap: '2rem', marginBottom: '0.75rem' }}>
                {[['500+', 'pacientes'], ['127', 'publicaciones'], ['2.4k', 'seguidores']].map(([n, l]) => (
                  <div key={l}>
                    <span style={{ color: 'white', fontWeight: 700, fontSize: '1rem' }}>{n}</span>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem', marginLeft: '0.3rem' }}>{l}</span>
                  </div>
                ))}
              </div>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 1.65, maxWidth: '420px' }}>
                Kinesiología & Alto Rendimiento 🏋️‍♂️<br />
                Ciencia aplicada al movimiento humano.<br />
                <span style={{ color: 'rgba(255,255,255,0.28)', fontSize: '0.8rem' }}>
                  <MapPin size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '3px' }} />
                  Buenos Aires, Argentina
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* INFINITE SCROLL STRIP */}
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '100px', background: 'linear-gradient(to right, #0A0F1E, transparent)', zIndex: 10, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '100px', background: 'linear-gradient(to left, #0A0F1E, transparent)', zIndex: 10, pointerEvents: 'none' }} />

          <div
            ref={scrollRef}
            onScroll={onScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            style={{
              display: 'flex',
              gap: `${GAP}px`,
              overflowX: 'scroll',
              scrollbarWidth: 'none',
              cursor: 'grab',
              userSelect: 'none',
              paddingLeft: 'calc(50vw - 150px)',
              paddingRight: 'calc(50vw - 150px)',
              paddingBottom: '1.5rem',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            <style>{`div::-webkit-scrollbar{display:none}`}</style>

            {allPosts.map((post, i) => {
              const realIdx = i % N;
              const isActive = realIdx === activeIdx;

              return (
                <div
                  key={i}
                  onClick={() => snapTo(realIdx)}
                  style={{
                    flexShrink: 0,
                    width: `${CARD_W}px`,
                    aspectRatio: '9/16',
                    borderRadius: '1.5rem',
                    overflow: 'hidden',
                    position: 'relative',
                    boxShadow: isActive
                      ? '0 28px 60px -8px rgba(0,0,0,0.55), 0 0 0 2px rgba(63,124,128,0.65)'
                      : '0 8px 24px -4px rgba(0,0,0,0.3)',
                    transform: isActive ? 'scale(1)' : 'scale(0.91)',
                    opacity: isActive ? 1 : 0.6,
                    transition: 'transform 0.4s cubic-bezier(0.34,1.2,0.64,1), opacity 0.4s ease, box-shadow 0.4s ease',
                    cursor: 'pointer',
                  }}
                  className="story-card-inf"
                >
                  <style>{`
                    .story-card-inf:hover img { transform: scale(1.05) !important; }
                    .story-card-inf img { transition: transform 0.6s ease; display: block; }
                  `}</style>

                  <img src={post.img} alt={post.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,8,20,0.95) 0%, rgba(5,8,20,0.25) 45%, transparent 70%)' }} />

                  <div style={{ position: 'absolute', top: '1.1rem', left: '1.1rem', right: '1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ background: 'rgba(255,255,255,0.13)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', padding: '0.28rem 0.75rem', borderRadius: '100px' }}>
                      {post.tag}
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.66rem' }}>{post.date}</span>
                  </div>

                  <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', right: '1.25rem' }}>
                    <p style={{ color: 'white', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {post.caption}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <Heart size={14} fill="rgba(255,255,255,0.8)" /> {post.likes}
                        </span>
                        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <MessageCircle size={14} fill="rgba(255,255,255,0.8)" /> {post.comments}
                        </span>
                      </div>
                      <a href="https://www.instagram.com/veltrix.ar/" target="_blank" rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem', transition: 'color 0.2s' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}
                      >
                        Ver <ExternalLink size={11} />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* DOTS */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
          {posts.map((_, i) => (
            <button key={i} onClick={() => snapTo(i)}
              style={{ width: activeIdx === i ? '28px' : '8px', height: '8px', borderRadius: '100px', background: activeIdx === i ? 'var(--color-primary)' : 'rgba(255,255,255,0.18)', border: 'none', cursor: 'pointer', transition: 'all 0.35s ease', padding: 0 }}
            />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem', paddingBottom: '1rem' }}>
          <a href="https://www.instagram.com/veltrix.ar/" target="_blank" rel="noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', fontWeight: 600, transition: 'color 0.25s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
          >
            <Instagram size={15} /> Ver todas las publicaciones en @veltrix.ar
          </a>
        </div>
      </div>
    </section>
  );
}
