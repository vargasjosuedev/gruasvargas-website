import { Link } from "react-router-dom";
import { FaTools, FaArrowLeft } from "react-icons/fa";

export default function Acc() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-900 px-6 text-center">
      
      <FaTools className="text-yellow-400 text-5xl mb-6" />

      <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
        Bajo Construcción
      </h1>

      <div className="w-12 h-[3px] bg-green-600 mb-6"></div>

      <p className="text-gray-300 max-w-md mb-10">
        Estamos trabajando para brindarte una mejor experiencia.
        Esta sección estará disponible próximamente.
      </p>

      <div className="flex gap-4">
        <Link
          to="/"
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3 transition"
        >
          Inicio
        </Link>

        <a
          href="/#contacto"
          className="border border-white/30 hover:border-yellow-400 text-white px-8 py-3 transition"
        >
          Contáctanos
        </a>
      </div>

      <div className="mt-12 flex items-center gap-2 text-gray-400">
        <FaArrowLeft size={14} />
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-white transition"
        >
          REGRESAR
        </Link>

        
      </div>
    </div>
  );
}
