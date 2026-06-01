import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../styles/swiper-carousel.css';

import TituloSeccion from '../componentes/ui/TituloSeccion';
import {
  getProyectos,
  getProyectosDestacados,
} from '../services/proyectosService';
import ProyectoCard from '../componentes/ui/ProyectoCard';

function SeccionProyectos() {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const swiperRef = useRef(null);
  const animandoRef = useRef(false);
  const puedeUsarLoop = proyectos.length > 1;
  const usaAnchoCompleto = false;

  const irAProyecto = (direccion) => {
    const swiper = swiperRef.current;

    if (!swiper || proyectos.length <= 1 || animandoRef.current) {
      return;
    }

    animandoRef.current = true;

    if (direccion === 'next') {
      swiper.slideNext(500, false);
    } else {
      swiper.slidePrev(500, false);
    }

    setTimeout(() => {
      animandoRef.current = false;
    }, 500);
  };

  useEffect(() => {
    const cargarProyectos = async () => {
      try {
        const destacados = await getProyectosDestacados();

        if (destacados.length > 0) {
          setProyectos(destacados);
        } else {
          const todos = await getProyectos();
          setProyectos(todos);
        }
      } catch (err) {
        console.error(err);
        setError('No se pudo cargar la metodología.');
      } finally {
        setCargando(false);
      }
    };

    cargarProyectos();
  }, []);

  return (
    <section className="bg-[#F8F3EC] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <TituloSeccion
          subtitulo="Metodología"
          titulo="Una forma de trabajo clara, ordenada y confidencial"
          descripcion="Abordamos cada caso con responsabilidad técnica, levantamiento de antecedentes, análisis jurídico y acompañamiento profesional para que cada institución pueda tomar decisiones con mayor seguridad."
        />

        {cargando && (
          <p className="text-center text-[#6B4A2D]">Cargando metodología...</p>
        )}

        {error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {!cargando && !error && proyectos.length === 0 && (
          <p className="text-center text-[#6B4A2D]">
            Aún no hay información de metodología cargada.
          </p>
        )}

        {!cargando && !error && proyectos.length > 0 && (
          <div
            className={`relative ${
              usaAnchoCompleto ? 'swiper-carousel-full-width' : ''
            }`}
            style={
              usaAnchoCompleto
                ? { '--carousel-edge-color': '#F8F3EC' }
                : undefined
            }
          >
            <div className="proyectos-swiper-controls">
              <button
                type="button"
                onClick={() => irAProyecto('prev')}
                className="carousel-nav-button carousel-nav-prev"
                aria-label="Ver metodología anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => irAProyecto('next')}
                className="carousel-nav-button carousel-nav-next"
                aria-label="Ver siguiente metodología"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <Swiper
              modules={[Pagination]}
              loop={puedeUsarLoop}
              loopedSlides={1}
              loopAdditionalSlides={1}
              centeredSlides={false}
              speed={500}
              pagination={{ clickable: true }}
              spaceBetween={20}
              slidesPerView={usaAnchoCompleto ? 'auto' : 1}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              breakpoints={
                usaAnchoCompleto
                  ? undefined
                  : {
                      640: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                      },
                      768: {
                        slidesPerView: 2,
                        spaceBetween: 24,
                      },
                      1200: {
                        slidesPerView: 3,
                        spaceBetween: 24,
                      },
                    }
              }
              className="servicios-swiper h-full pb-14"
            >
              {proyectos.map((proyecto) => (
                <SwiperSlide
                  key={proyecto.id}
                  className={`h-auto flex ${
                    usaAnchoCompleto ? 'swiper-carousel-slide-fixed' : ''
                  }`}
                >
                  <div className="h-full w-full px-1 pb-2">
                    <ProyectoCard proyecto={proyecto} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    </section>
  );
}

export default SeccionProyectos;
