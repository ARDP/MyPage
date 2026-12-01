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
      "Más de 2.300 incidencias de arquitectura resueltas en una tienda Medusa.js en producción, y zonas de entrega reconstruidas a nivel de parroquia.",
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
      "Reconstruí un código que frenaba el crecimiento y lo convertí en una suite completa de recaudación — subastas, rifas, pujas móviles y entradas — mentorando al equipo de front-end.",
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
      "Plataforma de ligas hecha a la medida para jugadores, organizadores y clubes: ligas privadas, cuotas y resultados con doble aprobación.",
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
      "Una herramienta interna para corredores movida a TypeScript y Google Cloud, abriendo el camino de app interna a SaaS multiinquilino.",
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
      "LMS musical conforme a COPPA, adoptado por distritos K-12 y pensado para niños de seis años y para audiciones por igual.",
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
      "Lideré el front-end de un hub de información Web3 — feeds de minting NFT, rankings de colecciones y acceso con wallet sobre APIs de mercado fragmentadas.",
    cta: "Ver Proyecto",
    caseStudy: {
      industry: "Web3",
      tagline:
        "Un solo hub para los datos, las noticias y las personas detrás de los NFT.",
      challenge:
        "La información NFT estaba dispersa entre marketplaces, indexadores y proveedores de analítica, y ninguna API cubría con la misma precisión la actividad de minting, los rankings de colecciones, los precios de suelo y los metadatos. Cada proveedor traía su propio esquema, sus límites de uso y sus vacíos, mientras el producto necesitaba feeds de minting en vivo, tablas de tendencias y acceso con MetaMask en un dashboard rápido. Sin una capa de datos compartida, cada nuevo widget habría implicado otra integración a medida.",
      solution: [
        "Lideré al equipo de front-end de la plataforma: definí la arquitectura de componentes, revisé la entrega y mantuve consistentes todas las vistas del dashboard a medida que el producto crecía.",
        "Integré MetaMask para que los visitantes pudieran conectar su wallet, leer el estado de la cuenta y recorrer el hub con identidad nativa de wallet.",
        "Apliqué el patrón factory en la capa de datos, normalizando cada marketplace y API de analítica detrás de una única interfaz de proveedor para que las vistas nunca dependieran de un solo vendor.",
        "Audité las APIs de datos NFT disponibles, mapeé qué cubría realmente cada una y añadí alternativas para eventos de minting, estadísticas de colecciones y metadatos faltantes.",
        "Construí las vistas del dashboard — Now Minting, Fresh Mints, Top Projects y Trending Collections — con rankings, volumen, precio de suelo y datos de creadores.",
        "Implementé el front-end en Next.js y GraphQL con consultas cacheadas, skeletons de carga y layouts responsivos pensados para datos densos.",
      ],
      outcome: [
        "Una única capa de datos resiliente sobre varias APIs de terceros imperfectas.",
        "El equipo de front-end pudo lanzar nuevos widgets sobre un contrato estable en lugar de reintegrar un proveedor cada vez.",
        "Acceso nativo con MetaMask y una identidad consistente en todo el hub.",
        "Un dashboard que convierte la actividad NFT dispersa en un resumen diario legible.",
        "Una base diseñada para expandirse desde los NFT hacia todo el ecosistema Web3.",
      ],
      stat: {
        value: "Front End",
        label: "equipo liderado de la arquitectura a la entrega",
      },
      linkLabel: "Visitar MetaReport ↗",
    },
  },

  Tipxy: {
    description:
      "Un Flavor Finder de 16 dimensiones que convierte preferencias de sabor en botellas recomendadas, construido en React/TypeScript sobre AWS Lambda.",
    cta: "Ver Proyecto",
    caseStudy: {
      industry: "E-commerce",
      tagline:
        "Una prueba de sabor guiada para un catálogo de vinos y destilados.",
      challenge:
        "Los estantes de Tipxy reúnen cientos de vinos y destilados, pero quien sabe qué sabor busca todavía tiene que traducirlo a una categoría, una marca y una botella. Los filtros genéricos del catálogo no capturan el gusto, y construir una herramienta a medida directamente en el tema de Shopify podía ralentizar la tienda y atar la lógica de productos al maquetador.",
      solution: [
        "Construí el front-end del Flavor Finder en React y TypeScript como una app independiente embebida en la tienda de Shopify.",
        "Diseñé un flujo guiado que empieza por una categoría y luego permite ajustar 16 dimensiones de sabor como dulce, ahumado, especiado, cítrico, floral, frutal, herbal y madera.",
        "Conecté la interfaz a AWS Lambda para que el emparejamiento de productos se ejecute sin servidor, de forma independiente del tema de la tienda.",
        "Añadí resultados de productos a medida con orden por precio y estados de agotado para que las recomendaciones sigan siendo útiles a medida que cambia el inventario.",
        "Mantuve el front-end desacoplado de Shopify para poder iterar y desplegar la experiencia por separado.",
      ],
      outcome: [
        "Un camino rápido y guiado desde la preferencia de sabor hasta la botella adecuada.",
        "Procesamiento de datos sin servidor que escala con el tráfico sin añadir peso a la tienda.",
        "Una experiencia de descubrimiento que funciona en todo el catálogo de vinos y destilados.",
        "Un front-end independiente que el equipo puede evolucionar sin tocar el tema de la tienda.",
      ],
      stat: {
        value: "16",
        label: "dimensiones de sabor que el cliente puede ajustar",
      },
      linkLabel: "Verlo en vivo ↗",
    },
  },

  Swell: {
    description:
      "HubSpot, Algolia, ShipStation y Yotpo integrados en un único flujo de comercio.",
    cta: "Ver Proyecto",
    caseStudy: {
      industry: "E-commerce",
      tagline: "Cuatro sistemas, un solo flujo de comercio.",
      challenge:
        "Swell ofrece catálogo, suscripciones, checkout y logística en una sola plataforma, pero las herramientas de marketing, búsqueda, envíos y reseñas que hacen competitiva a una tienda viven fuera de ella. Cada integración trae su propio modelo de datos, reglas de sincronización y puntos de fallo, y un solo evento perdido puede significar un envío sin seguimiento, una solicitud de reseña que nunca sale o un producto que los compradores no encuentran.",
      solution: [
        "Integré HubSpot para que la actividad de clientes y pedidos alimente el CRM y los flujos de marketing.",
        "Conecté Algolia a la tienda para una búsqueda y un descubrimiento de productos rápidos y ajustados a la relevancia.",
        "Conecté ShipStation para convertir pedidos en envíos con etiquetas de transportista, seguimiento y actualizaciones de fulfillment.",
        "Añadí Yotpo para que las reseñas y el contenido de clientes se sincronicen de vuelta con la tienda.",
        "Mapeé los datos de catálogo, clientes y pedidos entre cada servicio para que los cambios se mantengan consistentes en todo el stack.",
      ],
      outcome: [
        "Un flujo conectado entre marketing, búsqueda, envíos y reseñas.",
        "Menos trabajo manual y menos brechas entre la tienda y los sistemas que la sostienen.",
        "Descubrimiento de productos más rápido gracias a la búsqueda de Algolia.",
        "Un patrón de integración repetible para sumar futuros servicios a la plataforma.",
      ],
      stat: {
        value: "4",
        label: "plataformas unificadas en un solo flujo",
      },
    },
  },
}
