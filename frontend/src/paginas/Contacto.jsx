import { useEffect, useState } from 'react';
import { useToast } from '../context/ToastContext';
import { enviarMensajeContacto } from '../services/contactoService';
import BarraNavegacion from '../componentes/layout/BarraNavegacion';
import Footer from '../componentes/layout/Footer';
import { obtenerPerfilEmpresa } from '../services/coreService';
import RevealOnScroll from '../componentes/common/RevealOnScroll';

function Contacto() {
  const [perfil, setPerfil] = useState(null);
  const [cargandoPerfil, setCargandoPerfil] = useState(true);
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    mensaje: '',
  });
  const [errores, setErrores] = useState({});

  const { mostrarExito, mostrarError, mostrarCargando, ocultarToast } = useToast();

  useEffect(() => {
    const cargarPerfil = async () => {
      try {
        const data = await obtenerPerfilEmpresa();
        setPerfil(data);
      } catch (error) {
        console.error('Error al cargar el perfil:', error);
      } finally {
        setCargandoPerfil(false);
      }
    };

    cargarPerfil();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrores((prev) => {
      if (!prev[name]) return prev;
      const nuevosErrores = { ...prev };
      delete nuevosErrores[name];
      return nuevosErrores;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const camposRequeridos = [
      'nombre',
      'email',
      'mensaje',
    ];

    const nuevosErrores = camposRequeridos.reduce((acc, campo) => {
      if (!form[campo]?.trim()) {
        acc[campo] = true;
      }
      return acc;
    }, {});

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      mostrarError('Hay uno o mas campos vacios.');
      return;
    }

    try {
      setErrores({});
      mostrarCargando();

      const payload = {
        nombre: form.nombre,
        correo: form.email,
        mensaje: form.mensaje,
      };

      const respuesta = await enviarMensajeContacto(payload);

      ocultarToast();
      if (respuesta?.correo_enviado === false) {
        mostrarError(respuesta.mensaje || 'Tu mensaje se guardo, pero no se pudieron enviar los correos.');
      } else {
        mostrarExito(respuesta?.mensaje || 'Mensaje enviado correctamente.');
        setForm({
          nombre: '',
          email: '',
          mensaje: '',
        });
      }
    } catch (error) {
      console.error(error);
      ocultarToast();
      mostrarError('No se pudo enviar el mensaje.');
    }
  };

  return (
    <>
      <BarraNavegacion perfil={perfil} cargando={cargandoPerfil} />
      <section className="min-h-screen overflow-x-hidden bg-[#F8F3EC] pb-20 pt-24 sm:pt-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealOnScroll className="mb-12 text-center sm:mb-14">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#B98A4A]">
              Contacto
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-[#1F1A17] md:text-5xl">
              Hablemos de su caso o requerimiento institucional
            </h1>
            <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#6B4A2D] sm:text-base">
              Cuéntenos brevemente qué necesita y nos pondremos en contacto para orientar el siguiente paso de forma clara y confidencial.
            </p>
          </RevealOnScroll>

          <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10">
            <RevealOnScroll className="min-w-0" delay={0.06}>
              <div className="mx-auto w-full max-w-xl rounded-[2rem] bg-[#3B2416] p-7 text-[#FFFFFF] shadow-2xl sm:p-8 lg:max-w-none lg:p-10">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#B98A4A]">
                  Conversemos
                </p>

                <h2 className="text-2xl font-semibold leading-tight sm:text-3xl">
                  Asesoría jurídica clara, confidencial y especializada.
                </h2>

                <p className="mt-6 text-base leading-8 text-[#E5D8C8]">
                  Si su institución, colegio o empresa requiere apoyo en investigaciones internas, Ley Karin, materias laborales o administrativas, podemos acompañarle con una mirada profesional y responsable.
                </p>

                <div className="mt-10 space-y-6">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#B98A4A]">
                      Correo
                    </p>
                    <p className="mt-2 break-words text-lg leading-8 text-[#FFFFFF]">
                      {perfil?.correo || 'contacto@tusitio.cl'}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#B98A4A]">
                      Tiempo de respuesta
                    </p>
                    <p className="mt-2 text-lg text-[#FFFFFF]">
                      Dentro de 24 horas habiles
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#B98A4A]">
                      Atendemos a
                    </p>
                    <p className="mt-2 text-lg leading-8 text-[#FFFFFF]">
                      Colegios, empresas, instituciones y equipos directivos
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll className="min-w-0" delay={0.12}>
              <div className="mx-auto w-full max-w-xl rounded-[2rem] border border-[#E5D8C8] bg-[#FFFFFF] p-6 shadow-xl sm:p-8 lg:max-w-none lg:p-10">
                <h3 className="text-2xl font-bold text-[#1F1A17]">
                  ¿Listo para el primer paso?
                </h3>

                <p className="mt-3 text-base leading-7 text-[#6B4A2D]">
                  Complete el formulario y cuéntenos brevemente qué necesita.
                </p>

                <form
                  id="form-contacto"
                  tabIndex="-1"
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                >
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#6B4A2D]">
                      Nombre
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      placeholder="Su nombre"
                      value={form.nombre}
                      onChange={handleChange}
                      className={`w-full rounded-2xl border px-4 py-3 text-[#1F1A17] outline-none transition focus:ring-4 ${
                        errores.nombre
                          ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-100'
                          : 'border-[#E5D8C8] focus:border-[#B98A4A] focus:ring-[#E5D8C8]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#6B4A2D]">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="tu@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className={`w-full rounded-2xl border px-4 py-3 text-[#1F1A17] outline-none transition focus:ring-4 ${
                        errores.email
                          ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-100'
                          : 'border-[#E5D8C8] focus:border-[#B98A4A] focus:ring-[#E5D8C8]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#6B4A2D]">
                      Mensaje
                    </label>
                    <textarea
                      name="mensaje"
                      placeholder="Cuéntenos brevemente el caso o requerimiento institucional..."
                      value={form.mensaje}
                      onChange={handleChange}
                      rows={6}
                      className={`w-full rounded-2xl border px-4 py-3 text-[#1F1A17] outline-none transition focus:ring-4 ${
                        errores.mensaje
                          ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-100'
                          : 'border-[#E5D8C8] focus:border-[#B98A4A] focus:ring-[#E5D8C8]'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-2xl bg-[#3B2416] py-4 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#6B4A2D]"
                  >
                    Enviar mensaje
                  </button>
                </form>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
      <Footer perfil={perfil} cargando={cargandoPerfil} />
    </>
  );
}

export default Contacto;
