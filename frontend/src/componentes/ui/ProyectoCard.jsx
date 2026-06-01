import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Expand, Layers3 } from 'lucide-react';
import ModalImagen from '../common/ModalImagen';
import { getMediaUrl } from '../../utils/media';

function ProyectoCard({ proyecto }) {
  const [modalImagenAbierta, setModalImagenAbierta] = useState(false);

  const urlImagenTrabajo = getMediaUrl(proyecto?.imagen);
  const layoutIdImagen = `proyecto-imagen-${proyecto.id}`;

  return (
    <>
      <motion.div
        className="group flex h-full flex-col rounded-[2rem] border border-[#E5D8C8] bg-[#FFFFFF] p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        {urlImagenTrabajo && (
          <div className="mb-5 overflow-hidden rounded-2xl bg-[#F8F3EC]">
            <motion.button
              type="button"
              layoutId={layoutIdImagen}
              onClick={() => setModalImagenAbierta(true)}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl"
            >
              <img
                src={urlImagenTrabajo}
                alt={proyecto.titulo}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-xl object-cover transition duration-500 group-hover:scale-[1.02]"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-[#3B2416]/0 transition duration-300 group-hover:bg-[#3B2416]/20">
                <div className="translate-y-2 rounded-full bg-[#FFFFFF]/90 p-3 text-[#1F1A17] opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Expand className="h-5 w-5" />
                </div>
              </div>
            </motion.button>
          </div>
        )}

        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex w-fit rounded-full bg-[#F8F3EC] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#6B4A2D]">
            {proyecto.tipo_proyecto}
          </span>

          {proyecto.destacado && (
            <span className="inline-flex rounded-full bg-[#B98A4A]/15 px-3 py-1 text-xs font-semibold text-[#6B4A2D]">
              Destacado
            </span>
          )}
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-[#1F1A17]">
          <Link
            to={`/proyectos/${proyecto.slug}`}
            className="transition hover:text-[#6B4A2D]"
          >
            {proyecto.titulo}
          </Link>
        </h3>

        <p className="mb-5 mt-3 text-sm leading-7 text-[#6B4A2D] sm:text-base">
          {proyecto.descripcion_corta}
        </p>

        {proyecto.tecnologias && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl bg-[#F8F3EC] px-4 py-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] shadow-sm">
              <Layers3 className="h-5 w-5 text-[#6B4A2D]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B98A4A]">
                Tecnologias
              </p>
              <p className="text-sm text-[#6B4A2D]">
                {proyecto.tecnologias}
              </p>
            </div>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            to={`/proyectos/${proyecto.slug}`}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#3B2416] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#6B4A2D] sm:w-auto"
          >
            Ver detalles
          </Link>

          {proyecto.url_proyecto && (
            <a
              href={proyecto.url_proyecto}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E5D8C8] px-5 py-3 text-sm font-semibold text-[#6B4A2D] transition hover:border-[#B98A4A] hover:bg-[#F8F3EC] sm:w-auto"
            >
              Ver proyecto
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </motion.div>

      <ModalImagen
        abierto={modalImagenAbierta}
        imagen={urlImagenTrabajo}
        alt={proyecto.titulo}
        onClose={() => setModalImagenAbierta(false)}
        layoutId={layoutIdImagen}
      />
    </>
  );
}

export default ProyectoCard;
