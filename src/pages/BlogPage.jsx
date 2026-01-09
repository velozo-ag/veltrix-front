import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaArrowRight, FaClock, FaTag } from 'react-icons/fa';

// --- COMPONENTE: TARJETA DE BLOG ---
const BlogPost = ({ image, category, date, title, excerpt, delay }) => (
    <motion.article 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: delay, duration: 0.5 }}
        className="flex flex-col bg-dark-surface border border-dark-border rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-brand/10 transition-all duration-300 group h-full"
    >
        {/* Imagen con Overlay y Zoom */}
        <div className="h-56 overflow-hidden relative">
            <img 
                src={image} 
                alt={title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-brand/20 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
            
            {/* Etiqueta Flotante */}
            <div className="absolute top-4 left-4 bg-dark-bg/90 backdrop-blur-sm border border-white/10 text-brand-light text-[10px] font-bold uppercase px-3 py-1 rounded-full flex items-center gap-2 shadow-lg">
                <FaTag className="text-[10px]" /> {category}
            </div>
        </div>

        {/* Contenido */}
        <div className="p-8 flex flex-col flex-grow relative">
            <div className="flex items-center justify-between text-xs text-text-muted mb-4 font-medium">
                <span>{date}</span>
                <div className="flex items-center gap-1">
                    <FaClock className="text-brand" /> 5 min
                </div>
            </div>
            
            <h2 className="text-xl font-bold text-white mb-4 leading-tight group-hover:text-brand-light transition-colors">
                {title}
            </h2>
            
            <p className="text-sm text-text-muted mb-6 flex-grow line-clamp-3 leading-relaxed">
                {excerpt}
            </p>
            
            {/* Link simulado */}
            <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between group-hover:border-brand/30 transition-colors">
                <span className="text-brand text-xs font-bold uppercase tracking-widest group-hover:text-white transition-colors cursor-pointer">Leer Artículo</span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white transition-all">
                    <FaArrowRight className="text-xs" />
                </div>
            </div>
        </div>
    </motion.article>
);

const BlogPage = () => {
  return (
    // Z-INDEX CORREGIDO: relative z-10 para asegurar visibilidad
    <div className="min-h-screen bg-dark-bg/80 text-text-main pt-24 pb-20 relative z-10">
      <div className="w-full max-w-[1200px] mx-auto px-6 space-y-16">
        
        {/* 1. HEADER + BUSCADOR */}
        <section className="flex flex-col md:flex-row justify-between items-end border-b border-dark-border pb-10 pt-20 relative z-10">
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-xl"
            >
                <span className="text-brand-light font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Knowledge Base</span>
                <h1 className="text-5xl font-serif italic text-white mb-4">
                    Journal <span className="text-transparent bg-clip-text bg-metallic-blue not-italic font-sans font-black motion-safe:animate-text-shine drop-shadow-[0_0_20px_rgba(0,91,234,0.8)] filter brightness-110">Veltrix.</span>
                </h1>
                <p className="text-text-muted text-lg leading-relaxed">
                    Ciencia aplicada al deporte. Artículos sobre biomecánica, nutrición deportiva y metodología del entrenamiento.
                </p>
            </motion.div>

            {/* Buscador Estilizado */}
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-8 md:mt-0 w-full md:w-auto relative"
            >
                <div className="relative group">
                    <input 
                        type="text" 
                        placeholder="Buscar tema..." 
                        className="bg-dark-surface border border-dark-border rounded-full pl-6 pr-12 py-3 text-sm w-full md:w-80 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand text-white transition-all placeholder:text-slate-600 shadow-lg" 
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand/10 rounded-full flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white transition-all cursor-pointer">
                        <FaSearch className="text-xs" />
                    </button>
                </div>
            </motion.div>
        </section>

        {/* 2. GRID DE ARTÍCULOS */}
        <section className="relative z-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Artículo 1: Kinesiología */}
                <BlogPost 
                    image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=500"
                    category="Kinesiología"
                    date="12 Ene 2026"
                    title="Biomecánica de la Rodilla: Prevención de LCA"
                    excerpt="Análisis profundo de los mecanismos de lesión del Ligamento Cruzado Anterior y protocolos de prevención basados en evidencia para deportistas de impacto."
                    delay={0.1}
                />

                {/* Artículo 2: Fitness / Hipertrofia */}
                <BlogPost 
                    image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500"
                    category="Fitness"
                    date="08 Ene 2026"
                    title="Hipertrofia: Tensión Mecánica vs Estrés Metabólico"
                    excerpt="¿Qué impulsa realmente el crecimiento muscular? Desglosamos los principios fisiológicos para que optimices tu programación de entrenamiento."
                    delay={0.2}
                />

                {/* Artículo 3: Nutrición */}
                <BlogPost 
                    image="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=500"
                    category="Nutrición"
                    date="02 Ene 2026"
                    title="Creatina y Rendimiento: Mitos y Verdades"
                    excerpt="Todo sobre el suplemento más estudiado. Dosis, timing y efectos reales en la fuerza y la potencia muscular según la ciencia actual."
                    delay={0.3}
                />
                
                {/* Artículo 4: Rehabilitación / Kine */}
                <BlogPost 
                    image="https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&q=80&w=500"
                    category="Rehabilitación"
                    date="28 Dic 2025"
                    title="Dolor de Hombro en Press Banca: Soluciones"
                    excerpt="Guía práctica para identificar y corregir errores técnicos y desbalances musculares que provocan pinzamiento subacromial en el gimnasio."
                    delay={0.4}
                />

                {/* Artículo 5: Nutrición */}
                <BlogPost 
                    image="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=500"
                    category="Nutrición"
                    date="20 Dic 2025"
                    title="Nutrición Estratégica para Pérdida de Grasa"
                    excerpt="Más allá del déficit calórico: cómo manipular los macronutrientes y el timing de las comidas para preservar la masa muscular durante la definición."
                    delay={0.5}
                />

                {/* Artículo 6: Fitness / Rendimiento */}
                <BlogPost 
                    image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=500"
                    category="Rendimiento"
                    date="15 Dic 2025"
                    title="La Ciencia del Descanso y la Supercompensación"
                    excerpt="Entrenar es solo el estímulo; la mejora ocurre en el descanso. Aprende a gestionar la fatiga y el sueño para maximizar tus resultados."
                    delay={0.6}
                />
            </div>
        </section>

        {/* 3. PAGINACIÓN / LOAD MORE */}
        <section className="flex justify-center relative z-10 pt-8">
            <button className="px-8 py-3 border border-dark-border rounded-full text-xs font-bold uppercase tracking-widest text-text-muted hover:text-white hover:border-brand hover:bg-brand/10 transition-all flex items-center gap-2">
                Cargar Más Artículos
            </button>
        </section>

      </div>
    </div>
  );
};

export default BlogPage;