function Footer({ perfil, cargando = false }) {
  const direccion = perfil?.direccion;
  const nombreEmpresa = cargando
    ? ''
    : perfil?.nombre_empresa || 'Plantilla Corporativa';
  const subtituloEmpresa = cargando
    ? ''
    : perfil?.subtitulo_hero ||
      'Asesoría jurídica especializada para instituciones, colegios y empresas.';
  const correo = cargando ? '' : perfil?.correo || 'Correo por definir';
  const telefono = cargando ? '' : perfil?.telefono || 'Teléfono por definir';

  const mapaUrl = direccion
    ? `https://www.google.com/maps?q=${encodeURIComponent(direccion)}&output=embed`
    : null;

  const googleMapsUrl = direccion
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion)}`
    : null;

  return (
    <footer className="mt-16 bg-[#3B2416] text-[#E5D8C8]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-[#FFFFFF]">
              {nombreEmpresa}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#E5D8C8]">
              {subtituloEmpresa}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-[#B98A4A]">
              Navegacion
            </h4>

            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#inicio" className="transition hover:text-[#FFFFFF]">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="transition hover:text-[#FFFFFF]">
                  Servicios
                </a>
              </li>
              <li>
                <a href="/contacto" className="transition hover:text-[#FFFFFF]">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-[#B98A4A]">
              Contacto
            </h4>

            <ul className="mt-4 space-y-2 text-sm text-[#E5D8C8]">
              <li>{correo}</li>
              <li>{telefono}</li>
              {direccion && <li>{direccion}</li>}
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-[#B98A4A]">
            Ubicacion
          </h4>

          {mapaUrl ? (
            <div className="mt-4">
              <div className="overflow-hidden rounded-2xl border border-[#6B4A2D] shadow-lg">
                <iframe
                  title="Mapa de ubicacion de la empresa"
                  src={mapaUrl}
                  className="h-64 w-full border-0 md:h-72"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              {googleMapsUrl && (
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm font-medium text-[#E5D8C8] transition hover:text-[#FFFFFF]"
                >
                  Abrir en Google Maps →
                </a>
              )}
            </div>
          ) : (
            <p className="mt-4 text-sm text-[#B98A4A]">
              {cargando ? '' : 'Ubicacion no configurada.'}
            </p>
          )}
        </div>

        <div className="mt-20 rounded-[2.5rem] border border-[#6B4A2D] bg-gradient-to-br from-[#4A2F1D] to-[#3B2416] px-5 py-16 text-center shadow-xl sm:px-6 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B98A4A]">
            ¿Que esperas?
          </p>

          <h4 className="mt-4 text-2xl font-semibold text-[#FFFFFF] sm:text-3xl md:text-4xl">
            ¿Necesita orientación jurídica para su institución?
          </h4>

          <p className="mx-auto mt-4 max-w-lg text-sm text-[#E5D8C8] md:text-base">
            Conversemos sobre el caso o requerimiento de su organización y evaluemos la mejor forma de acompañarle.
          </p>

          <a
            href="/contacto"
            className="mt-8 inline-flex w-full max-w-md items-center justify-center gap-3 rounded-full bg-[#FFFFFF] px-6 py-4 text-base font-semibold text-[#3B2416] transition hover:bg-[#E5D8C8] sm:w-auto sm:px-10 sm:text-lg"
          >
            <span className="whitespace-nowrap">Solicitar contacto</span>
            <span className="shrink-0 text-xl leading-none">→</span>
          </a>
        </div>

        <div className="my-8 h-px bg-[#6B4A2D]"></div>

        <div className="text-center text-xs text-[#B98A4A]">
          © {new Date().getFullYear()}{' '}
          {nombreEmpresa || ' '}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
