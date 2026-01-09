import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo1.png'; // Importamos el mismo logo

const Container = ({ children, className = "" }) => (
  <div className={`w-full max-w-[1200px] mx-auto px-6 ${className}`}>
    {children}
  </div>
);

const Footer = () => (
    <footer className="bg-black py-16 border-t border-dark-border relative z-10 text-sm">
        <Container className="grid md:grid-cols-4 gap-12">
            <div className="space-y-4">
                {/* LOGO EN FOOTER */}
                <div className="flex items-center gap-2">
                    <img 
                        src={logo} 
                        alt="Veltrix Logo" 
                        className="w-8 h-8 object-contain"
                    />
                    <span className="text-white font-bold text-lg">VELTRIX</span>
                </div>
                <p className="text-text-muted text-xs leading-relaxed">
                    Transformando físicos mediante ciencia y biomecánica aplicada.
                </p>
            </div>
            <div>
                <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-6">Navegación</h4>
                <ul className="space-y-3 text-text-muted text-xs font-medium">
                    <li><Link to="/planes" className="hover:text-brand-light transition-colors">Planes de Entrenamiento</Link></li>
                    <li><Link to="/workshops" className="hover:text-brand-light transition-colors">Workshops Profesionales</Link></li>
                    <li><Link to="/servicios" className="hover:text-brand-light transition-colors">Servicios Kine</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-6">Legal</h4>
                <ul className="space-y-3 text-text-muted text-xs font-medium">
                    <li><a href="#" className="hover:text-brand-light transition-colors">Términos y Condiciones</a></li>
                    <li><a href="#" className="hover:text-brand-light transition-colors">Política de Privacidad</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-6">Newsletter</h4>
                <div className="flex">
                    <input type="email" placeholder="Tu email" className="bg-white/5 border border-dark-border px-3 py-2 text-white text-xs w-full focus:outline-none focus:border-brand rounded-l-sm font-bold" />
                    <button className="bg-brand px-4 py-2 text-white text-xs font-bold hover:bg-brand-dark rounded-r-sm">IR</button>
                </div>
            </div>
        </Container>
        <div className="mt-12 pt-8 border-t border-dark-border text-center">
             <p className="text-text-muted text-[10px] uppercase tracking-widest">© 2026 Veltrix Performance.</p>
        </div>
    </footer>
);

export default Footer;