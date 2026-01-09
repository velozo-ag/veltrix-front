import React, { useLayoutEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// --- IMPORTAR PÁGINAS ---
// Estas son las páginas extensas que creamos en el paso anterior
import LandingPage from "./pages/LandingPage";
import PlanesPage from "./pages/PlanesPage";
import WorkshopsPage from "./pages/WorkshopsPage";
import ServiciosPage from "./pages/ServiciosPage";
import BlogPage from "./pages/BlogPage";

// --- IMPORTAR COMPONENTES GLOBALES ---
// Asegúrate de mover estos componentes a sus propios archivos
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LiveBackground from "./components/LiveBackground";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

// --- UTILIDAD: SCROLL TO TOP ---
// Fuerza el scroll hacia arriba al cambiar de ruta
const Wrapper = ({ children }) => {
  const location = useLocation();
  useLayoutEffect(() => {
    document.documentElement.scrollTo(0, 0);
  }, [location.pathname]);
  return children;
};

function App() {
  return (
    <Router>
      <Wrapper>
        {/* LAYOUT GLOBAL: El fondo y estilos base envuelven todo */}
        <div className="min-h-screen bg-dark-bg text-text-main font-sans selection:bg-brand/30 selection:text-white relative overflow-x-hidden">
          {/* Fondo Animado Persistente (No se recarga al cambiar de página) */}
          <LiveBackground />

          {/* Navbar Fijo */}
          <Navbar />

          {/* ÁREA DE CONTENIDO DINÁMICO */}
          <Routes>
            {/* Home (Landing Page limpia, solo con Hero, About, Resúmenes) */}
            <Route path="/" element={<LandingPage />} />

            {/* Páginas Internas Detalladas */}
            <Route path="/planes" element={<PlanesPage />} />
            <Route path="/workshops" element={<WorkshopsPage />} />
            <Route path="/servicios" element={<ServiciosPage />} />
            <Route path="/blog" element={<BlogPage />} />


            {/* Ruta 404 (Opcional, redirige a home por ahora) */}
            <Route path="*" element={<LandingPage />} />
          </Routes>

          {/* Footer Global */}
          <Footer />

          {/* Botón Flotante Global */}
          <FloatingWhatsApp />
        </div>
      </Wrapper>
    </Router>
  );
}

export default App;
