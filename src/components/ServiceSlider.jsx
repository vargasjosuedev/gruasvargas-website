import { useEffect, useState } from "react";

export default function ServiceSlider() {
  const slides = [
    {
    image: "/images/service-bg.png",
    tag: "Filosofía",
    rating: "5.0",
    label: "EXCELENCIA",
    text: (
        <>
        La calidad en un producto o servicio no es lo que tú le pones…{" "}
        <span className="text-green-400 font-semibold">
            sino lo que el cliente obtiene.
        </span>
        </>
    ),
    author: "— Peter Drucker",
    },

    {
      image: "/images/service-bg-2.png",
      tag: "Compromiso",
      rating: "100%",
      label: "CONFIANZA",
      text: "Nuestro compromiso es brindar soluciones seguras, rápidas y eficientes en cada proyecto.",
      author: "— Grúas Vargas S.A.",
    },
    {
      image: "/images/service-bg-3.png",
      tag: "Experiencia",
      rating: "30+",
      label: "AÑOS",
      text: "Donde otros ven límites, nosotros vemos soluciones.",
      author: "— Grúas Vargas S.A.",
    },
  ];

  const [current, setCurrent] = useState(0);

  const goTo = (index) => {
    setCurrent((index + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => goTo(current + 1), 7000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="service-slider">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="overlay"></div>

          <div className="content-wrapper">
            <div className="tag">{slide.tag}</div>

            <div className="card">
              <div className="top">
                <div className="quote">“</div>
                <div className="badges">
                  <span className="rating">{slide.rating}</span>
                  <span className="label">{slide.label}</span>
                </div>
              </div>

              <p className="text">{slide.text}</p>
              <p className="author">{slide.author}</p>
            </div>
          </div>
        </div>
      ))}

      <div className="controls">
        <span className="prev" onClick={() => goTo(current - 1)}>
          &#10094;
        </span>
        <span className="next" onClick={() => goTo(current + 1)}>
          &#10095;
        </span>
      </div>

      <div className="indicators">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`dot ${i === current ? "active" : ""}`}
            onClick={() => goTo(i)}
          ></div>
        ))}
      </div>

      <style jsx>{`
        .service-slider {
          position: relative;
          width: 100%;
          height: 420px;
          overflow: hidden;
          color: #fff;
        }

        .slide {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 0.8s ease-in-out;
        }

        .slide.active {
          opacity: 1;
          z-index: 2;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.55);
        }

        .content-wrapper {
          position: relative;
          max-width: 1100px;
          margin: 0 auto;
          padding: 80px 24px;
        }

        .tag {
          position: absolute;
          top: 40px;
          left: 24px;
          background: #16a34a;
          color: #000;
          padding: 6px 14px;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .card {
          max-width: 520px;
          background: rgba(0, 0, 0, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 36px;
        }

        .top {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-bottom: 20px;
        }

        .quote {
          width: 60px;
          height: 60px;
          border: 2px solid #16a34a;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 36px;
          font-weight: 800;
        }

        .badges {
          display: flex;
          gap: 8px;
        }

        .rating {
          background: #16a34a;
          color: #000;
          padding: 4px 10px;
          font-weight: 700;
        }

        .label {
          border: 1px solid rgba(255, 255, 255, 0.3);
          padding: 4px 10px;
          font-size: 13px;
        }

        .text {
          font-size: 20px;
          line-height: 1.5;
          color: #e5e5e5;
        }

        .author {
          margin-top: 24px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .controls {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 5;
        }

        .controls span {
          pointer-events: auto;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          font-size: 32px;
          padding: 14px;
          cursor: pointer;
          user-select: none;
        }

        .prev {
          left: 15px;
        }

        .next {
          right: 15px;
        }

        .controls span:hover {
          color: #16a34a;
        }

        .indicators {
          position: absolute;
          bottom: 18px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #aaa;
          cursor: pointer;
        }

        .dot.active {
          background: #16a34a;
        }
      `}</style>
    </section>
  );
}
