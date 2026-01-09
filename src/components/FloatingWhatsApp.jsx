import { FaWhatsapp } from "react-icons/fa";

const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/TU_NUMERO"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-50 group"
  >
    <div className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_4px_15px_rgba(37,211,102,0.4)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_4px_25px_rgba(37,211,102,0.6)]">
      <FaWhatsapp className="text-white text-3xl" />
    </div>
  </a>
);

export default FloatingWhatsApp;