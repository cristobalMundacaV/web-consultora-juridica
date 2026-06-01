import useNavigateAndScroll from '../hooks/useNavigateAndScroll';
import { getMediaUrl } from '../utils/media';

function HeroSeccion({ perfil, cargando }) {
  const goTo = useNavigateAndScroll();

  const urlImagenHero = getMediaUrl(perfil?.imagen_hero);

  const handleIrAContacto = () => {
    goTo('/contacto');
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
  };

  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden bg-[#3B2416] text-[#FFFFFF]"
    >
      <div className="absolute inset-0">
        {cargando ? (
          <div className="h-full w-full bg-[#4A2F1D]" />
        ) : urlImagenHero ? (
          <img
            src={urlImagenHero}
            alt={perfil?.titulo_hero || 'Imagen principal'}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-[#4A2F1D]" />
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#2A170E]/95 via-[#3B2416]/80 to-[#6B4A2D]/30" />

      <div className="relative mx-auto flex min-h-[auto] max-w-7xl items-center px-6 py-16 md:min-h-[calc(100vh-80px)] md:py-20">
        <div className="max-w-3xl">
          {cargando ? (
            <div className="animate-pulse">
              <div className="mb-4 h-4 w-40 rounded bg-[#6B4A2D]/80" />
              <div className="h-12 w-full max-w-xl rounded bg-[#6B4A2D]/80 md:h-16" />
              <div className="mt-4 h-12 w-5/6 rounded bg-[#3B2416]/80 md:h-16" />
              <div className="mt-6 h-5 w-full max-w-2xl rounded bg-[#6B4A2D]/80" />
              <div className="mt-3 h-5 w-4/5 rounded bg-[#3B2416]/80" />
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <div className="h-12 w-44 rounded-full bg-[#6B4A2D]/80" />
                <div className="h-12 w-40 rounded-full bg-[#3B2416]/80" />
              </div>
            </div>
          ) : (
            <>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#E5D8C8] sm:text-sm">
                {perfil?.rubro || 'RUBRO NO CONFIGURADO'}
              </p>

              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {perfil?.titulo_hero || 'Título no configurado'}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[#F8F3EC] sm:text-lg">
                {perfil?.subtitulo_hero || 'Subtítulo no configurado'}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={handleIrAContacto}
                  className="rounded-full bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#3B2416] transition hover:bg-[#E5D8C8] sm:w-auto"
                >
                  Solicitar orientación
                </button>

                <button
                  type="button"
                  onClick={handleIrAServicios}
                  className="rounded-full border border-[#FFFFFF]/40 px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#FFFFFF]/10 sm:w-auto"
                >
                  Ver servicios
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default HeroSeccion;
