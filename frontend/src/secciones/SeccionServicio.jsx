import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import TituloSeccion from '../componentes/ui/TituloSeccion';
import ServicioCard from '../componentes/ui/ServicioCard';
import { obtenerServicios } from '../services/serviciosService';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../styles/swiper-carousel.css';

function SeccionServicio() {
  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const puedeUsarLoop = servicios.length > 1;
  const usaAnchoCompleto = servicios.length > 3;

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
          <p className="text-center text-[#6B4A2D]">Cargando servicios...</p>
        )}

        {error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {!cargando && !error && servicios.length > 0 && (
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
            <Swiper
              modules={[Navigation, Pagination]}
              navigation
              loop={puedeUsarLoop}
              loopedSlides={1}
              loopAdditionalSlides={1}
              centeredSlides={false}
              pagination={{ clickable: true }}
              spaceBetween={20}
              slidesPerView={usaAnchoCompleto ? 'auto' : 1}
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
              {servicios.map((servicio) => (
                <SwiperSlide
                  key={servicio.id}
                  className={`h-auto flex ${
                    usaAnchoCompleto ? 'swiper-carousel-slide-fixed' : ''
                  }`}
                >
                  <div className="h-full w-full px-1 pb-2">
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
