import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function GruasRenta() {
  const items = [
    {
      title: "GRÚA GROVE 115 TONELADAS",
      desc: "Grúa de alta capacidad ideal para montajes industriales pesados y elevaciones de gran alcance.",
      images: [
        "/images/grua-grove-115-1.jpg",
        "/images/grua-grove-115-2.jpg",
        "/images/grua-grove-115-3.jpg",
        "/images/grua-grove-115-4.jpg",
        "/images/grua-grove-115-5.jpg",
      ],
    },
    {
      title: "GRÚA LIEBHERR LTM 1080 80 TONELADAS",
      desc: "Equipo versátil con excelente movilidad y precisión para trabajos en obra civil y estructuras metálicas.",
      images: [
        "/images/grua-liebherr-80-1.jpg",
        "/images/grua-liebherr-80-2.jpg",
        "/images/grua-liebherr-80-3.jpg",
        "/images/grua-liebherr-80-4.jpg",
        "/images/grua-liebherr-80-5.jpg",
      ],
    },
    {
      title: "GRÚA TODO TERRENO RT-865 65 TONELADAS",
      desc: "Grúa todo terreno de alto desempeño, diseñada para operar con seguridad en superficies irregulares y proyectos exigentes.",
      images: [
        "/images/grua-65-1.jpeg",
        "/images/grua-65-2.jpeg",
        "/images/grua-65-3.jpeg",
        "/images/grua-65-4.jpeg",
        "/images/grua-65-5.jpeg",
      ],
    },
    {
      title: "GRÚA LINK BELT HTC 855 55 TONELADAS",
      desc: "Grúa confiable y eficiente para elevaciones medianas en espacios urbanos y proyectos industriales.",
      images: [
        "/images/grua-linkbelt-55-1.jpg",
        "/images/grua-linkbelt-55-2.jpg",
        "/images/grua-linkbelt-55-3.jpg",
        "/images/grua-linkbelt-55-4.jpg",
        "/images/grua-linkbelt-55-5.jpg",
      ],
    },
    {
      title: "GRÚA LIEBHERR LTM 1050 50 TONELADAS",
      desc: "Grúa compacta con gran potencia, perfecta para trabajos donde se requiere maniobrabilidad y precisión.",
      images: [
        "/images/grua-liebherr-50-1.jpg",
        "/images/grua-liebherr-50-2.jpg",
        "/images/grua-liebherr-50-3.jpg",
        "/images/grua-liebherr-50-4.jpg",
        "/images/grua-liebherr-50-5.jpg",
      ],
    },
    {
      title: "GRÚA GROVE 50 TONELADAS",
      desc: "Grúa versátil y potente, ideal para trabajos de montaje, construcción y maniobras industriales de mediana capacidad.",
      images: [
        "/images/grua-grove-50-1.jpeg",
        "/images/grua-grove-50-2.jpeg",
      ],
    },

    {
      title: "GRÚA LINK BELT 30 TONELADAS",
      desc: "Grúa versátil de capacidad media, ideal para proyectos de construcción y mantenimiento industrial.",
      images: [
        "/images/grua-linkbelt-30-1.jpeg",
        "/images/grua-linkbelt-30-2.jpeg",
        "/images/grua-linkbelt-30-3.jpeg",
        "/images/grua-linkbelt-30-4.jpeg",
        "/images/grua-linkbelt-30-5.jpeg",
      ],
    },
    {
      title: "GRÚA INTERNACIONAL 36 TONELADAS",
      desc: "Equipo práctico y robusto, ideal para maniobras rápidas y trabajos generales de construcción.",
      images: [
        "/images/grua-internacional-36-1.jpg",
        "/images/grua-internacional-36-2.jpg",
        "/images/grua-internacional-36-3.jpg",
        "/images/grua-internacional-36-4.jpg",
        "/images/grua-internacional-36-5.jpg",
      ],
    },
    {
      title: "GRÚA CAMIÓN NATIONAL 30 TONELADAS",
      desc: "Grúa montada en camión, diseñada para operaciones versátiles con fácil desplazamiento entre obras.",
      images: [
        "/images/grua-camion-national-30-1.jpg",
        "/images/grua-camion-national-30-2.jpg",
        "/images/grua-camion-national-30-3.jpg",
        "/images/grua-camion-national-30-4.jpg",
        "/images/grua-camion-national-30-5.jpg",
      ],
    },
    {
      title: "GRÚA COMANDO 6X6 30 TONELADAS",
      desc: "Grúa todo terreno con tracción 6x6, ideal para terrenos difíciles y operaciones en zonas remotas.",
      images: [
        "/images/grua-comando-30-1.jpeg",
        "/images/grua-comando-30-2.jpeg",
        "/images/grua-comando-30-3.jpeg",
        "/images/grua-comando-30-4.jpeg",
        "/images/grua-comando-30-5.jpeg",
      ],
    },
    {
      title: "GRÚA LINK BELT HSP-8022 22 TONELADAS",
      desc: "Grúa confiable y maniobrable, perfecta para trabajos ligeros y de apoyo en construcción.",
      images: [
        "/images/grua-linkbelt-22-1.jpeg",
        "/images/grua-linkbelt-22-2.jpeg",
        "/images/grua-linkbelt-22-3.jpeg",
        "/images/grua-linkbelt-22-4.jpeg",
        "/images/grua-linkbelt-22-5.jpeg",
      ],
    },
    {
      title: "GRÚA GROVE TMS-520 20 TONELADAS",
      desc: "Grúa compacta y eficiente, perfecta para maniobras precisas, mantenimiento industrial y trabajos en espacios reducidos.",
      images: [
        "/images/grua-grove-20-1.jpeg",
        "/images/grua-grove-20-2.jpeg",
        "/images/grua-grove-20-3.jpeg",
        "/images/grua-grove-20-4.jpeg",
        "/images/grua-grove-20-5.jpeg",
      ],
    },
    {
      title: "GRÚA NATIONAL 800 18 TONELADAS",
      desc: "Equipo compacto para elevaciones ligeras y trabajos rápidos en espacios reducidos.",
      images: [
        "/images/grua-national-18-1.jpeg",
        "/images/grua-national-18-2.jpeg",
        "/images/grua-national-18-3.jpeg",
        "/images/grua-national-18-4.jpeg",
      ],
    },
    {
      title: "GRÚA FORD NATIONAL 562C 15 TONELADAS",
      desc: "Grúa montada en chasis Ford, adecuada para trabajos de carga ligera y maniobras urbanas.",
      images: [
        "/images/grua-ford-15-1.jpeg",
        "/images/grua-ford-15-2.jpeg",
        "/images/grua-ford-15-3.jpeg",
        "/images/grua-ford-15-4.jpeg",
        "/images/grua-ford-15-5.jpeg",
      ],
    },
    {
      title: "MANLIFT",
      desc: "Plataforma elevadora ideal para trabajos en altura en mantenimiento, construcción y operaciones industriales.",
      images: [
        "/images/manlift-1.jpeg",
      ],
    },
  ];


  const [selectedIndex, setSelectedIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const selected = items[selectedIndex];

  const nextImage = () => {
    setImageIndex((i) => (i + 1) % selected.images.length);
  };

  const prevImage = () => {
    setImageIndex((i) => (i - 1 + selected.images.length) % selected.images.length);
  };

  return (
    <div className="w-full pt-16 pb-24">

<div className="w-full flex justify-center">
  <div className="inline-block text-center">
    <h1 className="text-5xl font-extrabold tracking-tight text-black">
      GRÚAS EN RENTA
    </h1>

    <div className="mt-2 flex flex-col">
      <div className="h-2 bg-orange-500"></div>
      <div className="h-[2px] bg-white"></div>  
      <div className="h-2 bg-green-900"></div>
      <div className="h-[2px] bg-white"></div>  
      <div className="h-2 bg-green-700"></div>
    </div>
  </div>
</div>


      <div className="font-[Oswald] max-w-7xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-4">

        <div className="relative bg-black text-white p-12 rounded-xl shadow-2xl">
          <div className="absolute -top-4 left-6 bg-yellow-400 px-5 py-2 text-black font-bold text-sm rounded leading-tight">
            {selected.title}
          </div>

          <p className="mt-6 text-lg leading-relaxed text-gray-200">
            {selected.desc}
          </p>
        </div>

        <div className="relative shadow-2xl">
          <div className="w-full h-[330px] flex items-center bg-[#1f1f1f] relative">
            
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-500 text-black p-3 rounded-full shadow-lg transition z-10"
            >
              <FaArrowLeft size={18} />
            </button>

            <img
              src={selected.images[imageIndex]}
              className="max-h-full max-w-full mx-auto object-contain"
            />

            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-500 text-black p-3 rounded-full shadow-lg transition z-10"
            >
              <FaArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="font-[Oswald] max-w-7xl mx-auto mt-20 px-4 grid grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <div
            key={i}
            onClick={() => {
              setSelectedIndex(i);
              setImageIndex(0);
            }}
            className={`relative group rounded-xl overflow-hidden cursor-pointer shadow-xl 
              ${selectedIndex === i ? "ring-4 ring-yellow-400" : "opacity-60"}`}
          >
            <img
              src={item.images[0]}
              className="w-full h-44 object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10"></div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
              <span
                className="text-white font-extrabold block text-sm drop-shadow-lg"
                dangerouslySetInnerHTML={{
                  __html: item.title.replace(
                    /([\d.]+ TONELADAS)/,
                    "<br>$1"
                  ),
                }}
              ></span>

              {selectedIndex === i && (
                <div className="w-full h-[3px] bg-yellow-400 mt-1"></div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto mt-20 px-6 flex items-center gap-3">
        <FaArrowLeft className="text-yellow-400" size={20} />
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-black font-bold text-xl tracking-wide hover:text-yellow-600 transition"
        >
          REGRESAR
        </Link>
      </div>
    </div>
  );
}
