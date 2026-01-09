import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion'; // Asegúrate de tener framer-motion instalado
import { FaBars, FaTimes } from 'react-icons/fa';
import logo from '../assets/logo1.png';

const Container = ({ children, className = "" }) => (
  <div className={`w-full max-w-[1200px] mx-auto px-6 ${className}`}>
    {children}
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  // Función auxiliar para verificar ruta activa
  const isActive = (path) => location.pathname === path;

  // Cierra el menú al cambiar de ruta
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Bloquea el scroll cuando el menú está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Planes', path: '/planes' },
    { name: 'Workshops', path: '/workshops' },
    { name: 'Servicios', path: '/servicios' },
    { name: 'Blog', path: '/blog' }
  ];

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#02040a]/90 backdrop-blur-md transition-all duration-300">
        <Container className="h-20 flex justify-between items-center relative">
            
            {/* --- LOGO --- */}
            <Link to="/" className="flex items-center gap-1 group z-50"> 
                <img 
                    src={logo} 
                    alt="Veltrix Logo" 
                    className="w-10 h-10 sm:w-12 sm:h-12 object-contain mt-2 drop-shadow-[0_0_8px_rgba(59,130,246,0.6)] group-hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.8)] transition-all duration-300"
                />
                <span className="font-sans font-bold text-white tracking-widest text-lg sm:text-xl group-hover:text-brand-light transition-colors pt-1">
                    VELTRIX
                </span>
            </Link>
            
            {/* --- MENÚ DESKTOP (LG+) --- */}
            <div className="hidden lg:flex items-center gap-8">
                 {navLinks.map((item) => (
                     <Link 
                        key={item.name} 
                        to={item.path} 
                        className={`text-xs font-bold uppercase tracking-widest transition-colors relative py-2
                            ${isActive(item.path) ? 'text-brand-light' : 'text-slate-400 hover:text-white'}
                        `}
                     >
                         {item.name}
                         {isActive(item.path) && (
                             <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand shadow-[0_0_10px_#3b82f6]"></span>
                         )}
                     </Link>
                 ))}
            </div>
            
            {/* --- BOTONES DERECHA (Desktop & Mobile Trigger) --- */}
            <div className="flex items-center gap-4">
                {/* Botón Campus: Se oculta en pantallas muy pequeñas (xs) para dar lugar al menú */}
                <button className="hidden sm:block px-5 py-2 rounded-full border border-brand/40 text-brand-light hover:bg-brand hover:text-white hover:border-brand transition-all text-[10px] font-black uppercase tracking-widest shadow-lg shadow-brand/10">
                    Campus
                </button>

                {/* HAMBURGUESA (Mobile Only) */}
                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden text-white text-2xl p-2 focus:outline-none z-50"
                >
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

        </Container>

        {/* --- MENÚ MÓVIL (DESPLEGABLE) --- */}
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: '100vh' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="lg:hidden absolute top-20 left-0 w-full bg-[#02040a] border-t border-white/10 overflow-hidden flex flex-col items-center justify-start pt-12 gap-8 shadow-2xl"
                >
                    {/* Enlaces Móviles */}
                    <div className="flex flex-col items-center gap-6 w-full">
                        {navLinks.map((item) => (
                            <Link 
                                key={item.name} 
                                to={item.path} 
                                onClick={() => setIsOpen(false)}
                                className={`text-lg font-bold uppercase tracking-widest transition-colors w-full text-center py-2
                                    ${isActive(item.path) ? 'text-brand-light bg-white/5 border-l-4 border-brand' : 'text-slate-400 hover:text-white'}
                                `}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Botón Campus Móvil (Visible solo si se ocultó arriba o para reforzar) */}
                    <div className="w-full px-12 mt-4">
                        <button className="w-full px-6 py-4 rounded-lg bg-brand/10 border border-brand/40 text-brand-light hover:bg-brand hover:text-white transition-all text-xs font-black uppercase tracking-widest shadow-lg shadow-brand/10">
                            Ir al Campus
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </nav>
  );
};

export default Navbar;