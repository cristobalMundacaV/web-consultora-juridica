import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import useNavigateAndScroll from '../../hooks/useNavigateAndScroll';
import { getMediaUrl } from '../../utils/media';

function Navbar({ perfil, cargando = false }) {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const goTo = useNavigateAndScroll();
    const urlLogo = getMediaUrl(perfil?.logo);

    const handleIrAInicio = () => {
    goTo('/');
    setMenuAbierto(false);
    };

    const handleIrAContacto = () => {
    goTo('/contacto');
    setMenuAbierto(false);
    };

    const handleIrAServicios = () => {
    if (window.location.pathname !== '/') {
        goTo('/');
        setTimeout(() => {
        document.getElementById('servicios')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
        }, 150);
    } else {
        document.getElementById('servicios')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        });
    }

    setMenuAbierto(false);
    };

    const handleIrAQuienesSomos = () => {
    if (window.location.pathname !== '/') {
        goTo('/');
        setTimeout(() => {
        document.getElementById('quienes-somos')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
        }, 150);
    } else {
        document.getElementById('quienes-somos')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        });
    }

    setMenuAbierto(false);
    };

    return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#E5D8C8] bg-[#F8F3EC]/90 backdrop-blur">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button
            type="button"
            onClick={handleIrAInicio}
            className="flex items-center gap-3 text-left"
          >
            {cargando ? (
              <div className="h-12 w-12 animate-pulse rounded-xl bg-[#E5D8C8]" />
            ) : (
              <>
                {urlLogo && (
                  <img
                    src={urlLogo}
                    alt={perfil?.nombre_empresa || 'Logo empresa'}
                    className="h-12 w-auto object-contain"
                  />
                )}
              </>
            )}
          </button>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex">
            <button
              type="button"
              onClick={handleIrAInicio}
              className="text-sm font-medium text-[#6B4A2D] transition hover:text-[#1F1A17]"
            >
              Inicio
            </button>

            <button
              type="button"
              onClick={handleIrAServicios}
              className="text-sm font-medium text-[#6B4A2D] transition hover:text-[#1F1A17]"
            >
              Servicios
            </button>

            <button
              type="button"
              onClick={handleIrAQuienesSomos}
              className="text-sm font-medium text-[#6B4A2D] transition hover:text-[#1F1A17]"
            >
              Quiénes somos
            </button>

            <button
              type="button"
              onClick={handleIrAContacto}
              className="text-sm font-medium text-[#6B4A2D] transition hover:text-[#1F1A17]"
            >
              Contacto
            </button>


          </nav>

          <div className="ml-auto hidden md:block">
            <button
              type="button"
              onClick={handleIrAContacto}
              className="rounded-full bg-[#3B2416] px-5 py-2 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#6B4A2D]"
            >
              Agendar reunión
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuAbierto(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5D8C8] bg-[#FFFFFF] text-[#1F1A17] shadow-sm transition hover:bg-[#F8F3EC] md:hidden"
            aria-label="Abrir menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuAbierto && (
          <div className="fixed inset-0 z-[100] md:hidden">
            <motion.div
              className="absolute inset-0 bg-[#2A170E]/50 backdrop-blur-sm"
              onClick={() => setMenuAbierto(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            />

            <motion.div
              className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-[#FFFFFF] shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-[#E5D8C8] px-6 py-5">
                <div className="flex items-center gap-3">
                  {urlLogo && !cargando ? (
                    <img
                      src={urlLogo}
                      alt={perfil?.nombre_empresa || 'Logo empresa'}
                      className="h-10 w-auto object-contain"
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-lg bg-[#E5D8C8]" />
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setMenuAbierto(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5D8C8] text-[#1F1A17] transition hover:bg-[#F8F3EC]"
                  aria-label="Cerrar menú"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <motion.div
                className="flex h-[calc(100%-81px)] flex-col justify-between px-6 py-8"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.25, delay: 0.08 }}
              >
                <nav className="space-y-3">
                  <button
                    type="button"
                    onClick={handleIrAInicio}
                    className="block w-full rounded-2xl bg-[#F8F3EC] px-4 py-4 text-left text-base font-semibold text-[#1F1A17] transition hover:bg-[#E5D8C8]"
                  >
                    Inicio
                  </button>

                  <button
                    type="button"
                    onClick={handleIrAServicios}
                    className="block w-full rounded-2xl bg-[#F8F3EC] px-4 py-4 text-left text-base font-semibold text-[#1F1A17] transition hover:bg-[#E5D8C8]"
                  >
                    Servicios
                  </button>

                  <button
                    type="button"
                    onClick={handleIrAContacto}
                    className="block w-full rounded-2xl bg-[#F8F3EC] px-4 py-4 text-left text-base font-semibold text-[#1F1A17] transition hover:bg-[#E5D8C8]"
                  >
                    Contacto
                  </button>

                  <button
                    type="button"
                    onClick={handleIrAQuienesSomos}
                    className="block w-full rounded-2xl bg-[#F8F3EC] px-4 py-4 text-left text-base font-semibold text-[#1F1A17] transition hover:bg-[#E5D8C8]"
                  >
                    Quiénes somos
                  </button>
                </nav>

                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={handleIrAContacto}
                    className="w-full rounded-2xl bg-[#3B2416] px-5 py-4 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#6B4A2D]"
                  >
                    Solicitar contacto
                  </button>

                  <p className="text-sm leading-7 text-[#6B4A2D]">
                    Hablemos de su caso o requerimiento institucional y orientemos el siguiente paso con claridad.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
    );
}

export default Navbar;
