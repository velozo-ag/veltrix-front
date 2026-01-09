import { motion } from "framer-motion";

// --- FONDO MEJORADO (DARKER & GLOSSY PARTICLES) ---
const LiveBackground = () => {
  // Generamos partículas con más propiedades para el efecto glossy
  const particles = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2, // Un poco más grandes para ver el detalle
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    // Alternamos entre Azul Marca, Celeste Brillante y Dorado
    colorType: i % 10 === 0 ? "gold" : i % 2 === 0 ? "blue" : "cyan",
  }));

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#02040a] pointer-events-none">
      {/* 1. FONDO BASE MÁS OSCURO */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#050a14] to-black"></div>

      {/* 2. ORBES ATMOSFÉRICAS (Opacidad reducida al 30% para recuperar el negro) */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-brand-dark blur-[150px] animate-drift-slow opacity-30 mix-blend-screen"></div>
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] rounded-full bg-brand-metal blur-[120px] animate-drift-medium opacity-20 mix-blend-screen"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[500px] rounded-full bg-brand-dark blur-[150px] animate-pulse-slow opacity-30 mix-blend-screen"></div>

      {/* Orbe Dorada Sutil */}
      <div className="absolute top-[20%] left-[60%] w-[300px] h-[300px] rounded-full bg-accent/20 blur-[100px] animate-drift-fast opacity-20 mix-blend-screen"></div>

      {/* 3. SISTEMA DE PARTÍCULAS "GLOSSY" (Bichitos de luz con núcleo) */}
      <div className="absolute inset-0">
        {particles.map((p) => {
          // Definimos colores basados en el tipo
          const colors = {
            gold: { main: "#fbbf24", core: "#fffbeb" },
            blue: { main: "#3b82f6", core: "#dbeafe" },
            cyan: { main: "#22d3ee", core: "#cffafe" },
          };
          const theme = colors[p.colorType];

          return (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                // EL TRUCO GLOSSY: Gradiente radial (núcleo blanco -> color)
                background: `radial-gradient(circle at 30% 30%, ${theme.core}, ${theme.main})`,
                // SOMBRA DE LUZ (Glow)
                boxShadow: `0 0 ${p.size * 2}px ${theme.main}, 0 0 ${
                  p.size * 4
                }px ${theme.main}`,
              }}
              animate={{
                y: [0, -120, 0], // Flotan hacia arriba y vuelven
                x: [0, Math.random() * 40 - 20, 0], // Deriva lateral
                opacity: [0, 1, 0], // Nacen y mueren
                scale: [0.5, 1.2, 0.5], // "Respiran"
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>

      {/* 4. GRID MUY SUTIL */}
      <div
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      ></div>
    </div>
  );
};

export default LiveBackground;
