import React from "react";
import { motion } from "framer-motion";
import {
  FaCheck,
  FaWhatsapp,
  FaBolt,
  FaDumbbell,
  FaHeartbeat,
  FaRunning,
  FaVideo,
  FaClipboardList,
  FaUserClock,
  FaChild,
} from "react-icons/fa";

// --- COMPONENTE TARJETA DE PRECIO ---
const PlanCard = ({ title, price, subtitle, features, recommended, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: delay, duration: 0.5 }}
    className={`relative p-8 rounded-2xl border flex flex-col h-full transition-all duration-300 hover:shadow-2xl hover:shadow-brand/10 group ${
      recommended
        ? "border-brand bg-dark-surface shadow-[0_0_30px_rgba(0,91,234,0.15)] scale-105 z-10"
        : "border-dark-border bg-dark-surface/50 hover:border-brand/30"
    }`}
  >
    {recommended && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand text-white text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-brand/40">
        Más Popular
      </div>
    )}

    <div className="mb-6">
      <h3
        className={`text-xl font-black uppercase tracking-wider mb-2 ${
          recommended ? "text-white" : "text-slate-300"
        }`}
      >
        {title}
      </h3>
      <div className="flex items-end gap-1">
        <span
          className={`text-4xl font-black ${
            recommended ? "text-brand-light" : "text-white"
          }`}
        >
          {price}
        </span>
        <span className="text-text-muted text-xs mb-1 font-bold">/ mes</span>
      </div>
      <p className="text-text-muted text-sm mt-3 leading-relaxed">{subtitle}</p>
    </div>

    <div className="w-full h-[1px] bg-white/5 mb-6"></div>

    <ul className="space-y-4 mb-8 flex-grow">
      {features.map((feature, i) => (
        <li
          key={i}
          className="flex items-start gap-3 text-sm text-slate-300 group-hover:text-white transition-colors"
        >
          <FaCheck
            className={`mt-1 shrink-0 ${
              recommended ? "text-brand" : "text-slate-500"
            }`}
          />
          <span className="leading-snug">{feature}</span>
        </li>
      ))}
    </ul>

    <a
      href={`https://wa.me/NUMERO?text=Hola,%20me%20interesa%20el%20${title}`}
      target="_blank"
      rel="noreferrer"
      className={`w-full py-4 rounded-lg font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all ${
        recommended
          ? "bg-brand hover:bg-brand-light text-white shadow-lg shadow-brand/20"
          : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
      }`}
    >
      Comenzar Ahora{" "}
      <FaBolt className={recommended ? "text-white" : "text-slate-400"} />
    </a>
  </motion.div>
);

// --- COMPONENTE DE ENFOQUE (Categorías) ---
const FocusCard = ({ icon, title, items }) => (
  // CORRECCIÓN: Agregado 'relative z-10' y fondo sólido para asegurar visibilidad
  <div className="relative z-10 bg-dark-surface border border-dark-border p-6 rounded-xl hover:border-brand/40 transition-colors">
    <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center text-brand-light text-xl mb-4 border border-brand/20">
      {icon}
    </div>
    <h4 className="text-lg font-bold text-white mb-4">{title}</h4>
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="text-sm text-text-muted flex items-start gap-2">
          <span className="text-brand/50 mt-1">▹</span> {item}
        </li>
      ))}
    </ul>
  </div>
);

// --- COMPONENTE PASOS (Proceso) ---
const Step = ({ number, title, desc, icon }) => (
  <div className="relative flex flex-col items-center text-center p-4 z-10">
    <div className="w-16 h-16 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center text-2xl text-white mb-4 relative z-10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      {icon}
      <div className="absolute -top-2 -right-2 w-6 h-6 bg-brand rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-dark-bg">
        {number}
      </div>
    </div>
    <h4 className="text-white font-bold mb-2">{title}</h4>
    <p className="text-text-muted text-xs leading-relaxed max-w-[200px]">
      {desc}
    </p>
  </div>
);

const PlanesPage = () => {
  return (
    // CORRECCIÓN GLOBAL: relative z-10 en el contenedor principal
    <div className="min-h-screen bg-dark-bg/20 text-text-main pt-24 pb-20 relative z-10">
      {/* 1. HEADER HERO */}
      <section className="relative py-20 overflow-hidden">
        {/* Fondo sutil para el header */}
        <div className="absolute inset-0 bg-brand/5 radial-gradient opacity-50 pointer-events-none"></div>
        <div className="w-full max-w-[1200px] mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-light font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
              PLANES: Asesoría 1 a 1
            </span>
            <h1 className="text-5xl md:text-7xl font-serif italic text-white mb-6">
              Programación{" "}
              <span className="text-transparent bg-clip-text bg-metallic-blue motion-safe:animate-text-shine drop-shadow-[0_0_20px_rgba(0,91,234,0.8)] filter brightness-110">
                Inteligente.
              </span>
            </h1>
            <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
              Deja de adivinar. Obtén un plan de entrenamiento basado en
              biomecánica clínica, adaptado a tu anatomía, patologías y
              objetivos reales.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CORRECCIÓN: relative z-10 aquí también por seguridad */}
      <div className="w-full max-w-[1200px] mx-auto px-6 pt-12 space-y-32 relative z-10">
        {/* 2. ÁREAS DE ENFOQUE (GRID) */}
        <section className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] flex-grow bg-dark-border"></div>
            <h2 className="text-xl font-bold text-white uppercase tracking-widest">
              Nuestras Especialidades
            </h2>
            <div className="h-[1px] flex-grow bg-dark-border"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FocusCard
              icon={<FaDumbbell />}
              title="Fuerza & Estética"
              items={[
                "Hipertrofia en Sala",
                "Fuerza Máxima",
                "Entrenamiento en Casa",
                "Mejora de Postura",
              ]}
            />
            <FocusCard
              icon={<FaRunning />}
              title="Deportes"
              items={[
                "Fútbol, Rugby, Hockey",
                "Running & Ciclismo",
                "Tenis & Padel",
                "Natación",
              ]}
            />
            <FocusCard
              icon={<FaHeartbeat />}
              title="Salud Clínica"
              items={[
                "Diabetes Tipo 2 & HTA",
                "Rehabilitación Discal",
                "Escoliosis & Cifosis",
                "Prevención de Lesiones",
              ]}
            />
            <FocusCard
              icon={<FaChild />}
              title="Poblaciones"
              items={[
                "Adulto Mayor (3ra Edad)",
                "Infanto-Juvenil",
                "Iniciación a la Fuerza",
                "Calidad de Vida",
              ]}
            />
          </div>
        </section>

        {/* 3. CÓMO FUNCIONA (STEPS) */}
        <section className="relative z-10">
          {/* Línea conectora (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-[2px] bg-dark-border z-0"></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Step
              number="1"
              icon={<FaClipboardList />}
              title="Entrevista"
              desc="Reunión virtual inicial para evaluar historial, lesiones y objetivos."
            />
            <Step
              number="2"
              icon={<FaBolt />}
              title="Planificación"
              desc="Diseño de rutina 100% personalizada basada en tu equipamiento."
            />
            <Step
              number="3"
              icon={<FaVideo />}
              title="Feedback"
              desc="Análisis de técnica mediante video y correcciones precisas."
            />
            <Step
              number="4"
              icon={<FaUserClock />}
              title="Evolución"
              desc="Ajustes de cargas y variables cada 15 días o mensualmente."
            />
          </div>
        </section>

        {/* 4. PRICING (COMBOS) */}
        <section id="precios" className="scroll-mt-32 relative z-10">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-4xl font-black text-white uppercase mb-4">
              Elige tu Plan
            </h2>
            <p className="text-text-muted">
              Inversión en tu salud y rendimiento.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start relative z-10">
            <PlanCard
              title="Mensual"
              price="u$d 35"
              delay={0.1}
              subtitle="Planificación completa con soporte básico."
              features={[
                "Entrevista Virtual Inicial",
                "Plan de Entrenamiento (App/PDF)",
                "Acceso a videoteca de ejercicios",
                "Soporte Lunes a Viernes",
                "Ajustes mensuales",
              ]}
            />
            <PlanCard
              title="Seguimiento Pro"
              price="u$d 45"
              recommended={true}
              delay={0.2}
              subtitle="Para quienes buscan corrección técnica y ajustes finos."
              features={[
                "Todo lo del Plan Mensual",
                "Entrevista de Inicio + Control quincenal",
                "Análisis de técnica por video",
                "Ajustes de carga cada 15 días",
                "Feedback detallado por WhatsApp",
              ]}
            />
            <PlanCard
              title="Pack Trimestral"
              price="u$d 55"
              delay={0.3}
              subtitle="Compromiso a mediano plazo. La mejor opción calidad/precio."
              features={[
                "Planificación de 3 meses",
                "2 Entrevistas virtuales mensuales",
                "Periodización ondulante",
                "Prioridad en consultas",
                "Estrategia a largo plazo",
              ]}
            />
          </div>
          <p className="text-center text-xs text-text-muted mt-12 relative z-10">
            * Los valores están expresados en dólares estadounidenses. Consultar
            por pesos argentinos o moneda local.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PlanesPage;
