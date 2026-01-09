import React from "react";
import { Link } from "react-router-dom"; // IMPORTANTE: Importamos Link
import { motion } from "framer-motion";
import {
  FaPlay,
  FaDumbbell,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
  FaInstagram,
  FaLinkedin,
  FaBolt,
  FaGraduationCap,
  FaUserMd,
  FaRunning,
  FaHeartbeat,
} from "react-icons/fa";
import silueta from "../assets/silueta.png";

// --- CONTENEDOR MAESTRO (1200px) ---
const Container = ({ children, className = "" }) => (
  <div className={`w-full max-w-[1200px] mx-auto px-6 ${className}`}>
    {children}
  </div>
);

// --- HERO (Texto actualizado) ---
const Hero = () => (
  <section
    id="inicio"
    className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden"
  >
    <Container className="grid lg:grid-cols-5 gap-12 items-center relative">
      {/* COLUMNA 1: TEXTO */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        className="z-20 py-10 lg:col-span-3"
        transition={{ delay: 0.3, duration: 1 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-metal/30 border border-brand/30 mb-8">
          <span className="text-brand-light text-[10px] font-bold uppercase tracking-[0.2em]">
            Kinesiología & Rendimiento
          </span>
        </div>

        <h1 className="font-serif italic text-4xl md:text-6xl leading-tight text-white mb-8">
          Revolucionate mediante <br />
          <span className="font-medium text-transparent bg-clip-text bg-metallic-blue bg-[length:200%_auto] motion-safe:animate-text-shine drop-shadow-[0_0_20px_rgba(0,91,234,0.8)] filter brightness-110 ml-2">
            movimiento consciente.
          </span>
        </h1>

        <p className="text-text-muted text-sm leading-relaxed max-w-xl border-l-2 border-brand/50 pl-6 mb-10 font-sans bg-dark-bg/60 backdrop-blur-md p-4 rounded-r-lg">
          Recupera la confianza en tu cuerpo y supera tus límites sin dolor.
        </p>

        <div className="flex flex-wrap gap-4 font-sans">
          <Link to={"/planes"} className="bg-brand text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-brand-light transition-colors rounded-sm shadow-lg shadow-brand/20 w-full sm:w-auto">
            Ver Planes
          </Link>
          <button className="px-8 py-4 font-bold uppercase tracking-wider text-white border border-dark-border hover:border-brand-light hover:text-brand-light transition-all rounded-sm flex items-center gap-2 bg-dark-bg/50 backdrop-blur-sm w-full sm:w-auto hidden">
            <FaPlay className="text-xs" /> Conoce Veltrix
          </button>
        </div>
      </motion.div>

      {/* COLUMNA 2: IMAGEN ENTRENADOR + WIDGETS (Derecha) */}
      <div className="relative z-10 h-[400px] lg:h-[600px] flex items-end justify-center order-1 lg:order-2 lg:col-span-2 hidden sm:block">
        {/* AURA DE FONDO DETRÁS DEL ENTRENADOR */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand/20 rounded-full blur-[100px] animate-pulse-slow"></div>

        {/* FOTO ENTRENADOR (Más grande e imponente) */}
        <motion.img
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          src={silueta}
          alt="Entrenador Veltrix"
          className="relative z-10 md:top-20 m-auto h-[90%] object-contain drop-shadow-[0_0_40px_rgba(0,0,0,0.6)] mask-image-gradient-b origin-bottom"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 85%, transparent 100%)",
          }}
        />

        {/* WIDGET FLOTANTE 1: ANÁLISIS BIOMECÁNICO (Izquierda) */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }} // Entrada
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute top-40 sm:top-1/3 -left-4 md:left-[-20px] z-20"
        >
          {/* Contenedor interno para la flotación infinita */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="bg-dark-surface/90 backdrop-blur-md border border-brand/30 p-4 rounded-xl shadow-2xl max-w-[160px]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-brand/20 flex items-center justify-center text-brand-light">
                <FaUserMd />
              </div>
              <div>
                <p className="text-[10px] text-text-muted uppercase font-bold">
                  Enfoque
                </p>
                <p className="text-xs font-bold text-white leading-tight">
                  Biomecánica Clínica
                </p>
              </div>
            </div>
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-brand w-[85%]"></div>
            </div>
          </motion.div>
        </motion.div>

        {/* WIDGET FLOTANTE 2: RESULTADOS (Derecha Arriba) */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute top-0 sm:top-24 -right-4 md:right-0 z-20"
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="bg-dark-surface/90 backdrop-blur-md border border-accent/30 p-3 rounded-xl shadow-2xl flex items-center gap-3"
          >
            <div className="text-center">
              <p className="text-accent font-black text-xl">+500</p>
              <p className="text-[9px] text-text-muted uppercase tracking-wider">
                Alumnos
              </p>
            </div>
            <div className="h-8 w-[1px] bg-white/10"></div>
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full bg-slate-700 border border-dark-bg"
                ></div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* WIDGET FLOTANTE 3: CIENCIA (Derecha Abajo) */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="absolute bottom-8 sm:bottom-32 -right-2 md:right-[-10px] z-20"
        >
          <motion.div
            animate={{ x: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="bg-dark-surface/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl min-w-[140px]"
          >
            <div className="flex items-center justify-between mb-2 gap-4">
              <span className="text-xs font-bold text-white">Rendimiento</span>
              <span className="text-xs text-brand-light font-bold">▲ 24%</span>
            </div>
            <svg
              width="100"
              height="30"
              viewBox="0 0 100 30"
              className="stroke-brand fill-none stroke-2"
            >
              <path d="M0 25 C 20 25, 20 10, 40 15 C 60 20, 60 5, 100 2" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </Container>
  </section>
);

// --- ABOUT (Texto actualizado) ---
const About = () => (
  <section id="about" className="py-24 relative z-10">
    <Container className="flex flex-col md:flex-row items-center gap-16">
      <div className="md:w-1/2 relative flex justify-center">
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-brand/30 p-2 shadow-[0_0_40px_rgba(0,91,234,0.2)]">
          <div className="w-full h-full rounded-full overflow-hidden bg-slate-800">
            <img
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
      </div>
      <div className="md:w-1/2">
        <h2 className="text-3xl font-bold text-white uppercase mb-6">
          Ever Villar <span className="text-brand">.</span>
        </h2>
        <p className="text-text-muted mb-6 leading-relaxed">
          Soy <b> Kinesiólogo </b> y <b>Entrenador</b>. Fusiono el análisis
          clínico del movimiento con la programación de fuerza para crear
          atletas duraderos.
        </p>
        <p className="text-text-muted mb-8 leading-relaxed">
          Nuestros programas cuentan con seguimientos semanales y están
          orientados a la mejora de la calidad de vida, potenciando capacidades
          físicas y generando hábitos posturales saludables en niños y adultos.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 font-sans">
          <div className="flex items-center gap-3 text-white font-bold p-3 bg-white/5 rounded-lg border border-dark-border">
            <FaBolt className="text-brand" /> Análisis Biomecánico
          </div>
          <div className="flex items-center gap-3 text-white font-bold p-3 bg-white/5 rounded-lg border border-dark-border">
            <FaHeartbeat className="text-brand" /> Salud & 3ra Edad
          </div>
        </div>
      </div>
    </Container>
  </section>
);

// --- COMBOS (PLANES DE ENTRENAMIENTO REALES) ---
const Combos = () => (
  <section id="planes" className="py-24 relative z-10 bg-white/[0.02]">
    <Container>
      <div className="mb-16 text-center">
        <h2 className="text-3xl font-black text-white uppercase">
          Planes de Entrenamiento <span className="text-brand">.</span>
        </h2>
        <p className="text-text-muted mt-4">
          Programación personalizada con seguimiento profesional.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            name: "Plan Mensual",
            price: "u$d 35",
            desc: "Entrevista virtual inicial + Plan de entrenamiento completo por un mes.",
            features: [
              "Entrevista Inicial",
              "Rutina Personalizada",
              "Soporte Básico",
            ],
            img: "https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&q=80&w=500",
          },
          {
            name: "Seguimiento Quincenal",
            price: "u$d 45",
            desc: "Entrevista de inicio + Reunión a los 15 días para ajustes y progresiones.",
            features: [
              "2 Reuniones Virtuales",
              "Ajustes de Carga",
              "Corrección Técnica",
            ],
            img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500",
          },
          {
            name: "Pack Trimestral",
            price: "u$d 55",
            desc: "Proceso a largo plazo. Entrevistas quincenales y planificación de 3 meses.",
            features: [
              "Planificación 90 días",
              "Seguimiento Continuo",
              "Objetivos a Largo Plazo",
            ],
            img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=500",
          },
        ].map((combo, i) => (
          <div
            key={i}
            className="group bg-dark-surface border border-dark-border hover:border-brand/50 transition-all hover:-translate-y-1 flex flex-col h-full"
          >
            <div className="h-48 overflow-hidden relative shrink-0">
              <img
                src={combo.img}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-dark-surface to-transparent"></div>
            </div>
            <div className="p-6 relative flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-white mb-2">
                {combo.name}
              </h3>
              <p className="text-text-muted text-sm mb-4 flex-grow">
                {combo.desc}
              </p>

              <ul className="text-xs text-text-muted mb-6 space-y-2 border-l border-brand/30 pl-3">
                {combo.features.map((f, idx) => (
                  <li key={idx}>• {f}</li>
                ))}
              </ul>

              <div className="flex justify-between items-center border-t border-dark-border pt-4 mt-auto">
                <span className="text-2xl font-bold text-brand-light">
                  {combo.price}
                </span>
                <button className="text-white text-xs font-bold uppercase hover:text-brand-light flex items-center gap-2 bg-white/5 px-3 py-2 rounded hover:bg-white/10 transition-all">
                  Contratar <FaBolt />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

// --- ACADEMIA (WORKSHOPS Y CAPACITACIONES REALES) ---
const Academia = () => (
  <section
    id="workshops"
    className="pt-32 pb-40 relative z-10 bg-dark-surface border-y border-dark-border overflow-hidden"
  >
    <Container className="relative z-10 pb-2">
      <div className="text-center mb-16">
        <span className="text-accent text-sm font-bold tracking-widest uppercase mb-3 block">
          Educación Continua
        </span>
        <h2 className="text-3xl sm:text-6xl font-black text-white uppercase">
          Workshops & <br /><span className="text-accent drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
            Capacitaciones
          </span>
        </h2>
        <p className="text-text-muted mt-4 max-w-2xl mx-auto">
          Talleres especializados para entrenadores y profesionales de la salud.
          Ciencia aplicada al gimnasio.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {[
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
            desc: "Rol del odontólogo en lesiones musculares, postura y cadenas miofasciales.",
            tag: "Interdisciplinario",
          },
          {
            title: "Personal Trainer",
            desc: "Capacitación integral para el entrenador moderno. Desde la evaluación hasta la planificación.",
            tag: "Certificación",
          },
        ].map((curso, i) => (
          <div
            key={i}
            className="relative group border-2 border-accent/10 bg-dark-bg/80 p-8 hover:border-accent/30 transition-all flex flex-col justify-between backdrop-blur-md rounded-xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <FaGraduationCap className="text-4xl text-accent opacity-80" />
                <span className="text-[10px] text-accent border border-accent/30 px-2 py-1 rounded uppercase tracking-wider">
                  {curso.tag}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                {curso.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {curso.desc}
              </p>
            </div>
            <div className="relative z-10 mt-6 pt-6 border-t border-dark-border">
              <button className="w-full bg-accent text-black px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-accent-light transition-colors rounded-sm shadow-lg shadow-accent/20">
                Ver Temario Completo
              </button>
            </div>
          </div>
        ))}
      </div>
    </Container>

    {/* --- CORRECCIÓN: DEGRADADO FULL WIDTH AL BORDE --- */}
    <div className="absolute bottom-0 left-0 w-full h-60 bg-gradient-to-t from-dark-bg via-dark-surface to-transparent z-20 flex items-end justify-center pb-20">
      <Link
        to="/workshops"
        className="group relative text-brand-light text-sm font-black uppercase tracking-[0.2em] hover:text-white transition-colors"
      >
        Ver Más
        {/* Línea de subrayado animada */}
        <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-brand-light group-hover:bg-white transition-all shadow-[0_0_10px_#4facfe]"></span>
      </Link>
    </div>
  </section>
);

// --- SERVICIOS (LISTA COMPLETA DE SERVICIOS KINE) ---
const Services = () => (
  <section
    id="servicios"
    className="py-24 relative z-10 bg-white/[0.02] border-b border-dark-border"
  >
    <Container>
      <div className="mb-16 text-center">
        <h2 className="text-3xl font-black text-white uppercase">
          Intervención y <span className="text-brand">Servicios</span>
        </h2>
        <p className="text-text-muted mt-2">
          Abordaje integral desde la patología hasta el alto rendimiento.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-8 border-l-4 border-brand-metal bg-dark-surface hover:border-brand transition-colors group shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <FaUserMd className="text-3xl text-text-muted group-hover:text-brand transition-colors" />
            <h3 className="text-2xl font-bold text-white">
              Salud y Rehabilitación
            </h3>
          </div>
          <ul className="space-y-3 text-text-muted text-sm mb-8">
            <li className="flex gap-2">
              <span className="text-brand">•</span> Lesiones de Columna
              (Escoliosis, Hipercifosis).
            </li>
            <li className="flex gap-2">
              <span className="text-brand">•</span> Patologías Discales (Hernias
              y Protrusiones).
            </li>
            <li className="flex gap-2">
              <span className="text-brand">•</span> Enfermedades Crónicas
              (Diabetes T2, HTA).
            </li>
            <li className="flex gap-2">
              <span className="text-brand">•</span> Entrenamiento para la 3ra
              Edad.
            </li>
            <li className="flex gap-2">
              <span className="text-brand">•</span> Mejora de la Postura y
              Calidad de Vida.
            </li>
          </ul>
          <button className="text-text-muted text-sm font-bold uppercase border-b-2 border-brand-metal pb-1 group-hover:text-brand group-hover:border-brand transition-all">
            Agendar Consulta
          </button>
        </div>
        {/* COLUMNA 2: RENDIMIENTO DEPORTIVO */}
        <div className="p-8 border-l-4 border-brand-metal bg-dark-surface hover:border-brand transition-colors group shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <FaRunning className="text-3xl text-text-muted group-hover:text-brand transition-colors" />
            <h3 className="text-2xl font-bold text-white">
              Rendimiento Deportivo
            </h3>
          </div>
          <ul className="space-y-3 text-text-muted text-sm mb-8">
            <li className="flex gap-2">
              <span className="text-brand">•</span> Deportes Intermitentes
              (Fútbol, Rugby, Hockey, Tenis).
            </li>
            <li className="flex gap-2">
              <span className="text-brand">•</span> Deportes Cíclicos (Natación,
              Ciclismo, Running).
            </li>
            <li className="flex gap-2">
              <span className="text-brand">•</span> Fuerza e Hipertrofia en
              Gimnasio.
            </li>
            <li className="flex gap-2">
              <span className="text-brand">•</span> Iniciación a la Fuerza
              (Infanto-Juvenil).
            </li>
            <li className="flex gap-2">
              <span className="text-brand">•</span> Entrenamientos HIIT y
              Domiciliarios.
            </li>
          </ul>
          <button className="text-text-muted text-sm font-bold uppercase border-b-2 border-brand-metal pb-1 group-hover:text-brand group-hover:border-brand transition-all">
            Solicitar Planificación
          </button>
        </div>
      </div>
    </Container>
  </section>
);

// --- BLOG ---
const Blog = () => (
  <section id="blog" className="py-24 relative z-10">
    <Container>
      <div className="flex justify-between items-end mb-12">
        <h2 className="text-3xl font-black text-white uppercase">
          Blog <span className="text-brand">.</span>
        </h2>
        <a
          href="#"
          className="text-brand-light text-sm font-bold uppercase tracking-wider border-b border-brand/30 hover:border-brand-light transition-all pb-1"
        >
          Ver todo
        </a>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: "El Rol del Odontólogo en Lesiones Musculares",
            cat: "Interdisciplina",
          },
          { title: "Entrenamiento de Fuerza en Diabetes Tipo 2", cat: "Salud" },
          { title: "Mitos del Dolor Lumbar y Peso Muerto", cat: "Biomecánica" },
        ].map((item, i) => (
          <article key={i} className="cursor-pointer group">
            <div className="aspect-video bg-dark-surface mb-4 overflow-hidden border border-dark-border rounded-sm relative">
              <div className="absolute inset-0 bg-brand/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay"></div>
              <div className="w-full h-full bg-dark-surface group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0 bg-[url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500')] bg-cover"></div>
            </div>
            <p className="text-brand-light text-[10px] font-bold uppercase mb-2">
              {item.cat}
            </p>
            <h3 className="text-xl font-bold text-white leading-tight group-hover:text-brand-light transition-colors">
              {item.title}
            </h3>
            <p className="text-text-muted text-xs mt-3 uppercase font-bold tracking-wider">
              Lectura de 5 min
            </p>
          </article>
        ))}
      </div>
    </Container>
  </section>
);

// --- CONTACTO (SIMPLIFICADO: 2 COLUMNAS) ---
const Contact = () => (
  <section
    id="contacto"
    className="py-24 relative z-10 bg-dark-surface border-t border-dark-border"
  >
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* COLUMNA 1: MAPA */}
        <div className="h-[300px] lg:h-auto bg-slate-900 grayscale invert contrast-125 relative rounded-lg overflow-hidden border border-dark-border group">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0168878894506!2d-58.38157048477038!3d-34.6037389804593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4aa9f0a6da5cd39d%3A0x8c89106063c8e873!2sObelisco!5e0!3m2!1ses!2sar!4v1649434850000!5m2!1ses!2sar"
            width="100%"
            height="100%"
            style={{ border: 0, opacity: 0.5 }}
            allowFullScreen=""
            loading="lazy"
            className="group-hover:opacity-70 transition-opacity"
          ></iframe>
          <div className="absolute bottom-4 left-4 bg-black/90 p-3 border-l-2 border-brand backdrop-blur-sm rounded-r-sm">
            <p className="text-white font-bold text-sm">
              <FaMapMarkerAlt className="inline mr-1 text-brand" /> Veltrix HQ
            </p>
            <p className="text-text-muted text-xs ml-4">Buenos Aires, Arg.</p>
          </div>
        </div>
        {/* COLUMNA 2: DATOS Y REDES */}
        <div className="space-y-8 py-4 flex flex-col justify-center">
          <div>
            <h2 className="text-3xl font-black text-white uppercase mb-4">
              Contacto <span className="text-brand">.</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              ¿Listo para transformar tu calidad de vida? Respondo personalmente
              a cada consulta.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-brand-metal/20 flex items-center justify-center text-brand-light rounded-lg border border-brand/20 group-hover:bg-brand/20 transition-all">
                <FaWhatsapp size={22} />
              </div>
              <div>
                <p className="text-xs text-text-muted uppercase font-bold mb-1">
                  WhatsApp Directo
                </p>
                <p className="text-white font-bold text-lg">
                  +54 9 11 1234 5678
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-brand-metal/20 flex items-center justify-center text-brand-light rounded-lg border border-brand/20 group-hover:bg-brand/20 transition-all">
                <FaEnvelope size={22} />
              </div>
              <div>
                <p className="text-xs text-text-muted uppercase font-bold mb-1">
                  Email
                </p>
                <p className="text-white font-bold text-lg">
                  contacto@veltrix.com
                </p>
              </div>
            </div>
          </div>
          <div className="pt-6 border-t border-dark-border">
            <p className="text-xs text-text-muted uppercase font-bold mb-4">
              Sígueme en redes
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 border border-dark-border flex items-center justify-center text-text-muted hover:text-white hover:bg-brand/20 hover:border-brand transition-all rounded-sm"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-dark-border flex items-center justify-center text-text-muted hover:text-white hover:bg-brand/20 hover:border-brand transition-all rounded-sm"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

// --- APP PRINCIPAL ---
const LandingPage = () => {
  return (
    <div>
      <Hero />
      <About />
      <Combos />
      <Academia />
      <Services />
      <Blog />
      <Contact />
    </div>
  );
};

export default LandingPage;
