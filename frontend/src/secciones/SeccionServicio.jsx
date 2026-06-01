import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import TituloSeccion from '../componentes/ui/TituloSeccion';
import ServicioCard from '../componentes/ui/ServicioCard';
import { obtenerServicios } from '../services/serviciosService';

import 'swiper/css';
import 'swiper/css/pagination';
import '../styles/swiper-carousel.css';

function SeccionServicio() {
  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const swiperRef = useRef(null);
  const animandoRef = useRef(false);

  const puedeNavegar = servicios.length > 1;

  const irASlide = (direccion) => {
    const swiper = swiperRef.current;

    if (!swiper || servicios.length <= 1 || animandoRef.current) {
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
      swiper.slideTo(Math.max(servicios.length - 1, 0), 500);
    } else {
      swiper.slidePrev(500);
    }

    setTimeout(() => {
      animandoRef.current = false;
    }, 520);
  };

  useEffect(() => {
    const cargarServicios = async () => {
      try {
        const data = await obtenerServicios();
        setServicios(data);
      } catch (err) {
        console.error(err);
        setError('No se pudieron cargar los servicios.');
      } finally {
        setCargando(false);
      }
    };

    cargarServicios();
  }, []);

  return (
    <section id="servicios" className="bg-[#F8F3EC] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <TituloSeccion
          subtitulo="Servicios jurídicos"
          titulo="Acompañamiento legal para instituciones, colegios y empresas"
          descripcion="Entregamos asesoría especializada en materias laborales, administrativas e investigaciones internas, con un enfoque profesional, reservado y orientado a entregar claridad en cada etapa del proceso."
        />

        {cargando && (
          <p className="mt-10 text-center text-[#6B4A2D]">
            Cargando servicios...
          </p>
        )}

        {error && (
          <p className="mt-10 text-center text-red-600">
            {error}
          </p>
        )}

        {!cargando && !error && servicios.length === 0 && (
          <p className="mt-10 text-center text-[#6B4A2D]">
            Aún no hay servicios cargados.
          </p>
        )}

        {!cargando && !error && servicios.length > 0 && (
          <div className="carousel-legal-shell mt-12">
            {puedeNavegar && (
              <div className="carousel-legal-controls">
                <button
                  type="button"
                  onClick={() => irASlide('prev')}
                  className="carousel-nav-button carousel-nav-prev"
                  aria-label="Ver servicio anterior"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => irASlide('next')}
                  className="carousel-nav-button carousel-nav-next"
                  aria-label="Ver siguiente servicio"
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
                640: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 24,
                },
                1280: {
                  slidesPerView: 4,
                  spaceBetween: 28,
                },
              }}
            >
              {servicios.map((servicio) => (
                <SwiperSlide key={servicio.id}>
                  <div className="h-full w-full">
                    <ServicioCard servicio={servicio} />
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

export default SeccionServicio;