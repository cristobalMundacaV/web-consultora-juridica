import { useState } from 'react';
import { Expand } from 'lucide-react';
import ModalImagen from '../common/ModalImagen';
import RevealOnScroll from '../common/RevealOnScroll';
import { getMediaUrl } from '../../utils/media';

function GaleriaServicio({ imagenes = [], tituloServicio }) {
    const [imagenActiva, setImagenActiva] = useState(null);

    if (!imagenes.length) return null;

    const obtenerUrlImagen = (imagen) => {
    if (!imagen?.imagen) return null;
    return getMediaUrl(imagen.imagen);
    };

    return (
    <>
        <section className="mx-auto max-w-6xl px-6 py-20">
        <RevealOnScroll className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#B98A4A]">
            Material de apoyo
            </p>
            <h2 className="text-3xl font-bold text-[#1F1A17] md:text-4xl">
            Información complementaria del servicio
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[#6B4A2D]">
            Esta sección reúne antecedentes, material explicativo o referencias asociadas al servicio, para comprender mejor su alcance y aplicación.
            </p>
        </RevealOnScroll>

        <div className="space-y-10">
            {imagenes.map((item, index) => {
            const urlImagen = obtenerUrlImagen(item);
            const invertido = index % 2 !== 0;

            return (
                <RevealOnScroll key={item.id} amount={0.2} delay={index * 0.04}>
                <article className="overflow-hidden rounded-[2rem] border border-[#E5D8C8] bg-[#FFFFFF] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="grid md:grid-cols-2">
                  {/* Imagen */}
                    <div
                    className={`relative min-h-[320px] overflow-hidden md:min-h-[340px] ${
                        invertido ? 'md:order-2' : 'md:order-1'
                    }`}
                    >
                    <button
                        type="button"
                        onClick={() => setImagenActiva(item)}
                        className="group absolute inset-0 block h-full w-full overflow-hidden"
                    >
                        <img
                        src={urlImagen}
                        alt={item.titulo || tituloServicio}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 flex items-center justify-center bg-[#3B2416]/0 transition duration-300 group-hover:bg-[#3B2416]/20">
                        <div className="translate-y-2 rounded-full bg-[#FFFFFF]/90 p-3 text-[#1F1A17] opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            <Expand className="h-5 w-5" />
                        </div>
                        </div>
                    </button>
                    </div>

                  {/* Texto */}
                    <div
                    className={`flex items-center bg-[#3B2416] p-8 text-[#FFFFFF] md:p-10 ${
                        invertido ? 'md:order-1' : 'md:order-2'
                    }`}
                    >
                    <div className="max-w-md">

                        <h3 className="text-2xl font-bold text-[#FFFFFF] md:text-3xl">
                        {item.titulo || 'Vista del servicio'}
                        </h3>

                        <p className="mt-5 text-base leading-8 text-[#E5D8C8]">
                        {item.descripcion ||
                            `Material relacionado con el servicio ${tituloServicio}, utilizado para aportar contexto o información complementaria.`}
                        </p>
                    </div>
                    </div>
                </div>
                </article>
                </RevealOnScroll>
            );
            })}
        </div>
        </section>

        <ModalImagen
        abierto={!!imagenActiva}
        imagen={imagenActiva ? obtenerUrlImagen(imagenActiva) : null}
        alt={imagenActiva?.titulo || tituloServicio}
        onClose={() => setImagenActiva(null)}
        />
    </>
    );
}

export default GaleriaServicio;
