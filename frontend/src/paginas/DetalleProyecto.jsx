import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { obtenerDetalleProyecto } from '../services/proyectosService';
import { obtenerPerfilEmpresa } from '../services/coreService';
import RevealOnScroll from '../componentes/common/RevealOnScroll';
import ModalImagen from '../componentes/common/ModalImagen';
import GaleriaProyecto from '../componentes/ui/GaleriaProyecto';
import Footer from '../componentes/layout/Footer';
import { getMediaUrl } from '../utils/media';

function DetalleProyecto() {
  const { slug } = useParams();
  const [perfil, setPerfil] = useState(null);
  const [proyecto, setProyecto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [modalImagenAbierta, setModalImagenAbierta] = useState(false);

  useEffect(() => {
    const cargarProyecto = async () => {
      try {
        const data = await obtenerDetalleProyecto(slug);
        setProyecto(data);
      } catch (err) {
        console.error(err);
        setError('No se pudo cargar el proyecto.');
      } finally {
        setCargando(false);
      }
    };

    cargarProyecto();
  }, [slug]);

  useEffect(() => {
    const cargarPerfil = async () => {
      try {
        const data = await obtenerPerfilEmpresa();
        setPerfil(data);
      } catch (err) {
        console.error('No se pudo cargar el perfil.', err);
      }
    };

    cargarPerfil();
  }, []);

  const urlImagen = getMediaUrl(proyecto?.imagen);
  const layoutIdImagen = proyecto ? `proyecto-detalle-imagen-${proyecto.id}` : 'proyecto-detalle-imagen';

  if (cargando) {
    return (
      <div className="flex min-h-screen items-center justify-center text-[#6B4A2D]">
        Cargando metodología...
      </div>
    );
  }

  if (error || !proyecto) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-3xl font-bold text-[#1F1A17]">Información no encontrada</h1>
        <p className="text-[#6B4A2D]">{error || 'No pudimos encontrar esta información.'}</p>
        <Link
          to="/"
          className="rounded-full bg-[#3B2416] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#6B4A2D]"
        >
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1F1A17]">
      <section className="bg-[#3B2416] text-[#FFFFFF]">
        <RevealOnScroll className="mx-auto max-w-6xl px-6 py-20">
          <Link
            to="/"
            className="mb-8 inline-block text-sm font-medium text-[#E5D8C8] transition hover:text-[#FFFFFF]"
          >
            ← Volver
          </Link>

          <div className="grid items-center gap-12 md:grid-cols-2">
            <RevealOnScroll delay={0.06}>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#B98A4A]">
                Metodología{proyecto.tipo_proyecto ? ` - ${proyecto.tipo_proyecto}` : ''}
              </p>

              <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                {proyecto.titulo}
              </h1>

              <div className="mt-6 space-y-5 text-lg leading-8 text-[#E5D8C8]">
                <p>
                  {proyecto.descripcion_larga || proyecto.descripcion_corta}
                </p>

                {proyecto.tecnologias && (
                  <p>
                    <span className="font-semibold text-[#FFFFFF]">Enfoque:</span>{' '}
                    {proyecto.tecnologias}
                  </p>
                )}
              </div>
            </RevealOnScroll>

            {urlImagen && (
              <RevealOnScroll delay={0.12}>
              <div className="relative flex min-h-[460px] items-center justify-end md:min-h-[500px]">
                <div className="relative w-[135%] translate-x-16 md:w-[125%] md:translate-x-24">
                  <div className="relative rounded-2xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/5 p-2 shadow-[0_30px_80px_rgba(0,0,0,0.9)] backdrop-blur-sm">
                    <motion.button
                      type="button"
                      layoutId={layoutIdImagen}
                      onClick={() => setModalImagenAbierta(true)}
                      className="group relative block w-full overflow-hidden rounded-xl"
                    >
                      <img
                        src={urlImagen}
                        alt={proyecto.titulo}
                        className="h-auto w-full rounded-xl object-contain"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-[#3B2416]/0 transition duration-300 group-hover:bg-[#3B2416]/20">
                        <div className="translate-y-2 rounded-full bg-[#FFFFFF]/90 p-3 text-[#1F1A17] opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <Expand className="h-5 w-5" />
                        </div>
                      </div>
                    </motion.button>
                  </div>
                </div>
              </div>
              </RevealOnScroll>
            )}
          </div>
        </RevealOnScroll>
      </section>

      <GaleriaProyecto
        imagenes={proyecto.imagenes || []}
        tituloProyecto={proyecto.titulo}
      />

      <RevealOnScroll className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#3B2416] px-8 py-14 text-center text-[#FFFFFF] shadow-2xl md:px-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#B98A4A]">
            Sigamos avanzando
          </p>

          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            ¿Necesita orientación para su institución?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#E5D8C8]">
            Podemos acompañarle con una asesoría jurídica clara, confidencial y especializada, orientada a entregar respaldo en cada etapa del proceso.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contacto"
              className="rounded-full bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#3B2416] transition hover:bg-[#E5D8C8]"
            >
              Solicitar orientación
            </Link>

            {proyecto.url_proyecto && (
              <a
                href={proyecto.url_proyecto}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#FFFFFF]/20 px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#FFFFFF]/10"
              >
                Ver enlace
              </a>
            )}
          </div>
        </div>
      </RevealOnScroll>
      <ModalImagen
        abierto={modalImagenAbierta}
        imagen={urlImagen}
        alt={proyecto.titulo}
        onClose={() => setModalImagenAbierta(false)}
        layoutId={layoutIdImagen}
      />
      <Footer perfil={perfil} />
    </div>
  );
}

export default DetalleProyecto;
