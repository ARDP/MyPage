/**
 * Spanish overlay for the project grid, keyed by the English project title.
 *
 * Keep `src/data/projects.ts` as the single source of truth for structure
 * (slugs, colours, layout, tags, links). Only visitor-facing prose lives here.
 * A unit test asserts that every project has an entry.
 */
import type { CaseStudy } from "./projects"

export interface ProjectTranslation {
  description: string
  cta: string
  caseStudy?: CaseStudy
}

export const projectTranslationsEs: Record<string, ProjectTranslation> = {
  Daka: {
    description:
      "Lidero la refactorización del núcleo de Medusa.js para estandarizar el consumo de APIs, rediseñé la jerarquía de ubicaciones hasta nivel de parroquia mediante pipelines ETL personalizados y resolví más de 2.300 incidencias de lint y arquitectura en los repositorios de Next.js y NestJS.",
    cta: "Ver Caso",
    caseStudy: {
      industry: "E-commerce",
      tagline: "Comercio moderno con precisión a nivel de parroquia.",
      challenge:
        "La tienda de Daka corría sobre un núcleo de Medusa.js personalizado, con un consumo de APIs inconsistente entre los flujos de carrito y pedidos, acumulando deuda arquitectónica en dos frameworks. Las zonas de entrega estaban modeladas a nivel de ciudad, demasiado gruesas para una logística de última milla precisa, y el código arrastraba miles de pequeñas inconsistencias que frenaban cada release.",
      solution: [
        "Lideré una refactorización del núcleo de Medusa.js para estandarizar el consumo de APIs y estabilizar los flujos de carrito y pedidos.",
        "Resolví más de 2.300 incidencias de lint y arquitectura en los repositorios de Next.js y NestJS, reduciendo la deuda técnica y mejorando el mantenimiento.",
        "Rediseñé la jerarquía de ubicaciones con granularidad de parroquia, reemplazando el modelo basado en ciudades mediante pipelines ETL personalizados.",
        "Trabajé con TypeScript, Node.js, Kotlin y microservicios para mantener la plataforma consistente de punta a punta.",
      ],
      outcome: [
        "Mayor integridad transaccional en los flujos de carrito y checkout.",
        "Un código mediblemente más limpio y con mucha menos deuda técnica.",
        "Mapeo preciso de zonas de entrega que mejora la logística de última milla.",
        "Una capa de API estandarizada que facilita el lanzamiento de nuevas funcionalidades.",
      ],
      stat: {
        value: "2.300+",
        label: "incidencias de lint y arquitectura resueltas",
      },
    },
  },

  HelloFund: {
    description:
      "Lideré la migración a React/Next.js, integrando Salesforce y Stripe. Construí un pipeline de donaciones de alta seguridad, optimicé los flujos de transacción, reduje el tiempo de inactividad de la plataforma y mentoré a desarrolladores junior para elevar la calidad del front-end.",
    cta: "Ver Caso",
    caseStudy: {
      industry: "Finanzas",
      tagline: "Recaudación de fondos inteligente y centrada en las personas.",
      challenge:
        "El código original de HelloFund limitaba el potencial de la plataforma. Una mejora incremental solo habría producido resultados incrementales, y la deuda técnica creciente hacía que esperar costara más. La plataforma necesitaba una reconstrucción, no un parche.",
      solution: [
        "Reconstruí la plataforma sobre JavaScript, Next.js y GraphQL para una base más limpia y escalable.",
        "Rediseñé toda la experiencia de usuario en la creación y gestión de campañas y la interacción con donantes.",
        "Integré Stripe y Salesforce para soportar pagos seguros y flujos de CRM.",
        "Arquitecté el código para facilitar las actualizaciones y acelerar las iteraciones después del lanzamiento.",
      ],
      outcome: [
        "Suite completa de recaudación para eventos: subastas, rifas, pujas móviles y venta de entradas.",
        "Una arquitectura más limpia que permite releases más rápidos y confiables.",
        "Una base sólida para organizaciones sin fines de lucro con campañas de metas altas.",
      ],
      stat: { value: "92%", label: "cobertura de la meta de comisiones" },
    },
  },

  "Power Pickleball": {
    description:
      "Arquitecté herramientas de gestión de torneos y perfiles de comunidad. Mejoré la programación y la participación, y agilicé las operaciones de las ligas.",
    cta: "Ver Caso",
    caseStudy: {
      industry: "Deportes",
      tagline: "La nueva versión de la app Power Pickleball.",
      challenge:
        "El pickleball crecía rápido, pero los organizadores seguían atados a herramientas genéricas que no encajaban con el deporte. Jugadores, organizadores y clubes necesitaban permisos distintos, y la plataforma tenía que gestionar cuotas, ligas privadas y una verificación justa de resultados.",
      solution: [
        "Construí una plataforma con vistas y permisos distintos para jugadores, organizadores y administradores de clubes.",
        "Habilité la creación de ligas y torneos con controles de privacidad abiertos o solo por invitación.",
        "Añadí participación en torneos con cuotas y soporte para monetización.",
        "Implementé la verificación de resultados con doble aprobación de los organizadores de ambos equipos.",
        "Añadí un foro comunitario y publicación de contenido para organizadores.",
      ],
      outcome: [
        "Una plataforma hecha a la medida para jugadores, organizadores y clubes.",
        "Verificación transparente de resultados que genera confianza competitiva.",
        "Opciones flexibles de privacidad y monetización para las ligas.",
        "Una arquitectura escalable lista para crecer con el deporte.",
      ],
    },
  },

  StackSource: {
    description:
      "Modernicé un SaaS inmobiliario con TypeScript y React modular. Migré a Google Cloud, mejorando el rendimiento y el mantenimiento.",
    cta: "Ver Caso",
    caseStudy: {
      industry: "Inmobiliaria",
      tagline: "Inmobiliaria comercial impulsada por tecnología.",
      challenge:
        "StackSource tenía una plataforma funcional en Node y React, pero se había vuelto compleja y seguía siendo una herramienta interna para corredores. Convertirla en un marketplace SaaS multiinquilino exigía escalar usuarios y mejorar el mantenimiento sin perder el conocimiento institucional ni la confianza de los usuarios, y todo sin TypeScript.",
      solution: [
        "Audité el código existente en Node y React y tracé una estrategia de modernización.",
        "Migré el código a TypeScript para un desarrollo más seguro y fácil de mantener.",
        "Configuré Google Cloud Platform y GitHub como base para el crecimiento del SaaS.",
        "Evolucioné la arquitectura hacia un SaaS de mercado sin perder el producto central de emparejamiento.",
      ],
      outcome: [
        "Mejor calidad de código y mejor experiencia para el equipo de desarrollo.",
        "Una base escalable en GCP para una cartera creciente de corredores y prestamistas.",
        "Se conservó la funcionalidad de emparejamiento y la confianza de los usuarios.",
        "Una hoja de ruta técnica clara para pasar de herramienta interna a SaaS comercial.",
      ],
    },
  },

  WurrlyEdu: {
    description:
      "Integré un LMS para educación musical y escalé la arquitectura ante un aumento de estudiantes activos. Optimicé procesos del backend, reduje la latencia y mejoré la experiencia de usuario y las interfaces en React/TypeScript.",
    cta: "Ver Caso",
    caseStudy: {
      industry: "Educación",
      tagline:
        "La plataforma de tecnología educativa para aprender con música.",
      challenge:
        "Wurrly debía convertirse en un producto que las escuelas pudieran comprar y en el que pudieran confiar. Eso implicaba cumplimiento de COPPA, estándares de compra de los distritos, un rendimiento confiable en el aula e interfaces que funcionaran tanto para niños de seis años como para adolescentes de diecisiete que preparan grabaciones de audición.",
      solution: [
        "Realicé investigación de UX y diseñé interfaces separadas por rol para estudiantes y docentes.",
        "Construí grabación, reproducción y seguimiento de desempeño de audio para clases presenciales y remotas.",
        "Desarrollé el stack completo con TypeScript, React, Node, GraphQL y Hasura.",
        "Desplegué en AWS con front-ends en S3, PostgreSQL, Docker y bases de datos separadas de desarrollo, staging y producción.",
        "Arquitecté la plataforma en torno a COPPA y los requisitos de privacidad de los distritos escolares.",
      ],
      outcome: [
        "Adoptada por distritos escolares de K-12 para instrucción musical en el aula.",
        "Soporta entornos de aprendizaje presenciales y remotos.",
        "Un despliegue que cumple con privacidad y está listo para distritos.",
        "Arquitectura escalable para un despliegue a nivel de distrito.",
      ],
    },
  },

  MetaReport: {
    description:
      "Entregué dashboards en tiempo real con Next.js, GraphQL y Recharts. Supervisé a un desarrollador junior y habilité información accionable.",
    cta: "Ver Proyecto",
  },

  Tipxy: {
    description:
      "Construí el front-end de Flavor Finder con React/TypeScript y AWS Lambda para el manejo de datos serverless, mejorando el rendimiento y la escalabilidad.",
    cta: "Ver Proyecto",
  },

  Swell: {
    description:
      "Integré HubSpot, Algolia, ShipStation y Yotpo en la plataforma de e-commerce. Agilicé los flujos de trabajo y mejoré la experiencia del cliente.",
    cta: "Ver Proyecto",
  },
}
