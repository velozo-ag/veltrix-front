import React from "react";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptop,
  FaChalkboardTeacher,
  FaCertificate,
  FaPlayCircle,
  FaArrowRight,
  FaBolt,
  FaDumbbell,
  FaUserMd,
} from "react-icons/fa";

// --- COMPONENTE: TARJETA DE CURSO (Estilo Premium) ---
const CourseCard = ({
  category,
  title,
  description,
  modality,
  icon,
  delay,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: delay, duration: 0.5 }}
    className="group relative bg-dark-surface border border-dark-border p-8 rounded-2xl hover:border-accent/50 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/10 flex flex-col h-full"
  >
    {/* Etiqueta de Categoría */}
    <div className="absolute top-6 right-6">
      <span className="text-[10px] font-bold uppercase tracking-widest text-accent border border-accent/20 px-3 py-1 rounded-full bg-accent/5">
        {category}
      </span>
    </div>

    {/* Icono con Glow */}
    <div className="w-14 h-14 rounded-xl bg-dark-bg border border-white/5 flex items-center justify-center text-2xl text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner group-hover:text-accent">
      {icon}
    </div>

    {/* Contenido */}
    <div className="mb-6 flex-grow">
      <h3 className="text-2xl font-bold text-white mb-3 leading-tight group-hover:text-accent-light transition-colors">
        {title}
      </h3>
      <p className="text-text-muted text-sm leading-relaxed mb-4 border-b border-white/5 pb-4">
        {description}
      </p>
      <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
        <FaLaptop className="text-accent" />
        <span>
          Modalidad:{" "}
          <span className="text-white uppercase tracking-wider">
            {modality}
          </span>
        </span>
      </div>
    </div>

    {/* Botón */}
    <button className="w-full py-4 bg-white/5 rounded-lg border border-white/5 text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 group-hover:bg-accent group-hover:text-black group-hover:border-accent transition-all mt-auto">
      Ver Programa
      <FaArrowRight className="text-xs" />
    </button>
  </motion.div>
);

// --- COMPONENTE: CARACTERÍSTICA (METODOLOGÍA) ---
const Feature = ({ icon, title, desc, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: delay, duration: 0.5 }}
    className="flex flex-col items-center text-center p-8 border border-dark-border rounded-xl bg-dark-surface hover:border-accent/30 transition-colors group"
  >
    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 border border-accent/20">
      {icon}
    </div>
    <h4 className="text-white font-bold mb-3 uppercase text-sm tracking-wider">
      {title}
    </h4>
    <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

const WorkshopsPage = () => {
  return (
    // CONTENEDOR PRINCIPAL CON Z-INDEX PARA VISIBILIDAD
    <div className="min-h-screen bg-dark-bg/40 text-text-main pt-24 pb-20 relative z-10">
      {/* 1. HERO DE SECCIÓN */}
      <section className="relative py-20 overflow-hidden">
        {/* Fondo sutil dorado para diferenciar Academia */}
        <div className="absolute inset-0 bg-accent/5 radial-gradient opacity-30 pointer-events-none"></div>
        <div className="w-full max-w-[1200px] mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
              WORKSHOP: Formación Continua
            </span>
            <h1 className="text-5xl md:text-7xl font-serif italic text-white mb-6">
              Academia{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent-light to-accent motion-safe:animate-text-shine drop-shadow-[0_0_20px_rgba(255,170,0,0.8)] filter brightness-110">
                Veltrix.
              </span>
            </h1>
            <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
              Eleva tu carrera profesional. Cursos diseñados para entrenadores,
              kinesiólogos y profesionales de la salud que buscan ciencia
              aplicada, no teoría vacía.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="w-full max-w-[1200px] mx-auto pt-12 px-6 space-y-32 relative z-10">
        {/* 2. METODOLOGÍA (GRID 3 COLUMNAS) */}
        <section>
          <div className="flex items-center gap-4 mb-12 justify-center">
            <div className="h-[1px] w-12 bg-dark-border"></div>
            <h2 className="text-xl font-bold text-accent uppercase tracking-[0.2em]">
              ¿Cómo aprendemos?
            </h2>
            <div className="h-[1px] w-12 bg-dark-border"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Feature
              icon={<FaLaptop />}
              title="100% Online & En Vivo"
              desc="Clases vía Zoom con interacción directa. Si no puedes estar, todo el material queda grabado en nuestro Campus Virtual."
              delay={0.1}
            />
            <Feature
              icon={<FaCertificate />}
              title="Certificación"
              desc="Diploma de finalización al aprobar los exámenes y trabajos prácticos integradores. Valida tu conocimiento."
              delay={0.2}
            />
            <Feature
              icon={<FaChalkboardTeacher />}
              title="Docentes Expertos"
              desc="Aprende de profesionales activos en el campo del alto rendimiento y la rehabilitación clínica."
              delay={0.3}
            />
          </div>
        </section>

        {/* 3. LISTADO DE CURSOS (GRID) */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <div className="h-[1px] flex-grow bg-dark-border"></div>
            <h2 className="text-2xl font-black text-white uppercase tracking-widest">
              Oferta Académica
            </h2>
            <div className="h-[1px] flex-grow bg-dark-border"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <CourseCard
              category="Biomecánica"
              title="Análisis del Movimiento Aplicado"
              description="Desglose biomecánico de los patrones motores fundamentales. Optimización de palancas y prevención de lesiones en sala de musculación."
              modality="Online / Híbrido"
              icon={<FaBolt />}
              delay={0.1}
            />
            <CourseCard
              category="Alto Rendimiento"
              title="Levantamiento Olímpico de Pesas"
              description="Biomecánica del Snatch y Clean & Jerk. Fases de tirón, recepción y progresiones metodológicas para la enseñanza segura."
              modality="Presencial / Online"
              icon={<FaDumbbell />}
              delay={0.2}
            />
            <CourseCard
              category="Interdisciplina"
              title="Odontología y Lesiones Musculares"
              description="Curso único sobre la conexión entre la oclusión dental, la ATM y las cadenas musculares descendentes en deportistas."
              modality="Seminario Online"
              icon={<FaUserMd />}
              delay={0.3}
            />
            <CourseCard
              category="Nutrición"
              title="Suplementación Deportiva"
              description="Fundamentos para entrenadores. Cómo trabajar en sinergia con nutricionistas para optimizar el rendimiento y la composición corporal."
              modality="Online Grabado"
              icon={<FaPlayCircle />}
              delay={0.4}
            />
            <CourseCard
              category="Carrera"
              title="Personal Trainer Nivel 1"
              description="Formación integral: Evaluación, planificación y periodización del entrenamiento recreativo y estético. De cero a experto."
              modality="Anual"
              icon={<FaGraduationCap />}
              delay={0.5}
            />
          </div>
        </section>

        {/* 4. CTA FINAL */}
        <section className="relative z-10">
          <div className="bg-gradient-to-r from-accent/10 to-transparent border border-accent/20 rounded-2xl p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Decoración de fondo */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>

            <div className="text-center md:text-left relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">
                ¿Tienes dudas sobre qué curso elegir?
              </h3>
              <p className="text-text-muted text-sm">
                Escríbenos para recibir el programa detallado de cada
                capacitación.
              </p>
            </div>

            <button className="relative z-10 bg-accent text-black px-8 py-4 rounded-md font-bold uppercase tracking-widest hover:bg-white transition-colors shadow-lg shadow-accent/20 whitespace-nowrap flex items-center gap-3">
              Contactar Asesor <FaArrowRight />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default WorkshopsPage;
