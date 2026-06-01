import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getMediaUrl } from '../../utils/media';

function ServicioCard({ servicio }) {
  const urlImagen = getMediaUrl(servicio?.imagen);

  return (
    <motion.article
      className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#E5D8C8] bg-[#FFFFFF] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <div className="relative overflow-hidden bg-[#F8F3EC]">
        {urlImagen ? (
          <img
            src={urlImagen}
            alt={servicio.titulo}
            loading="lazy"
            decoding="async"
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-60"
          />
        ) : (
          <div className="flex h-56 items-center justify-center bg-gradient-to-br from-[#F8F3EC] to-[#E5D8C8] sm:h-60">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFFFFF] text-lg font-bold text-[#6B4A2D] shadow-sm">
              {servicio.icono ? servicio.icono.slice(0, 2).toUpperCase() : 'SR'}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-semibold text-[#1F1A17]">
          {servicio.titulo}
        </h3>

        <p className="mt-3 flex-1 text-base leading-7 text-[#6B4A2D]">
          {servicio.descripcion_corta}
        </p>

        <div className="mt-6 flex items-center justify-between">
          <Link
            to={`/servicios/${servicio.slug}`}
            className="text-sm font-semibold text-[#3B2416] transition group-hover:text-[#B98A4A]"
          >
            Ver servicio
          </Link>

          <Link
            to={`/servicios/${servicio.slug}`}
            aria-label={`Ir al detalle de ${servicio.titulo}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F3EC] text-[#6B4A2D] transition group-hover:translate-x-1 group-hover:bg-[#E5D8C8]"
          >
            →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default ServicioCard;
