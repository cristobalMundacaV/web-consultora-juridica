import RevealOnScroll from '../componentes/common/RevealOnScroll';

function SeccionQuienesSomos() {
  return (
    <section id="quienes-somos" className="bg-[#F8F3EC] py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <RevealOnScroll>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#B98A4A]">
            Quiénes somos
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#1F1A17] md:text-4xl">
            Consultora jurídica especializada en derecho laboral y administrativo
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.08} className="mt-8 space-y-5 text-center">
          <p className="text-base leading-8 text-[#6B4A2D] sm:text-lg">
            Somos una consultora jurídica conformada por dos abogadas especialistas en derecho laboral y administrativo. Acompañamos a colegios, empresas e instituciones en investigaciones internas, procesos vinculados a Ley Karin, asesorías jurídicas y charlas de formación.
          </p>

          <p className="text-base leading-8 text-[#6B4A2D] sm:text-lg">
            Nuestro trabajo se basa en la confidencialidad, el análisis técnico y una mirada integral, contando además con apoyo psicosocial externo cuando el caso lo requiere.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export default SeccionQuienesSomos;
