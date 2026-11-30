export const siteContent = {
  meta: {
    title: 'Luis David | Data Engineer & AI Automation Specialist',
    description: 'Especialista en Data Engineering, Automatización con n8n e Inteligencia Artificial. Transformando datos en soluciones inteligentes.',
    siteUrl: 'https://luisdavidmag.com',
    ogImage: '/og-image.png',
  },

  navbar: {
    logo: 'LUIS DAVID',
    links: [
      { label: 'Inicio', href: '/' },
      { label: 'Sobre mí', href: '/about' },
      { label: 'Mini Apps', href: '/miniapps' },
      { label: 'Aprende IA', href: '/talento' },
      { label: 'Recursos', href: '/resources' },
      { label: 'Contacto', href: '/contact' },
    ],
  },
  
  hero: {
    preHeadline: 'IA sin tecnicismos, paso a paso',
    headline: 'De cero a negocio con IA.',
    // Fragment of `headline` rendered in italic/accent on the home hero.
    headlineEm: 'con IA',
    subheadline: 'Soy Luis David, ingeniero en datos en México. Te explico e implemento IA sin tecnicismos, con ejemplos de negocios de aquí: la taquería, la estética, el taller.',
    // Home hero CTA — scrolls to the "¿Por dónde empiezas?" section.
    ctaChoosePath: {
      label: 'Elige tu camino',
      targetId: 'por-donde-empiezas',
    },
    // Legacy CTAs — still consumed by src/components/Hero.tsx.
    ctaPrimary: {
      label: 'Quiero implementar IA en mi negocio',
      href: '/diagnostico',
    },
    ctaSecondary: {
      label: 'Quiero aprender IA',
      href: 'https://skool.com/@luis-david-7838',
    },
  },

  // =============================================
  // HOME PAGE SECTIONS
  // =============================================

  homePaths: {
    kicker: 'Elige tu camino',
    headline: {
      before: '¿Por dónde ',
      em: 'empiezas',
      after: '?',
    },
    description: 'Elige la opción que más se parece a ti. Cada camino arranca distinto.',
    paths: [
      {
        tag: 'Para dueños de negocio',
        title: 'Tengo un negocio',
        description: 'Implemento IA en tu negocio para quitarte trabajo de encima: un WhatsApp que responde solo, citas que se agendan sin ti y reportes sin pelearte con Excel.',
        cta: { label: 'Agendar diagnóstico', href: '/diagnostico/' },
        emphasis: 'primary',
      },
      {
        tag: 'Para emprendedores',
        title: 'Estoy emprendiendo',
        description: 'Aprende a usar la IA en tu proyecto: crea contenido para tus redes, responde a tus clientes y organiza tus ventas sin contratar a nadie más.',
        cta: { label: 'Ver cómo empezar', href: '/talento/' },
        emphasis: 'secondary',
      },
      {
        tag: 'Desde cero',
        title: 'Quiero aprender desde cero',
        description: 'No necesitas saber programar ni tener experiencia. Te llevo paso a paso, desde lo más básico hasta usar la IA en tu día a día.',
        cta: { label: 'Empezar a aprender', href: '/talento/' },
        emphasis: 'secondary',
      },
    ],
  },
  
  homeContext: {
    title: 'Los negocios del futuro se construyen con sistemas, no solo con esfuerzo.',
    kicker: 'El contexto',
    headline: {
      before: 'Los negocios del futuro se construyen con ',
      em: 'sistemas',
      after: ', no solo con esfuerzo.',
    },
    paragraphs: [
      'La inteligencia artificial y los datos están cambiando la forma en que se construyen los negocios.',
      'Hoy las empresas más eficientes no trabajan más horas: utilizan tecnología para automatizar procesos, entender a sus clientes y tomar mejores decisiones.',
      'Sin embargo, muchos negocios todavía operan con procesos manuales, herramientas desconectadas y sin aprovechar la información que generan.',
      'Implementar Inteligencia Artificial no significa reemplazar personas, sino construir sistemas que permitan trabajar de forma más inteligente.',
    ],
    blocks: [
      {
        title: 'Automatización de procesos',
        description: 'La IA permite automatizar tareas repetitivas como seguimiento de clientes, generación de contenido o reportes.',
      },
      {
        title: 'Captación y conversión de clientes',
        description: 'Los negocios modernos utilizan sistemas que atraen prospectos, capturan sus datos y automatizan el seguimiento comercial.',
      },
      {
        title: 'Decisiones basadas en datos',
        description: 'Cuando los datos del negocio están organizados, es posible entender qué funciona, qué no y dónde crecer.',
      },
    ],
  },

  homeWhatIDo: {
    title: 'Cómo ayudo a aplicar inteligencia artificial en los negocios.',
    kicker: 'Qué hago',
    headline: {
      before: 'Cómo ayudo a aplicar ',
      em: 'inteligencia artificial',
      after: ' en los negocios.',
    },
    paragraphs: [
      'Mi trabajo consiste en traducir tecnología compleja en sistemas prácticos que ayudan a los negocios a crecer.',
      'Lo hago a través de tres áreas principales.',
    ],
    areas: [
      {
        title: 'Formación en inteligencia artificial',
        description: 'Creo contenido educativo y programas donde enseño a usar herramientas de inteligencia artificial y automatización.',
      },
      {
        title: 'Arquitectura de negocios digitales',
        description: 'Ayudo a emprendedores a construir la infraestructura tecnológica que necesitan para crear su negocio digital.',
      },
      {
        title: 'Implementación en empresas',
        description: 'Diseño e implemento sistemas de inteligencia artificial, automatización y análisis de datos dentro de negocios que quieren escalar.',
      },
    ],
  },

  homeMethodology: {
    title: 'Un proceso simple para implementar tecnología.',
    kicker: 'Metodología',
    headline: {
      before: 'Un proceso ',
      em: 'simple',
      after: ' para implementar tecnología.',
    },
    steps: [
      {
        step: 'Paso 1',
        title: 'Diagnóstico',
        description: 'Analizamos cómo funciona actualmente el negocio y detectamos oportunidades de automatización.',
      },
      {
        step: 'Paso 2',
        title: 'Diseño del sistema',
        description: 'Diseñamos la arquitectura tecnológica adecuada para el negocio.',
      },
      {
        step: 'Paso 3',
        title: 'Implementación',
        description: 'Construimos e integramos las automatizaciones y sistemas necesarios.',
      },
      {
        step: 'Paso 4',
        title: 'Optimización',
        description: 'Medimos resultados y ajustamos el sistema para mejorar su rendimiento.',
      },
    ],
    cta: {
      label: 'Agendar diagnóstico',
      href: '/diagnostico',
    },
  },

  homeExamples: {
    title: 'Ejemplos de lo que se puede construir con inteligencia artificial.',
    kicker: 'Casos de uso',
    headline: {
      before: 'Ejemplos de lo que se puede construir con ',
      em: 'inteligencia artificial',
      after: '.',
    },
    examples: [
      {
        title: 'Automatización de captación de clientes',
        description: 'Sistema que atrae prospectos, captura sus datos y organiza la base de clientes.',
      },
      {
        title: 'Automatización de marketing',
        description: 'Generación de contenido y seguimiento automático de prospectos.',
      },
      {
        title: 'Dashboards de negocio',
        description: 'Paneles de control que muestran ventas, clientes y métricas clave.',
      },
      {
        title: 'Automatización de procesos internos',
        description: 'Integración de herramientas para eliminar tareas manuales.',
      },
    ],
  },

  homeCta: {
    subtitle: '¿Listo para empezar?',
    title: 'Llevemos Tu Proyecto al Siguiente Nivel',
    kicker: 'Oportunidades',
    headline: {
      before: 'Llevemos Tu Proyecto al ',
      em: 'Siguiente Nivel',
      after: '',
    },
    description: 'Estoy aquí para ayudarte a transformar tus ideas en soluciones tecnológicas. Ya sea que necesites automatizar procesos, construir pipelines de datos o implementar inteligencia artificial, hablemos sobre cómo puedo aportar valor a tu proyecto.',
    buttonLabel: 'Contactar Ahora',
    buttonHref: '/contact',
  },

  newsletter: {
    subtitle: 'Newsletter',
    title: 'Mantente al Día con las Últimas Tendencias',
    headline: {
      before: 'Mantente al día con las últimas ',
      em: 'tendencias',
      after: '.',
    },
    description: 'Recibe insights sobre Data Engineering, Automatización e IA directamente en tu bandeja de entrada.',
    fine: 'Sin spam · darse de baja cuando quieras',
    namePlaceholder: 'Tu nombre',
    nameLabel: 'Nombre',
    emailPlaceholder: 'tu@email.com',
    emailLabel: 'Correo electrónico',
    buttonLabel: 'Recibir novedades',
    disclaimer: 'Sin spam. Puedes darte de baja cuando quieras.',
    successMessage: '¡Gracias por suscribirte! Pronto recibirás novedades.',
    errorMessage: 'Hubo un problema al registrarte. Por favor, inténtalo de nuevo.',
    validation: {
      nameMin: 'El nombre debe tener al menos 2 caracteres.',
      emailInvalid: 'Por favor, introduce un correo electrónico válido.',
      nameRequired: 'El nombre es obligatorio.',
      emailRequired: 'El correo electrónico es obligatorio.',
    },
  },

  // =============================================
  // ABOUT PAGE SECTIONS
  // =============================================

  aboutHero: {
    subtitle: 'Ingeniería de datos aplicada a negocios',
    title: 'Sobre mí',
    tags: 'Ingeniero de Datos · Inteligencia Artificial · Automatización · Sistemas de Negocio',
    photo: '/images/photos/originales/NParadoSonriendo.jpg',
    paragraphs: [
      'Creo sistemas donde los datos, la automatización y la inteligencia artificial ayudan a los negocios a crecer de forma más inteligente.',
      'Mi trabajo se centra en transformar información dispersa en infraestructura útil para tomar mejores decisiones, automatizar operaciones y construir ventajas competitivas reales.',
      'Hoy, la mayoría de las empresas ya genera enormes cantidades de datos: clientes, ventas, marketing, comportamiento, operaciones.',
      'El problema no es la falta de información. El problema es que casi nadie sabe cómo convertir esos datos en decisiones.',
      'Ahí es donde entro yo.',
      'Diseño sistemas que permiten entender qué está funcionando, detectar oportunidades y construir negocios más eficientes utilizando datos, automatización e inteligencia artificial.',
      'Porque la tecnología por sí sola no crea valor. Los datos bien utilizados sí.',
      'Y en los próximos años, los datos serán uno de los activos más importantes para cualquier negocio.',
    ],
    kicker: 'Sobre mí',
    headline: {
      before: 'Ingeniería de datos aplicada a ',
      em: 'negocios',
      after: '.',
    },
    meta: [
      'Luis David',
      'Ingeniero de Datos',
      'Inteligencia Artificial',
      'Automatización',
      'Sistemas de Negocio',
    ],
    lead: 'Creo sistemas donde los datos, la automatización y la inteligencia artificial ayudan a los negocios a crecer de forma más inteligente.',
    // Frase destacada: "Los datos son el oro del futuro"
    goldStatement: 'Los datos son el oro del futuro.',
  },

  aboutWhy: {
    title: 'Por qué hago esto',
    paragraphs: [
      'Estamos entrando en una nueva etapa de internet.',
      'Durante años, las empresas compitieron por productos, diseño o distribución. La próxima generación de negocios competirá por qué tan bien utiliza sus datos.',
      'La inteligencia artificial está cambiando la forma en que trabajamos. La automatización está cambiando cómo operan las empresas. Pero los datos son la infraestructura que hace posible todo lo demás.',
    ],
    kicker: 'Por qué hago esto',
    headline: {
      before: 'Estamos entrando en una nueva etapa de ',
      em: 'internet',
      after: '.',
    },
    body: [
      'Durante años, las empresas compitieron por productos, diseño o distribución. La próxima generación de negocios competirá por qué tan bien utiliza sus datos.',
      'La inteligencia artificial está cambiando la forma en que trabajamos. La automatización está cambiando cómo operan las empresas. Pero los datos son la infraestructura que hace posible todo lo demás.',
    ],
    bullets: [
      'No hay personalización,',
      'No hay automatización inteligente,',
      'No hay optimización,',
      'No hay decisiones precisas.',
    ],
    bulletIntro: 'Sin datos:',
    bodyAfterBullets: [
      'Los datos son el sistema operativo invisible de los negocios modernos.',
      'Y conforme la inteligencia artificial avance, los negocios con mejores datos tendrán una ventaja enorme sobre quienes solo utilicen herramientas sin entender la información detrás de ellas.',
      'Porque la IA puede generar contenido. Pero los datos generan contexto, decisiones y ventaja competitiva.',
      'Sin embargo, la mayoría de las personas y empresas todavía no sabe cómo construir sistemas que realmente aprovechen esa información.',
    ],
    accent:
      'Por eso decidí enfocar mi trabajo en cerrar esa brecha: ayudar a personas y negocios a utilizar tecnología moderna de forma práctica, entendible y enfocada en resultados reales.',
  },

  aboutWhat: {
    title: 'Qué hago',
    subtitle: 'Trabajo principalmente en tres áreas.',
    kicker: 'Qué hago',
    headline: {
      before: 'Trabajo principalmente en tres ',
      em: 'áreas',
      after: '.',
    },
    description:
      'Distintas formas de aplicar lo mismo: convertir datos, automatización e inteligencia artificial en sistemas que generan valor real para personas y empresas.',
    areas: [
      {
        title: 'Sistemas de datos e inteligencia de negocio',
        description: 'Diseño infraestructura para capturar, organizar y analizar información de negocio. Desde eventos de usuario y métricas de crecimiento hasta dashboards y reportes automatizados, el objetivo es convertir datos en claridad para tomar decisiones.',
      },
      {
        title: 'Automatización e inteligencia artificial',
        description: 'Construyo sistemas que utilizan IA y automatización para reducir trabajo manual, optimizar procesos y escalar operaciones. La inteligencia artificial no reemplaza un negocio. Potencia un negocio cuando está conectada a buenos sistemas y buenos datos.',
      },
      {
        title: 'Arquitectura de negocios digitales',
        description: 'Ayudo a emprendedores y empresas a construir la infraestructura tecnológica necesaria para operar y crecer en internet. Esto incluye automatización, sistemas de adquisición, organización de datos, operaciones, analytics y flujos de trabajo escalables.',
      },
    ],
  },

  aboutApproach: {
    title: 'Mi enfoque',
    paragraphs: [
      'La tecnología solo tiene valor cuando resuelve problemas reales.',
      'Por eso mi enfoque no consiste simplemente en "usar IA", sino en construir sistemas completos donde los datos permitan operar mejor, automatizar decisiones y detectar oportunidades antes.',
    ],
    bullets: [
      'atraer clientes',
      'automatizar operaciones',
      'centralizar datos',
      'tomar mejores decisiones',
    ],
    conclusion: 'Porque al final, los negocios que mejor entiendan sus datos serán los que construyan mayores ventajas competitivas.',
    kicker: 'Mi enfoque',
    headline: {
      before: 'La tecnología solo tiene valor cuando resuelve ',
      em: 'problemas reales',
      after: '.',
    },
    description:
      'Por eso mi enfoque no consiste simplemente en "usar IA", sino en construir sistemas completos donde los datos permitan operar mejor, automatizar decisiones y detectar oportunidades antes.',
    pillars: [
      {
        title: 'Atraer clientes',
        description: 'Sistemas que generan demanda y permiten entender qué canales realmente funcionan.',
      },
      {
        title: 'Automatizar operaciones',
        description: 'Eliminar tareas repetitivas y construir procesos escalables.',
      },
      {
        title: 'Centralizar datos',
        description: 'Convertir información dispersa en una fuente confiable de verdad.',
      },
      {
        title: 'Tomar mejores decisiones',
        description: 'Transformar datos en insights claros y accionables.',
      },
    ],
  },

  aboutVision: {
    title: 'Mi visión',
    paragraphs: [
      'Los negocios del futuro no competirán únicamente por productos o atención.',
      'Competirán por qué tan bien utilizan sus datos.',
      'La inteligencia artificial y la automatización cambiarán la forma de operar empresas, pero los datos serán el activo más valioso detrás de todo.',
      'Los datos son el oro del futuro.',
      'Mi objetivo es ayudar a construir esa nueva generación de negocios.',
    ],
    kicker: 'Mi visión',
    quote: {
      before:
        'Los negocios del futuro no competirán únicamente por productos o atención. Competirán por qué tan bien utilizan sus datos. La inteligencia artificial y la automatización cambiarán la forma de operar empresas, pero los datos serán el activo más valioso detrás de todo.',
      em: 'Los datos son el oro del futuro.',
      after: '',
    },
    closing: 'Mi objetivo es ayudar a construir esa nueva generación de negocios.',
    signatureName: 'Luis David',
    signatureRole: 'Ingeniero de Datos',
    signatureInitials: 'LD',
  },

  aboutCta: {
    title: 'Construyendo el futuro digital',
    description: 'Si quieres aprender inteligencia artificial o explorar cómo implementar tecnología en tu negocio, puedes empezar aquí.',
    button1: {
      label: 'Aprender IA',
      href: 'https://skool.com/@luis-david-7838',
    },
    button2: {
      label: 'Agendar diagnóstico',
      href: '/diagnostico',
    },
    kicker: 'Oportunidades',
    headline: {
      before: 'Construyendo el ',
      em: 'futuro digital',
      after: '.',
    },
  },

  // =============================================
  // OTHER PAGES (Existing)
  // =============================================

  projects: {
    title: 'Mini Apps de IA',
    subtitle: 'Herramientas interactivas y gratuitas para automatizar y mejorar tus contenidos de negocio.',
    security: {
      title: 'Tu Privacidad y Seguridad es Primero',
      description: 'Esta plataforma está diseñada para ser 100% segura para ti. Aquí te explicamos cómo funciona la seguridad de tus datos y claves:',
      points: [
        {
          title: 'Almacenamiento Local o de Sesión',
          text: 'Tus claves de API se guardan exclusivamente en tu propio navegador. Tienes el control total para guardarlas permanentemente (localStorage) o hacer que se eliminen automáticamente al cerrar la pestaña (sessionStorage) para mitigar accesos no autorizados.',
        },
        {
          title: 'Sin Servidores Intermedios',
          text: 'Las llamadas a las inteligencias artificiales se realizan directamente desde tu navegador a los servidores oficiales de OpenAI y Google. Tus datos no se almacenan en ninguna base de datos externa ni pasan por ningún proxy.',
        },
        {
          title: 'Código 100% Auditable',
          text: 'Al ser un sitio web estático, puedes abrir la consola de red (F12) en cualquier momento y auditar el tráfico. Verás que las conexiones se realizan única y directamente hacia los endpoints seguros de OpenAI y Google.',
        },
        {
          title: 'Control Absoluto',
          text: 'Puedes borrar, cambiar o desactivar tus claves en cualquier momento con un solo clic en el botón "Borrar Claves" en la pestaña de configuración.',
        }
      ]
    },
    items: [
      {
        id: 'youtube-thumbnail-pro',
        title: 'Miniaturas de tu Contenido',
        category: 'Diseño',
        description: 'Crea miniaturas profesionales de alto impacto para YouTube, Instagram, LinkedIn y más. Genera imágenes con IA optimizadas para captar la atención de tu audiencia.',
        image: '/images/apps/youtube_thumbnail_pro.png',
        tags: ['OpenAI', 'gpt-image-2', 'Diseño', 'Marketing'],
      },
      {
        id: 'seo-audit',
        title: 'Auditor SEO Express',
        category: 'Consultoría',
        description: 'Evalúa cualquier landing page en segundos. Analiza conversión, copywriting, propuesta de valor y SEO con IA para generar un reporte ejecutivo vendible.',
        image: '/images/apps/seo_audit.png',
        tags: ['SEO', 'Conversión', 'Gemini', 'Consultoría'],
      },
    ],
  },

  // =============================================
  // TALENTO (PARA ESTUDIANTES) PAGE
  // =============================================

  talento: {
    hero: {
      subtitle: 'Para Estudiantes',
      title: 'Acelera tu carrera en Datos e Inteligencia Artificial',
      description: 'Programas de formación, mentoría y recursos diseñados exclusivamente para estudiantes y profesionales que buscan destacar en el ecosistema tecnológico actual.',
      ctaPrimary: {
        label: 'Ver programas',
        href: '#programas',
      },
      ctaSecondary: {
        label: 'Únete a la comunidad',
        href: 'https://skool.com/@luis-david-7838',
      },
    },
    benefits: {
      title: '¿Por qué capacitarte conmigo?',
      items: [
        {
          title: 'Aprendizaje Práctico',
          description: 'No más teoría sin aplicación. Construirás proyectos reales que enriquecerán tu portafolio desde el primer día.',
        },
        {
          title: 'Mentoría Directa',
          description: 'Recibe feedback sobre tu código y decisiones para evitar los errores más comunes de la industria.',
        },
        {
          title: 'Hardware de Oportunidades',
          description: 'Conéctate con otros estudiantes y profesionales apasionados. Comparte dudas y colabora en grupo.',
        },
      ],
    },
    programs: {
      title: 'Rutas de Aprendizaje',
      items: [
        {
          title: 'Fundamentos de Inteligencia Artificial',
          description: 'Comprende los conceptos clave y cómo implementar modelos en aplicaciones reales usando herramientas modernas.',
          duration: 'Próximamente',
          level: 'Principiantes',
        },
        {
          title: 'Ingeniería de Datos Básica',
          description: 'Aprende a diseñar tu primer pipeline de datos, automatizando extracciones, transformaciones y cargas (ETL).',
          duration: 'Próximamente',
          level: 'Intermedio',
        },
      ],
    },
  },

  // =============================================
  // RESOURCES PAGE
  // =============================================

  resources: {
    subtitle: 'Recursos',
    title: 'Aprende con Materiales Gratuitos',
    headline: {
      before: 'Guías, plantillas y herramientas ',
      em: 'gratuitas',
      after: '.',
    },
    lead: 'Material práctico para empezar a implementar IA y automatización en tu negocio sin costo — el mismo que uso en mis consultorías.',
    description: 'Guías, plantillas y recursos prácticos sobre Data Engineering, Automatización e IA. Solo necesitas tu nombre y correo para descargarlos.',
    emptyMessage: 'Próximamente habrá recursos disponibles. ¡Vuelve pronto!',
    form: {
      viewButtonLabel: 'Ver recurso',
      buttonLabel: 'Descargar gratis',
      successMessage: '¡Listo! Tu descarga está disponible.',
      dialogTitle: 'Accede al recurso gratis',
      dialogDescription: 'Ingresa tu nombre y correo para descargar este recurso. Sin spam, lo prometemos.',
      downloadButtonLabel: 'Descargar ahora',
    },
    backLabel: '← Volver a Recursos',
    items: [
      {
        slug: 'guia-data-engineering',
        title: 'Guía de Data Engineering',
        description: 'Aprende los fundamentos del Data Engineering moderno: pipelines, ETL/ELT, herramientas y mejores prácticas para construir arquitecturas de datos escalables.',
        longDescription: 'Esta guía completa te llevará paso a paso por los conceptos esenciales del Data Engineering moderno. Desde entender qué es un pipeline de datos hasta diseñar arquitecturas escalables en la nube, cada sección está pensada para que puedas aplicar lo aprendido directamente en tus proyectos. Ideal tanto para quienes comienzan en el mundo de los datos como para profesionales que buscan actualizar sus conocimientos con las mejores prácticas de la industria.',
        highlights: [
          'Fundamentos de pipelines ETL y ELT',
          'Comparativa de herramientas: Airflow, dbt, Dagster',
          'Arquitecturas de data lakes y data warehouses',
          'Mejores prácticas de calidad y gobernanza de datos',
          'Casos de uso reales con ejemplos de código',
        ],
        ctaText: '¿Listo para dominar Data Engineering? Descarga la guía gratuita y empieza a construir pipelines profesionales hoy mismo.',
        type: 'pdf',
        tags: ['Data Engineering', 'ETL', 'Pipelines'],
        downloadUrl: 'https://supabase.luisdavidmag.com/storage/v1/object/public/resources//CV_LuisDavid.pdf',
      },
      {
        slug: 'plantilla-automatizacion-n8n',
        title: 'Plantilla de Automatización con n8n',
        description: 'Template listo para usar con los flujos de automatización más comunes: captación de leads, notificaciones y sincronización de datos entre plataformas.',
        longDescription: 'Ahorra horas de configuración con esta colección de plantillas de n8n listas para importar y usar. Cada flujo está documentado con instrucciones claras de configuración, variables de entorno necesarias y casos de uso recomendados. Incluye flujos para captación y seguimiento de leads, notificaciones automáticas por email y Slack, sincronización de datos entre CRM y hojas de cálculo, y mucho más.',
        highlights: [
          'Flujo de captación de leads con formulario web',
          'Notificaciones automáticas por email y Slack',
          'Sincronización de datos entre Google Sheets y CRM',
          'Webhook para conectar con cualquier plataforma',
          'Documentación paso a paso para cada plantilla',
        ],
        ctaText: 'Automatiza tus procesos hoy. Descarga las plantillas y tendrás flujos funcionales en minutos.',
        type: 'pdf',
        tags: ['n8n', 'Automatización', 'Templates'],
        downloadUrl: '#',
      },
      {
        slug: 'checklist-ia-negocio',
        title: 'Checklist: IA para tu Negocio',
        description: 'Una checklist práctica para evaluar dónde y cómo implementar inteligencia artificial en tu empresa. Incluye criterios de decisión y casos de uso reales.',
        longDescription: 'La inteligencia artificial no es solo para grandes corporaciones. Esta checklist te ayuda a identificar las oportunidades más rentables de IA dentro de tu negocio, sin importar su tamaño. Incluye un framework de evaluación para cada área de tu empresa, criterios claros para decidir cuándo vale la pena implementar IA vs. soluciones tradicionales, y ejemplos reales de ROI que puedes esperar.',
        highlights: [
          'Framework de evaluación de oportunidades de IA',
          'Criterios de decisión: IA vs. automatización tradicional',
          'Casos de uso por industria y área funcional',
          'Estimación de ROI y tiempos de implementación',
          'Checklist de preparación de datos para IA',
        ],
        ctaText: 'Descubre cómo la IA puede transformar tu negocio. Descarga la checklist y evalúa tus oportunidades.',
        type: 'pdf',
        tags: ['IA', 'Negocio', 'Estrategia'],
        downloadUrl: '#',
      },
    ],
  },

  contact: {
    title: 'Contacto',
    subtitle: '¿Tienes un proyecto en mente?',
    description: 'Estoy disponible para proyectos freelance, consultoría o colaboraciones. ¡Hablemos sobre cómo puedo ayudarte!',
    email: 'yosoy@luisdavidmag.com',
    ctaLabel: 'Enviar email',

    hero: {
      title: '¿Cómo puedo ayudarte?',
      subtitle: 'Cuéntame sobre tu proyecto o idea. Respondo en menos de 24 horas con una propuesta clara y sin compromiso.',
      ctaLabel: 'Ir al formulario',
    },

    qualification: {
      title: 'Contacta conmigo si:',
      items: [
        'Quieres automatizar procesos con n8n y APIs',
        'Necesitas integrar tu web con Supabase, CRM o herramientas externas',
        'Quieres mejorar la captación de leads y seguimiento automático',
        'Buscas construir pipelines de datos o reporting avanzado',
        'Necesitas soluciones de IA aplicadas a tu negocio',
      ],
    },

    form: {
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@email.com',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntame brevemente sobre tu proyecto o necesidad...',
      buttonLabel: 'Enviar mensaje',
      successMessage: '¡Mensaje enviado! Te respondo en menos de 24 horas.',
      errorMessage: 'Hubo un problema al enviar tu mensaje. Por favor, inténtalo de nuevo.',
      disclaimer: 'Tu información es privada. Nunca compartiré tus datos con terceros.',
      validation: {
        nameRequired: 'El nombre es obligatorio.',
        nameMin: 'El nombre debe tener al menos 2 caracteres.',
        emailRequired: 'El correo electrónico es obligatorio.',
        emailInvalid: 'Por favor, introduce un correo electrónico válido.',
      },
    },
  },

  // =============================================
  // DIAGNOSTIC PAGE (Hidden — no navbar link)
  // =============================================

  diagnostic: {
    hero: {
      subtitle: 'Diagnóstico gratis',
      title: '¿En qué se te va el tiempo en tu negocio?',
      description: 'Contesta 6 preguntas rápidas y descubre qué tareas te quitan más tiempo y qué puedes automatizar primero. Sin tecnicismos.',
      ctaLabel: 'Empezar diagnóstico',
    },

    progress: {
      label: 'Pregunta',
      of: 'de',
    },

    questions: [
      {
        id: 'data-management',
        question: '¿Dónde anotas tus pedidos, ventas y pendientes?',
        options: [
          { label: 'En una libreta o de memoria', value: 1 },
          { label: 'En las notas del celular o en WhatsApp', value: 2 },
          { label: 'En Excel o Google Sheets', value: 3 },
          { label: 'En una app o sistema para mi negocio', value: 4 },
        ],
      },
      {
        id: 'manual-processes',
        question: '¿Cuánto tiempo al día se te va en contestar mensajes de clientes?',
        options: [
          { label: 'Más de 2 horas', value: 1 },
          { label: 'Entre 1 y 2 horas', value: 2 },
          { label: 'Menos de 1 hora', value: 3 },
          { label: 'Casi nada: se contestan solos', value: 4 },
        ],
      },
      {
        id: 'ai-usage',
        question: '¿Usas IA como ChatGPT, Claude o Gemini en tu negocio?',
        options: [
          { label: 'No, y no sé cómo empezar', value: 1 },
          { label: 'La he probado un par de veces', value: 2 },
          { label: 'La uso para algunas cosas', value: 3 },
          { label: 'La uso todos los días', value: 4 },
        ],
      },
      {
        id: 'integrations',
        question: '¿Cuántas tareas repites igualito todos los días?',
        options: [
          { label: 'Casi todas', value: 1 },
          { label: 'Varias', value: 2 },
          { label: 'Pocas', value: 3 },
          { label: 'Casi ninguna', value: 4 },
        ],
      },
      {
        id: 'metrics',
        question: '¿Sabes cuánto vendiste la semana pasada sin ponerte a sacar cuentas?',
        options: [
          { label: 'No', value: 1 },
          { label: 'Tendría que sacar cuentas', value: 2 },
          { label: 'Más o menos', value: 3 },
          { label: 'Sí, lo veo al momento', value: 4 },
        ],
      },
      {
        id: 'time-waste',
        question: '¿Publicas en las redes de tu negocio?',
        options: [
          { label: 'No, no me da el tiempo', value: 1 },
          { label: 'Cuando me acuerdo', value: 2 },
          { label: 'Una o dos veces por semana', value: 3 },
          { label: 'Sí, con un calendario', value: 4 },
        ],
      },
    ],

    results: [
      {
        minScore: 6,
        maxScore: 10,
        level: 'critical',
        emoji: '🔴',
        title: 'Todo depende de ti',
        description: 'Hoy casi todo pasa por tus manos: los mensajes, los pendientes y las cuentas. No es tu culpa: nadie te enseñó otra forma. La buena noticia es que hay mucho tiempo por recuperar.',
        recommendation: 'Empieza por saber en qué se te va el tiempo. En mi Diagnóstico 1:1 lo vemos juntos y sales con tu ruta, en orden.',
      },
      {
        minScore: 11,
        maxScore: 15,
        level: 'developing',
        emoji: '🟡',
        title: 'Ya diste el primer paso',
        description: 'Usas algunas herramientas, pero todavía haces muchas cosas a mano y se te van horas en tareas que se repiten.',
        recommendation: 'Elige una sola tarea y automatízala esta semana. Si quieres empezar por tus redes, mi guía te enseña a crear tus posts con tu propio asistente de IA.',
      },
      {
        minScore: 16,
        maxScore: 20,
        level: 'intermediate',
        emoji: '🟢',
        title: 'Vas por buen camino',
        description: 'Ya ahorras tiempo con algunas herramientas. Lo que sigue es que trabajen juntas para que no tengas que estar encima de todo.',
        recommendation: 'En mi Diagnóstico 1:1 vemos qué conectar primero para que tu negocio avance aunque no estés.',
      },
      {
        minScore: 21,
        maxScore: 24,
        level: 'advanced',
        emoji: '🚀',
        title: 'Tu negocio ya trabaja contigo',
        description: 'Tienes buena parte de tu negocio en orden y automatizado. Ahora toca crecer sin cargarte de trabajo.',
        recommendation: 'Si quieres llevarlo al siguiente nivel, hablemos de qué más puedes automatizar.',
      },
    ],

    form: {
      title: 'Recibe tu diagnóstico en tu correo',
      description: 'Déjame tu nombre y tu correo y te mando tu resultado con lo que te recomiendo hacer primero.',
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@email.com',
      buttonLabel: 'Quiero mi diagnóstico',
      successMessage: '¡Listo! Revisa tu correo: ahí te llega tu diagnóstico.',
      errorMessage: 'Hubo un problema. Por favor, inténtalo de nuevo.',
      disclaimer: 'Tu información es privada. Nunca compartiré tus datos con terceros.',
      validation: {
        nameRequired: 'El nombre es obligatorio.',
        nameMin: 'El nombre debe tener al menos 2 caracteres.',
        emailRequired: 'El correo electrónico es obligatorio.',
        emailInvalid: 'Por favor, introduce un correo electrónico válido.',
      },
    },

    cta: {
      title: '¿Quieres saber por dónde empezar?',
      description: 'En 60 minutos revisamos juntos tu negocio para que sepas qué te quita más tiempo y qué automatizar primero.',
      buttonLabel: 'RESERVA TU DIAGNÓSTICO',
      buttonHref: '/contact',
    },

    navigation: {
      previous: 'Anterior',
      next: 'Siguiente',
      restart: 'Repetir diagnóstico',
      seeResults: 'Ver mi resultado',
    },
  },

  social: {
    linkedin: 'https://www.linkedin.com/in/luisdavidmag/',
    github: 'https://github.com/LuisDavid0912',
    email: 'mailto:yosoy@luisdavidmag.com',
    instagram: 'https://www.instagram.com/luisdavid.mag/',
    youtube: 'https://www.youtube.com/channel/UCbIGQZdHSaTeZqt3ZvV1s4A',
    tiktok: 'https://www.tiktok.com/@luisdavidmag?lang=es-419',
    x: 'https://x.com/LuisDavidMag',
    skool: 'https://skool.com/@luis-david-7838',
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} Luis David. Todos los derechos reservados.`,
  },

  // =============================================
  // GUÍA DE VENTA (/guia/ y /gracias/)
  // =============================================

  guia: {
    visible: true,
    precio: 549,
    moneda: 'MXN',
    pagos: {
      stripe: {
        activo: true,
        // Enlace de PRUEBA: cambiar por el enlace real antes de producción
        url: 'https://buy.stripe.com/test_7sY6oJ78EguCeWu7PK1ZS00',
      },
      mercadoPago: {
        // Se enciende cuando Mercado Pago esté verificado
        activo: false,
        url: 'https://n8n.luisdavidmag.com/webhook/comprar?producto=guia-posts-ia',
      },
    },
    whatsapp: 'https://wa.me/529511685129',
    meta: {
      title: 'Guía · Tus posts listos con tu propio asistente de IA · Luis David',
      description: 'Crea tus posts de Instagram y LinkedIn con IA, en 5 pasos, sin hacerlo todo a mano. Guía en PDF por $549 MXN.',
    },
    hiddenState: {
      beforeLink: 'Muy pronto. Mientras tanto, sígueme en ',
      linkLabel: 'Instagram',
      afterLink: '.',
    },
    testModeNotice: 'Modo de prueba: este botón no cobra de verdad.',
    resourcesBanner: {
      eyebrow: 'GUÍA DIGITAL · PDF',
      title: 'Tus posts listos con tu propio asistente de IA',
      description: 'Crea tus posts de Instagram y LinkedIn con IA, en 5 pasos, sin hacerlo todo a mano.',
      ctaLabel: 'Ver la guía',
      href: '/guia/',
    },
    header: {
      eyebrow: 'GUÍA DIGITAL · PDF',
      title: 'Tus posts listos con tu propio asistente de IA',
      subtitle: 'Crea tus posts de Instagram y LinkedIn con IA, en 5 pasos, sin hacerlo todo a mano.',
      primaryCta: 'QUIERO MI GUÍA',
      mercadoPagoCta: 'Prefiero pagar con Mercado Pago',
      paymentNote: 'Pago seguro. Te llega tu guía al correo en unos minutos.',
      // Temporal: cambiar por la foto nueva (guardarla en originales/, no en ligeros/).
      photo: '/images/photos/web/guia-luis-david.jpg',
      photoAlt: 'Luis David',
      authorCaption: 'Por Luis David',
    },
    problem: {
      title: '¿NO TE DA EL TIEMPO PARA PUBLICAR EN TUS REDES? 👀',
      description: 'Con esta guía aprendes a crear tus posts de Instagram y LinkedIn con tu propio asistente de IA, en 5 pasos, sin hacerlo todo a mano.',
    },
    included: {
      title: 'Dentro tienes:',
      items: [
        '🤖 Tu asistente de IA armado con tu negocio',
        '✍️ Tu primer post y tu primer carrusel',
        '📅 Tus publicaciones de la semana, listas',
      ],
      // [FORMATO_GUIA] Pendiente confirmar por Luis David antes del commit
      formatNote: 'Guía en PDF pensada para el celular, con un video corto por paso.',
    },
    highlight: 'Sin tecnicismos: tú le cuentas qué vendes y tu IA te ayuda a escribirlo ✨',
    faq: {
      title: 'Preguntas frecuentes',
      items: [
        {
          question: '¿Cómo me llega la guía?',
          answer: 'Al terminar de pagar te llega un correo con el botón para descargarla. El enlace dura 7 días: descárgala y guárdala en tu celular o tu compu.',
        },
        {
          question: '¿Y si no me llega el correo?',
          answerBeforeLink: 'Revisa Promociones o Spam. Si no está, escríbeme por ',
          linkLabel: 'WhatsApp',
          answerAfterLink: ' y te la mando yo.',
          linkType: 'whatsapp' as const,
        },
        {
          question: '¿Necesito saber de tecnología?',
          answer: 'No. La guía va paso a paso y cada paso tiene su video.',
        },
        {
          question: '¿Es seguro pagar aquí?',
          answer: 'Sí. El pago lo procesa Stripe o Mercado Pago. Yo nunca veo ni guardo los datos de tu tarjeta.',
        },
        {
          question: '¿Puedo pedir reembolso?',
          // [TEXTO_REEMBOLSO] Pendiente confirmar por Luis David antes del commit
          answerBeforeLink: 'Si en los primeros 7 días después de tu compra sientes que la guía no te sirvió, escríbeme a yosoy@luisdavidmag.com y te devuelvo tu dinero completo. Sin cuestionarios. Consulta los ',
          linkLabel: 'Términos de compra',
          answerAfterLink: '.',
          linkType: 'terms' as const,
          linkHref: '/terminos-de-compra/',
        },
      ],
    },
    closing: {
      title: '¿Lista o listo para recuperar tu tiempo?',
      termsLabel: 'Términos de compra y reembolsos',
      termsHref: '/terminos-de-compra/',
    },
    gracias: {
      meta: {
        title: '¡Gracias por tu compra! · Luis David',
        description: 'Confirmación de compra de tu guía digital.',
      },
      title: '¡Gracias por tu compra! 🤖',
      paragraphs: [
        'En unos minutos te llega tu guía al correo que pusiste. Si no la ves, revisa Promociones o Spam.',
        'Si tu pago quedó pendiente (por ejemplo, en OXXO), la guía te llega en cuanto se acredite.',
      ],
      whatsappCta: 'Escríbeme por WhatsApp',
      homeLabel: 'Volver al inicio',
      homeHref: '/',
    },
  },
};

export type SiteContent = typeof siteContent;
