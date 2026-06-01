import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import 'swiper/css';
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

  const puedeNavegar = proyectos.length > 1;

  const irASlide = (direccion) => {
    const swiper = swiperRef.current;

    if (!swiper || proyectos.length <= 1 || animandoRef.current) {
      return;
    }

    animandoRef.current = true;

    if (direccion === 'next') {
      if (swiper.isEnd) {
        swiper.slideTo(0, 500);
      } else {
        swiper.slideNext(500);
      }
    } else if (swiper.isBeginning) {
      swiper.slideTo(Math.max(proyectos.length - 1, 0), 500);
    } else {
      swiper.slidePrev(500);
    }

    setTimeout(() => {
      animandoRef.current = false;
    }, 520);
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
    <section id="metodologia" className="bg-[#F8F3EC] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <TituloSeccion
          subtitulo="Metodología"
          titulo="Una forma de trabajo clara, ordenada y confidencial"
          descripcion="Abordamos cada caso con responsabilidad técnica, levantamiento de antecedentes, análisis jurídico y acompañamiento profesional para que cada institución pueda tomar decisiones con mayor seguridad."
        />

        {cargando && (
          <p className="mt-10 text-center text-[#6B4A2D]">
            Cargando metodología...
          </p>
        )}

        {error && (
          <p className="mt-10 text-center text-red-600">
            {error}
          </p>
        )}

        {!cargando && !error && proyectos.length === 0 && (
          <p className="mt-10 text-center text-[#6B4A2D]">
            Aún no hay elementos cargados.
          </p>
        )}

        {!cargando && !error && proyectos.length > 0 && (
          <div className="carousel-legal-shell mt-12">
            {puedeNavegar && (
              <div className="carousel-legal-controls">
                <button
                  type="button"
                  onClick={() => irASlide('prev')}
                  className="carousel-nav-button carousel-nav-prev"
                  aria-label="Ver etapa anterior"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => irASlide('next')}
                  className="carousel-nav-button carousel-nav-next"
                  aria-label="Ver siguiente etapa"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}

            <Swiper
              modules={[Pagination]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              pagination={{ clickable: true }}
              slidesPerView={1}
              spaceBetween={20}
              speed={500}
              watchOverflow
              className="carousel-legal-swiper servicios-swiper"
              breakpoints={{
                768: {
                  slidesPerView: 2,
                  spaceBetween: 24,
                },
                1180: {
                  slidesPerView: 3,
                  spaceBetween: 28,
                },
              }}
            >
              {proyectos.map((proyecto) => (
                <SwiperSlide key={proyecto.id}>
                  <div className="h-full w-full">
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