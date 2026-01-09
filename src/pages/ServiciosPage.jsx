import React from "react";
import { motion } from "framer-motion";
import {
  FaUserMd,
  FaRunning,
  FaHome,
  FaChild,
  FaHeartbeat,
  FaArrowRight,
  FaWhatsapp,
} from "react-icons/fa";

// --- COMPONENTE: TARJETA DE SERVICIO ---
const ServiceCard = ({ icon, title, items, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: delay, duration: 0.5 }}
    className="group relative bg-dark-surface border border-dark-border p-8 rounded-2xl hover:border-brand/50 transition-all duration-300 hover:shadow-2xl hover:shadow-brand/5 flex flex-col h-full"
  >
    {/* Icono Flotante */}
    <div className="w-16 h-16 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-3xl text-brand-light mb-8 group-hover:scale-110 group-hover:bg-brand group-hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
      {icon}
    </div>

    <h3 className="text-2xl font-bold text-white mb-6 border-b border-white/5 pb-4 group-hover:text-brand-light transition-colors">
      {title}
    </h3>

    <ul className="space-y-3 flex-grow">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-3 text-sm text-text-muted group-hover:text-slate-300 transition-colors"
        >
          <span className="text-brand mt-[2px]">▹</span>
          <span className="leading-snug">{item}</span>
        </li>
      ))}
    </ul>

    {/* Decoración de esquina */}
    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-brand/5 to-transparent rounded-tr-2xl pointer-events-none"></div>
  </motion.div>
);

const ServiciosPage = () => {
  return (
    <div className="min-h-screen bg-dark-bg/20 text-text-main pt-24 pb-20 relative z-10">
      <div className="w-full max-w-[1200px] mx-auto px-6 space-y-24">
        {/* 1. HERO DE SECCIÓN */}
        <section className="text-center relative py-20 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-light font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
              Kinesiología & Deporte
            </span>
            <h1 className="text-5xl md:text-7xl font-serif italic text-white mb-6">
              Abordaje{" "}
              <span className="text-transparent bg-clip-text bg-metallic-blue motion-safe:animate-text-shine drop-shadow-[0_0_20px_rgba(0,91,234,0.8)] filter brightness-110">
                Integral.
              </span>
            </h1>
            <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
              No importa si eres un atleta de élite o buscas mejorar tu calidad
              de vida. Nuestra metodología se adapta a la necesidad biológica de
              cada alumno.
            </p>
          </motion.div>
        </section>

        {/* 2. GRILLA DE SERVICIOS */}
        <section className="relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={<FaUserMd />}
              title="Rehabilitación de Columna"
              delay={0.1}
              items={[
                "Acondicionamiento en lesiones discales (Protusión y Hernias)",
                "Tratamiento conservador de Escoliosis",
                "Corrección de Hipercifosis e Hiperlordosis",
                "Higiene de columna y ergonomía laboral",
                "Ejercicio orientado a la mejora postural",
              ]}
            />

            <ServiceCard
              icon={<FaRunning />}
              title="Alto Rendimiento"
              delay={0.2}
              items={[
                "Deportes Intermitentes: Fútbol, Rugby, Hockey, Básquet, Voley",
                "Deportes de Raqueta: Tenis, Padel",
                "Deportes Cíclicos: Natación, Ciclismo, Atletismo",
                "Preparación física específica de pre-temporada",
              ]}
            />

            <ServiceCard
              icon={<FaHeartbeat />}
              title="Salud & Poblaciones"
              delay={0.3}
              items={[
                "Abordaje de Enfermedades Crónicas (ECNT)",
                "Protocolos de fuerza para Diabetes Tipo 2",
                "Control de Hipertensión Arterial (HTA)",
                "Entrenamiento para la 3ra Edad (Gerontología)",
                "Prevención de sarcopenia y osteoporosis",
              ]}
            />

            <ServiceCard
              icon={<FaChild />}
              title="Infanto-Juvenil"
              delay={0.4}
              items={[
                "Iniciación a la fuerza en niños y adolescentes",
                "Desarrollo motor a largo plazo (LTAD)",
                "Corrección de patrones motores fundamentales",
                "Prevención de lesiones en el deporte juvenil",
              ]}
            />

            <ServiceCard
              icon={<FaHome />}
              title="Modalidades"
              delay={0.5}
              items={[
                "Fuerza e Hipertrofia en Gimnasio",
                "Entrenamiento Domiciliario (Con/Sin elementos)",
                "Metodología HIIT (Intervalos de Alta Intensidad)",
                "Entrenamiento Funcional y Calidad de Vida",
              ]}
            />

            {/* Tarjeta CTA (Call to Action) integrada en la grilla */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="relative bg-gradient-to-br from-brand-dark to-brand-metal p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-2xl border border-white/10"
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                ¿No encuentras lo que buscas?
              </h3>
              <p className="text-blue-100 text-sm mb-8 leading-relaxed">
                Realizamos planificaciones 100% a medida para objetivos
                específicos u otras patologías.
              </p>
              <a
                href="https://wa.me/NUMERO"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-brand-dark px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-brand-light hover:text-white transition-all shadow-lg flex items-center gap-2"
              >
                Consultar <FaWhatsapp />
              </a>
            </motion.div>
          </div>
        </section>

        {/* 3. FINAL CTA */}
        <section className="relative z-10 flex flex-col items-center justify-center pt-10 pb-10 border-t border-dark-border">
          <h2 className="text-3xl font-black text-white uppercase mb-6 text-center">
            Empieza tu proceso hoy
          </h2>
          <div className="flex gap-4">
            <a
              href="https://wa.me/NUMERO"
              target="_blank"
              className="group flex items-center gap-3 text-brand-light font-bold uppercase tracking-[0.15em] border-b-2 border-transparent hover:border-brand-light pb-1 transition-all"
            >
              Agendar Evaluación{" "}
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServiciosPage;
