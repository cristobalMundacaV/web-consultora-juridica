from django.core.management.base import BaseCommand

from servicios.models import Servicio
from proyectos.models import Proyecto


SERVICIOS_JURIDICOS = [
    {
        "titulo": "Investigaciones Ley Karin",
        "slug": "investigaciones-ley-karin",
        "descripcion_corta": (
            "Acompañamiento profesional en procesos de investigación vinculados "
            "a denuncias de acoso laboral, sexual o violencia en el trabajo."
        ),
        "descripcion_completa": (
            "Apoyamos a colegios, empresas e instituciones en el desarrollo de "
            "investigaciones conforme a la Ley Karin, resguardando la confidencialidad, "
            "el debido proceso y la correcta revisión de antecedentes."
        ),
        "icono": "LK",
        "destacado": True,
        "activo": True,
        "orden": 1,
    },
    {
        "titulo": "Investigaciones internas",
        "slug": "investigaciones-internas",
        "descripcion_corta": (
            "Apoyo en procedimientos internos que requieren análisis objetivo, "
            "orden documental y respaldo profesional."
        ),
        "descripcion_completa": (
            "Desarrollamos investigaciones internas para organizaciones que necesitan "
            "esclarecer situaciones laborales, administrativas o institucionales, "
            "entregando un proceso claro, reservado y documentado."
        ),
        "icono": "II",
        "destacado": True,
        "activo": True,
        "orden": 2,
    },
    {
        "titulo": "Asesoría en derecho laboral",
        "slug": "asesoria-derecho-laboral",
        "descripcion_corta": (
            "Orientación jurídica para la gestión de relaciones laborales, "
            "cumplimiento normativo y prevención de conflictos."
        ),
        "descripcion_completa": (
            "Asesoramos a empresas, colegios e instituciones en materias laborales, "
            "apoyando la toma de decisiones, la prevención de conflictos y el "
            "cumplimiento de obligaciones legales."
        ),
        "icono": "DL",
        "destacado": False,
        "activo": True,
        "orden": 3,
    },
    {
        "titulo": "Asesoría en derecho administrativo",
        "slug": "asesoria-derecho-administrativo",
        "descripcion_corta": (
            "Apoyo especializado en materias administrativas vinculadas a instituciones, "
            "procedimientos y gestión interna."
        ),
        "descripcion_completa": (
            "Entregamos orientación en materias de derecho administrativo, especialmente "
            "para organizaciones que requieren claridad jurídica en procesos internos, "
            "procedimientos institucionales o toma de decisiones administrativas."
        ),
        "icono": "DA",
        "destacado": False,
        "activo": True,
        "orden": 4,
    },
    {
        "titulo": "Charlas y capacitaciones",
        "slug": "charlas-capacitaciones",
        "descripcion_corta": (
            "Instancias formativas para equipos directivos, trabajadores, funcionarios "
            "y comunidades educativas."
        ),
        "descripcion_completa": (
            "Realizamos charlas y capacitaciones sobre Ley Karin, convivencia laboral, "
            "procedimientos internos, prevención de conflictos y buenas prácticas "
            "institucionales."
        ),
        "icono": "CC",
        "destacado": False,
        "activo": True,
        "orden": 5,
    },
    {
        "titulo": "Apoyo psicosocial externo",
        "slug": "apoyo-psicosocial-externo",
        "descripcion_corta": (
            "Trabajo complementario con profesional psicóloga externa cuando el caso "
            "requiere una mirada especializada adicional."
        ),
        "descripcion_completa": (
            "Contamos con apoyo psicosocial externo para complementar ciertos procesos, "
            "especialmente cuando la situación requiere evaluación, orientación o "
            "acompañamiento desde una perspectiva profesional adicional."
        ),
        "icono": "AP",
        "destacado": False,
        "activo": True,
        "orden": 6,
    },
]


METODOLOGIAS_JURIDICAS = [
    {
        "titulo": "Diagnóstico inicial",
        "slug": "diagnostico-inicial",
        "descripcion_corta": (
            "Analizamos la situación, identificamos necesidades y definimos el tipo "
            "de acompañamiento requerido."
        ),
        "descripcion_larga": (
            "El primer paso consiste en comprender el contexto del caso o requerimiento "
            "institucional. Revisamos la situación general, identificamos riesgos, "
            "necesidades y objetivos para proponer una ruta de trabajo clara."
        ),
        "tipo_proyecto": "Metodología",
        "tecnologias": "Escucha · Confidencialidad · Orientación",
        "destacado": True,
        "visible": True,
        "orden": 1,
    },
    {
        "titulo": "Levantamiento de antecedentes",
        "slug": "levantamiento-de-antecedentes",
        "descripcion_corta": (
            "Ordenamos la información disponible, documentos, relatos y elementos "
            "relevantes del caso."
        ),
        "descripcion_larga": (
            "Recopilamos y organizamos antecedentes relevantes para comprender el caso "
            "con mayor precisión. Este proceso permite trabajar con información clara, "
            "ordenada y debidamente respaldada."
        ),
        "tipo_proyecto": "Metodología",
        "tecnologias": "Documentación · Orden · Respaldo",
        "destacado": True,
        "visible": True,
        "orden": 2,
    },
    {
        "titulo": "Análisis jurídico",
        "slug": "analisis-juridico",
        "descripcion_corta": (
            "Evaluamos los antecedentes desde una perspectiva laboral, administrativa "
            "o institucional."
        ),
        "descripcion_larga": (
            "Revisamos los antecedentes desde una mirada jurídica especializada, "
            "considerando la normativa aplicable, el contexto institucional y las "
            "implicancias de cada decisión."
        ),
        "tipo_proyecto": "Metodología",
        "tecnologias": "Derecho laboral · Derecho administrativo · Criterio técnico",
        "destacado": False,
        "visible": True,
        "orden": 3,
    },
    {
        "titulo": "Desarrollo del proceso",
        "slug": "desarrollo-del-proceso",
        "descripcion_corta": (
            "Acompañamos la investigación, asesoría o capacitación con una metodología "
            "clara y profesional."
        ),
        "descripcion_larga": (
            "Ejecutamos el proceso acordado con seriedad, reserva y orden metodológico. "
            "El acompañamiento puede incluir entrevistas, revisión documental, orientación "
            "jurídica, capacitaciones o apoyo en procedimientos internos."
        ),
        "tipo_proyecto": "Metodología",
        "tecnologias": "Acompañamiento · Proceso · Profesionalismo",
        "destacado": False,
        "visible": True,
        "orden": 4,
    },
    {
        "titulo": "Informe y recomendaciones",
        "slug": "informe-y-recomendaciones",
        "descripcion_corta": (
            "Entregamos conclusiones, observaciones y recomendaciones para facilitar "
            "la toma de decisiones."
        ),
        "descripcion_larga": (
            "Finalizado el proceso, entregamos una síntesis clara de los antecedentes "
            "analizados, conclusiones y recomendaciones orientadas a que la institución "
            "pueda tomar decisiones con mayor seguridad."
        ),
        "tipo_proyecto": "Metodología",
        "tecnologias": "Conclusiones · Recomendaciones · Toma de decisiones",
        "destacado": False,
        "visible": True,
        "orden": 5,
    },
]


class Command(BaseCommand):
    help = "Carga servicios jurídicos y metodología base para la demo de consultora jurídica."

    def add_arguments(self, parser):
        parser.add_argument(
            "--reset",
            action="store_true",
            help="Elimina solo los servicios y metodologías de esta demo antes de volver a cargarlos.",
        )

    def handle(self, *args, **options):
        reset = options["reset"]

        servicios_slugs = [item["slug"] for item in SERVICIOS_JURIDICOS]
        metodologias_slugs = [item["slug"] for item in METODOLOGIAS_JURIDICAS]

        if reset:
            servicios_eliminados, _ = Servicio.objects.filter(
                slug__in=servicios_slugs
            ).delete()

            metodologias_eliminadas, _ = Proyecto.objects.filter(
                slug__in=metodologias_slugs
            ).delete()

            self.stdout.write(
                self.style.WARNING(
                    f"Reset aplicado: {servicios_eliminados} servicios y "
                    f"{metodologias_eliminadas} metodologías eliminadas."
                )
            )

        servicios_creados = 0
        servicios_actualizados = 0

        for item in SERVICIOS_JURIDICOS:
            slug = item["slug"]
            defaults = {key: value for key, value in item.items() if key != "slug"}

            _, creado = Servicio.objects.update_or_create(
                slug=slug,
                defaults=defaults,
            )

            if creado:
                servicios_creados += 1
            else:
                servicios_actualizados += 1

        metodologias_creadas = 0
        metodologias_actualizadas = 0

        for item in METODOLOGIAS_JURIDICAS:
            slug = item["slug"]
            defaults = {key: value for key, value in item.items() if key != "slug"}

            metodologia = Proyecto.objects.filter(slug=slug).order_by("id").first()

            if metodologia:
                for key, value in defaults.items():
                    setattr(metodologia, key, value)

                metodologia.slug = slug
                metodologia.save()
                metodologias_actualizadas += 1
            else:
                Proyecto.objects.create(slug=slug, **defaults)
                metodologias_creadas += 1

        self.stdout.write("")
        self.stdout.write(self.style.SUCCESS("Demo jurídica cargada correctamente."))
        self.stdout.write(
            f"Servicios creados: {servicios_creados} | "
            f"actualizados: {servicios_actualizados}"
        )
        self.stdout.write(
            f"Metodologías creadas: {metodologias_creadas} | "
            f"actualizadas: {metodologias_actualizadas}"
        )