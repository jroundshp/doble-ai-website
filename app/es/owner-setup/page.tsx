import type { Metadata } from "next";
import Footer from "../../components/Footer";
import Nav from "../../components/Nav";

/* Spanish approved by Gisella 2026-12-06. */
export const metadata: Metadata = {
  title: "Tu Sistema Doble: tu negocio, preparado para trabajar con IA",
  description:
    "Tu negocio, preparado para trabajar con IA. En Claude o en Grok Bot, en español, en inglés o en los dos. 2.500 dólares, pago único; 3.500 bilingüe.",
  alternates: {
    canonical: "/es/owner-setup",
    languages: {
      es: "https://dobleai.com/es/owner-setup",
      en: "https://dobleai.com/owner-setup",
      "x-default": "https://dobleai.com/owner-setup",
    },
  },
  openGraph: {
    title: "Tu Sistema Doble | Doble AI",
    description:
      "Tu negocio, preparado para trabajar con IA. En Claude o en Grok Bot, en español, en inglés o en los dos.",
    url: "https://dobleai.com/es/owner-setup",
    locale: "es_ES",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Tu Sistema Doble de Doble AI" }],
  },
};

const BUILD = [
  [
    "Una carpeta que tu asistente lee antes de hacer cualquier cosa",
    "Tus servicios, precios y horarios, tus clientes frecuentes, tu forma de escribir y las preguntas que respondes cada semana. Así el asistente conoce tu negocio y no empieza de cero cada vez que lo abres.",
  ],
  [
    "Unas instrucciones que le explican cómo trabajas",
    "Qué puede hacer por su cuenta, qué te deja en borrador para que lo apruebes y qué no debe tocar nunca.",
  ],
  [
    "Seis funciones elegidas para tu tipo de negocio",
    "Cada una es un archivo de instrucciones terminado que primero consulta tu carpeta. Una cafetería: respuestas a las reseñas de Google, un resumen semanal de ventas sacado de Square o Toast, textos para redes sociales y cotizaciones de catering. Una oficina de bienes raíces: descripciones de propiedades, notas mensuales del mercado y seguimiento después de cada visita. Un contratista: resúmenes de licitaciones públicas nuevas, borradores de propuestas y recordatorios de facturas pendientes.",
  ],
  [
    "Dos tareas programadas",
    "Por ejemplo, un resumen cada mañana antes de abrir o un informe en tu correo cada lunes a las 6 a.m. Uno de nuestros clientes, un contratista, ya tiene configurado así un rastreo semanal de licitaciones públicas nuevas de su estado.",
  ],
  [
    "Una hora de capacitación y una revisión a los 30 días",
    "En la revisión vemos qué usaste, qué no, y ajustamos las funciones.",
  ],
];

const TOOLS = [
  [
    "Claude",
    "Conviene si quieres que la IA se encargue de partes de la operación: leer documentos largos, trabajar con tus archivos y enviar informes programados.",
  ],
  [
    "Grok Bot",
    "Te acompaña a todas partes: empiezas en la laptop y sigues en el iPhone. Le pasas tu agenda y puede recordarte las cosas un día antes. Sigue trabajando aunque tu computadora esté cerrada, y es la forma más sencilla de empezar.",
  ],
  [
    "Los dos",
    "Así trabajamos nosotros. Claude hace el trabajo y Grok Bot lo revisa. Cada uno detecta lo que al otro se le escapa.",
  ],
];

const faqs = [
  {
    q: "¿Necesito saber de tecnología?",
    a: "No. Si usas el correo electrónico, puedes usar esto. Nosotros hacemos la configuración y te enseñamos a cambiarla.",
  },
  {
    q: "¿Qué pasa cuando cambian las herramientas de IA?",
    a: "Cambian seguido. La carpeta y las instrucciones se mantienen, y son la mayor parte del trabajo. Si un cambio rompe alguna función durante los primeros 30 días, la arreglamos como parte de la configuración. Después de los 30 días, cada ajuste cuesta 250 dólares, precio fijo: una sesión para arreglar lo que se haya roto y ajustar las funciones que ya tienes. Las funciones nuevas tienen su propio precio fijo. Para los clientes de Doble Presence, todo eso va incluido en el mes.",
  },
  {
    q: "¿Y si después quiero Doble Presence?",
    a: "Si pasas a Doble Presence en los 90 días posteriores a tu configuración, te descontamos 1.500 dólares del primer mes. Es un solo crédito por cliente, así que no se suma al del Findability Report.",
  },
  {
    q: "¿Puedo hacerlo por mi cuenta?",
    a: "Sí. Empieza por la carpeta. Algunos dueños lo arman solos; otros prefieren dedicarle ese tiempo al negocio.",
  },
  {
    q: "¿Quién ve mi información?",
    a: "Tu carpeta vive en tu propia cuenta, con tu propio plan. Trabajamos en ella durante la configuración y te la entregamos.",
  },
  {
    q: "¿Cuántas horas me va a ahorrar?",
    a: "No prometemos un número de horas ahorradas porque todavía no lo hemos medido con clientes. El tuyo lo medimos en la revisión de los 30 días.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dobleai.com/es/owner-setup#service",
      name: "Tu Sistema Doble",
      serviceType: "Configuración de IA para pequeños negocios",
      provider: { "@id": "https://dobleai.com/#organization" },
      url: "https://dobleai.com/es/owner-setup",
      description:
        "Tu negocio, preparado para trabajar con IA, en Claude o en Grok Bot: una carpeta, unas instrucciones, seis funciones, dos tareas programadas, una hora de capacitación y una revisión a los 30 días.",
      offers: [
        { "@type": "Offer", name: "En español o en inglés", price: "2500", priceCurrency: "USD" },
        { "@type": "Offer", name: "Bilingüe", price: "3500", priceCurrency: "USD" },
      ],
      availableLanguage: ["English", "Spanish"],
    },
    {
      "@type": "FAQPage",
      "@id": "https://dobleai.com/es/owner-setup#faq",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function OwnerSetupEs() {
  return (
    <main lang="es" className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Nav lang="es" toggleHref="/owner-setup" />

      {/* ── Hero ── */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-8">
            <span className="w-6 h-px bg-orange-500" />
            Claude · Grok Bot · Español · Inglés
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight mb-8">
            Tu Sistema{" "}<br />
            <span className="text-orange-500">Doble.</span>
          </h1>
          <p className="text-xl text-[#a3a3a3] leading-relaxed mb-10">
            Tu negocio, preparado para trabajar con IA. En Doble AI usamos Claude y
            Grok Bot todos los días, para nuestro trabajo y para el de nuestros
            clientes. Tu Sistema Doble es ese mismo sistema, ajustado a tu
            negocio y entregado para que lo conserves.
          </p>
          <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-[#a3a3a3] mb-12">
            <span>
              <span className="text-orange-500 font-semibold">2.500 dólares</span>{" "}
              pago único, en español o en inglés
            </span>
            <span>
              <span className="text-orange-500 font-semibold">3.500 dólares</span>{" "}
              pago único, bilingüe
            </span>
            <span>
              <span className="text-orange-500 font-semibold">Incluido</span> en
              Doble Presence
            </span>
            <span>
              <span className="text-orange-500 font-semibold">1.500 dólares</span>{" "}
              de crédito si pasas a Presence en los primeros 90 días
            </span>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="/es#contact"
              className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Agenda una llamada de 20 minutos
            </a>
            <a
              href="#build"
              className="border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Lo que construimos
            </a>
          </div>
        </div>
      </section>

      {/* ── What we build ── */}
      <section id="build" className="py-24 px-6 border-y border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-6 h-px bg-orange-500" />
            Lo que construimos
          </div>
          <h2 className="text-4xl font-bold leading-tight mb-12">
            La carpeta y las instrucciones son la mayor parte del trabajo.
          </h2>
          <div className="space-y-px">
            {BUILD.map(([name, detail]) => (
              <div
                key={name}
                className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] p-6 transition-colors first:rounded-t-xl last:rounded-b-xl"
              >
                <h3 className="font-semibold mb-2">{name}</h3>
                <p className="text-[#a3a3a3] text-sm leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
          <p className="text-[#a3a3a3] leading-relaxed mt-8">
            Todos los archivos son tuyos. Si un día dejas de trabajar con nosotros,
            el sistema se queda en tu cuenta.
          </p>
        </div>
      </section>

      {/* ── Claude or Grok Bot ── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold leading-tight mb-4">
            ¿Claude o Grok Bot?
          </h2>
          <p className="text-[#a3a3a3] max-w-2xl mb-12 leading-relaxed">
            Como usamos los dos, te recomendamos el que mejor se adapte a tu forma
            de trabajar. No hace falta decidirlo antes de la llamada.{" "}
            <a
              href="/blog/claude-o-grok-bot-para-tu-negocio"
              className="text-orange-500 hover:text-orange-400"
            >
              Lee nuestra guía
            </a>
            .
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {TOOLS.map(([name, detail]) => (
              <div
                key={name}
                className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6"
              >
                <h3 className="text-xl font-semibold text-orange-500 mb-3">{name}</h3>
                <p className="text-[#a3a3a3] text-sm leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
          <p className="text-[#a3a3a3] text-lg leading-relaxed mt-10 max-w-3xl">
            Lo que recibes son dos IA y una persona detrás de todo lo que
            construimos. Armamos cada plan en Claude y se lo pasamos a Grok Bot
            para que lo revise a fondo. Casi siempre vuelve con algo que vale la
            pena corregir: un número que no coincide con su fuente, un hueco en el
            plan, una afirmación sin respaldo. Como vienen de empresas distintas,
            rara vez se les escapa lo mismo. Después, uno de nosotros lo lee antes
            de entregártelo, y Gisella, hablante nativa, revisa todo lo que esté en
            español. Los errores se corrigen antes de llegar a tus clientes y el
            resultado final sale mejor.
          </p>
        </div>
      </section>

      {/* ── Bilingual + what this isn't ── */}
      <section className="py-24 px-6 border-y border-white/[0.06]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold leading-tight mb-6">
            En español, en inglés o en los dos.
          </h2>
          <p className="text-[#a3a3a3] text-lg leading-relaxed mb-16">
            Cada función puede trabajar en ambos idiomas. Si tus clientes te
            escriben en español, las respuestas a reseñas, los textos para redes y
            los seguimientos salen en español. Cada función se configura en español
            nativo y la revisa una hablante nativa, sin traducción automática.
          </p>
          <h2 className="text-3xl font-bold leading-tight mb-6">Lo que no es.</h2>
          <ul className="space-y-4 text-[#a3a3a3] text-lg leading-relaxed">
            <li>No es un paquete de prompts. Es un solo negocio, el tuyo, bien configurado.</li>
            <li>
              No elige a tus clientes ni toma tus decisiones. Los precios, las
              contrataciones y todo lo que sale con tu nombre siguen en tus manos.
            </li>
            <li>
              El plan del asistente lo pagas tú directamente a la empresa de IA.
              Nosotros no lo revendemos.
            </li>
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Preguntas frecuentes</h2>
          <div className="space-y-10">
            {faqs.map(({ q, a }) => (
              <div key={q}>
                <h3 className="text-xl font-semibold mb-3">{q}</h3>
                <p className="text-[#a3a3a3] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 border-t border-white/[0.06]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Agenda una llamada de 20 minutos.</h2>
          <p className="text-[#a3a3a3] text-lg mb-10 leading-relaxed">
            Cuéntanos cómo es tu semana. Te diremos por cuáles funciones
            empezaríamos y qué asistente te conviene.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/es#contact"
              className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Escríbenos
            </a>
            <a
              href="tel:+19704064630"
              className="border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Llama al (970) 406-4630
            </a>
          </div>
        </div>
      </section>

      <Footer lang="es" />
    </main>
  );
}
