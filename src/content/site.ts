const SKOOL_URL = 'https://www.skool.com/luis-david-6013/about';

export type SessionStatus = 'open' | 'sold_out';

export interface ResourceProductItem {
  readonly id: string;
  readonly visible: boolean;
  readonly featured?: boolean;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly priceLabel: string;
  readonly formatPill: string;
  readonly statusPill: string;
  readonly statusVariant: 'azul' | 'gris' | 'negra';
  readonly statusSync?: 'sesion';
  readonly highlights: readonly string[];
  readonly ctaLabel: string;
  readonly href: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly imageFit: 'contain' | 'cover';
}

export const siteContent = {
  meta: {
    title: 'Luis David · IA para negocios',
    description:
      'Ayudo a dueños de negocios tradicionales a recuperar tiempo para vender, automatizando con IA lo que hoy hacen a mano, sin tecnicismos.',
    siteUrl: 'https://luisdavidmag.com',
    ogImage: '/og-image.png',
  },

  navbar: {
    logo: 'LUIS DAVID',
    links: [
      { label: 'Inicio', href: '/' },
      { label: 'Diagnóstico gratis', href: '/diagnostico/' },
      { label: 'Recursos', href: '/resources/' },
      { label: 'Aprende IA', href: '/talento/' },
      { label: 'Sobre mí', href: '/about/' },
      { label: 'Contacto', href: '/contact/' },
      { label: 'Mini Apps', href: '/miniapps/' },
    ],
  },

  // =============================================
  // HOME PAGE (/)
  // =============================================

  home: {
    hero: {
      eyebrow: 'IA para negocios · sin tecnicismos',
      titleBefore: 'Recupera tu tiempo para ',
      titleHighlight: 'vender',
      titleAfter: '.',
      description:
        'Soy Luis David. Ayudo a dueños de negocios tradicionales a automatizar con IA lo que hoy hacen a mano: los mensajes, los pendientes, las publicaciones y el seguimiento a clientes.',
      primaryCta: {
        label: 'Haz el diagnóstico gratis',
        href: '/diagnostico/',
      },
      secondaryLink: {
        label: 'Ver la guía',
        href: '/guia/',
      },
      photo: '/images/photos/web/portada-luis-david.jpg',
      photoAlt: 'Luis David',
      badge: '¿Precio?',
      chat: {
        header: '🤖 Tu WhatsApp',
        clientMessage: '¿Abren hoy?',
        aiReply: 'Sí, de 9 a 7.',
        badge: '⚡ automático',
      },
    },

    problem: {
      eyebrow: 'Te entiendo',
      title: 'El día no te alcanza, y no es tu culpa.',
      titleText: 'El día no te',
      titleAccent: 'alcanza',
      paragraphs: [
        'Contestas los mismos mensajes todo el día, anotas pedidos en la libreta, sacas cuentas a mano y las redes se quedan para «cuando haya tiempo».',
        'Nadie te enseñó otra forma. Hoy la IA puede hacer buena parte de ese trabajo por ti, sin que te vuelvas experto en tecnología.',
      ],
      comparison: {
        manual: {
          etiqueta: '× A mano',
          texto: 'Respondes uno por uno los mismos mensajes.',
        },
        conIA: {
          etiqueta: '✓ Con IA',
          texto: 'Precios, horarios y ubicación se contestan al instante.',
        },
      },
      darkBlockLabel: 'No es tu culpa',
    },

    howIHelp: {
      eyebrow: 'Cómo te ayudo',
      title: 'Lo que la IA puede hacer por tu negocio',
      titleText: 'Lo que la IA hace por tu',
      titleAccent: 'negocio',
      items: [
        {
          id: 'mensajes',
          title: 'Mensajes',
          description: 'Tu WhatsApp contesta las preguntas de siempre, de día y de noche.',
        },
        {
          id: 'contenido',
          title: 'Contenido',
          description: 'Tus posts de la semana, listos con tu propio asistente de IA.',
        },
        {
          id: 'seguimiento',
          title: 'Seguimiento',
          description: 'Que ningún cliente se quede sin respuesta.',
        },
        {
          id: 'en-linea',
          title: 'Tu negocio en línea',
          description: 'Un sitio o tienda donde te encuentren y te compren.',
        },
      ],
    },

    myBusiness: {
      eyebrow: 'Sin cuentos',
      title: 'Lo que ya funciona en mi negocio',
      titleText: 'Lo que ya funciona en mi',
      titleAccent: 'negocio',
      rowLabel: 'Hoy',
      description:
        'Todavía no te enseño casos de clientes porque estoy empezando. Te enseño lo que ya uso todos los días.',
      items: [
        {
          id: 'sitio',
          title: 'Mi sitio',
          description: 'Recibe a quien me busca y me avisa al instante.',
          imagen: '',
        },
        {
          id: 'crm',
          title: 'Mi CRM',
          description: 'Veo a cada cliente y en qué va, en un solo lugar.',
          imagen: '',
        },
        {
          id: 'instagram',
          title: 'Mis respuestas de Instagram',
          description: 'Contestan los mensajes y comentarios solas.',
          imagen: '',
        },
        {
          id: 'whatsapp',
          title: 'Mi WhatsApp',
          description: 'Atiende a mis clientes y me avisa cuando alguien quiere hablar conmigo.',
          imagen: '',
        },
      ],
    },

    start: {
      eyebrow: 'Por dónde empezar',
      title: 'Tres pasos, a tu ritmo',
      titleText: 'Tres pasos,',
      titleAccent: 'a tu ritmo',
      step1: {
        number: '01',
        displayNumber: '1',
        title: 'Diagnóstico gratis',
        description:
          '6 preguntas, 2 minutos. Te dice en qué se te va el tiempo y qué automatizar primero.',
        ctaLabel: 'Hacer el diagnóstico',
        href: '/diagnostico/',
        pill: '⏱ 2 min',
      },
      step2: {
        number: '02',
        displayNumber: '2',
        title: 'Guía: tus posts listos con tu propio asistente de IA',
        description: 'Tu propio asistente de IA para tus redes, en 5 pasos.',
        linkLabel: 'Ver la guía',
        href: '/guia/',
      },
      step3: {
        number: '03',
        displayNumber: '3',
        title: 'Diagnóstico 1:1',
        description:
          '60 minutos para encontrar juntos qué te quita más tiempo y qué automatizar primero.',
        price: '$1,500 MXN',
        disponible: true,
        soonLabel: 'Muy pronto',
        linkLabel: 'Ver el diagnóstico 1:1',
        href: '/sesion/',
      },
    },

    aboutShort: {
      text: 'Nací en Oaxaca y a los 18 me fui a Yucatán a estudiar Ingeniería en Datos. Desde entonces programo y automatizo. Hoy llevo eso a los negocios de toda la vida.',
      signature: 'Luis David',
      linkLabel: 'Conoce mi historia',
      href: '/about/',
      photo: '/images/photos/web/guia-luis-david.jpg',
      photoAlt: 'Luis David',
    },

    newsletter: {
      titleText: 'Ideas de IA, en tu',
      titleAccent: 'correo',
    },

    closing: {
      title: '¿No sabes por dónde empezar?',
      titleText: '¿No sabes por dónde',
      titleAccent: 'empezar?',
      description: 'Haz el diagnóstico gratis: son 6 preguntas y te dice qué automatizar primero.',
      ctaLabel: 'Haz el diagnóstico gratis',
      href: '/diagnostico/',
    },
  },

  newsletter: {
    subtitle: 'Newsletter',
    title: 'Ideas de IA para tu negocio, en tu correo',
    headline: {
      before: 'Ideas de IA para tu negocio, ',
      em: 'en tu correo',
      after: '',
    },
    description: 'Ejemplos prácticos para ahorrar tiempo, sin tecnicismos.',
    fine: 'Sin spam · darse de baja cuando quieras',
    namePlaceholder: 'Tu nombre',
    nameLabel: 'Nombre',
    emailPlaceholder: 'tu@email.com',
    emailLabel: 'Correo electrónico',
    buttonLabel: 'Quiero recibirlas',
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

  about: {
    hero: {
      eyebrow: 'Sobre mí · Oaxaca → Yucatán',
      titleBefore: 'Ingeniero de datos, para negocios',
      titleHighlight: 'reales',
      description:
        'Soy Luis David. Nací en Oaxaca y a los 18 me fui a Yucatán a estudiar Ingeniería en Datos. Hoy uso lo que sé de programación, datos e IA para ayudar a dueños de negocios de toda la vida a recuperar su tiempo, sin tecnicismos.',
      pills: ['Oaxaca → Yucatán', 'Ingeniero en Datos', 'IA sin tecnicismos'],
      primaryCta: {
        label: 'Haz el diagnóstico gratis',
        href: '/diagnostico/',
      },
      secondaryLink: {
        label: 'Ver la guía',
        href: '/guia/',
      },
      photo: '/images/photos/web/guia-luis-david.jpg',
      photoAlt: 'Luis David',
    },

    story: {
      eyebrow: 'Mi historia',
      titleText: 'De programar sistemas a',
      titleAccent: 'ayudar negocios',
      paragraphs: [
        'Crecí viendo de cerca cómo funciona un negocio tradicional: abrir temprano, contestar los mismos mensajes todo el día, anotar pedidos a mano y quedarse sin tiempo para lo que de verdad hace crecer las ventas.',
        'Cuando estudié Ingeniería en Datos aprendí a armar sistemas que organizan información y automatizan tareas repetitivas. Me di cuenta de que casi toda la gente que explica IA habla con palabras de programador y deja fuera a quienes más tiempo necesitan recuperar.',
      ],
      darkBlockLabel: 'Por qué hago esto',
      darkBlockText:
        'La tecnología por sí sola no sirve de nada si nadie la entiende. Mi trabajo es traducir la IA y la automatización a pasos sencillos que puedas usar hoy en tu negocio, aunque no sepas programar.',
    },

    approach: {
      eyebrow: 'Mi enfoque',
      titleText: 'Tecnología práctica,',
      titleAccent: 'sin rodeos',
      comparison: {
        manual: {
          etiqueta: '× Lo que no hago',
          texto:
            'Venderte herramientas complicadas, palabras en inglés ni promesas mágicas de resultados de la noche a la mañana.',
        },
        conIA: {
          etiqueta: '✓ Lo que sí hago',
          texto:
            'Encontrar qué tareas te quitan más horas hoy y armar sistemas sencillos que puedas entender y controlar tú mismo.',
        },
      },
      principles: [
        {
          id: 'orden',
          number: '01',
          title: 'Primero el orden',
          description:
            'Antes de meter IA, vemos dónde se te va el tiempo y qué conviene automatizar primero.',
        },
        {
          id: 'espanol',
          number: '02',
          title: 'Español sencillo',
          description:
            'Cada paso, guía o sistema va explicado claro, con ejemplos de negocios reales y sin jerga técnica.',
        },
        {
          id: 'casa',
          number: '03',
          title: 'Probado en casa',
          description:
            'Todo lo que enseño lo uso primero en mi propio negocio todos los días: mensajes, contenido y seguimiento.',
        },
      ],
    },

    areas: {
      eyebrow: 'Lo que hago',
      titleText: 'Tres áreas donde aplico',
      titleAccent: 'IA y datos',
      description:
        'Todo apunta al mismo objetivo: que tu negocio trabaje con más orden y menos horas pegado al celular.',
      rowLabel: 'Cómo ayuda',
      items: [
        {
          id: 'mensajes',
          title: 'Mensajes y atención',
          description:
            'WhatsApp e Instagram contestan precios, horarios y dudas repetidas al instante, y te avisan cuando alguien quiere cerrar.',
        },
        {
          id: 'contenido',
          title: 'Contenido con IA',
          description:
            'Tu propio asistente entrenado con la voz de tu negocio para sacar tus posts y carruseles de la semana en minutos.',
        },
        {
          id: 'datos',
          title: 'Datos y seguimiento',
          description:
            'Dejar la libreta atrás: ver tus clientes, pedidos y números clave en un solo lugar para decidir con claridad.',
        },
      ],
    },

    commitment: {
      eyebrow: 'Mi compromiso',
      quote:
        'No te voy a prometer ventas automáticas ni seguidores de la noche a la mañana. Te ayudo a recuperar horas cada semana con herramientas reales que ya funcionan hoy, explicadas paso a paso.',
      signature: 'Luis David',
      role: 'Ingeniero en Datos · IA para negocios',
    },

    closing: {
      titleText: '¿Quieres saber por dónde',
      titleAccent: 'empezar?',
      description:
        'Haz el diagnóstico gratis en 2 minutos o escríbeme directamente si tienes un proyecto en mente.',
      primaryCta: {
        label: 'Haz el diagnóstico gratis',
        href: '/diagnostico/',
      },
      secondaryLink: {
        label: 'Escríbeme',
        href: '/contact/',
      },
    },
  },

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
      href: 'https://www.skool.com/luis-david-6013/about',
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
      subtitle: 'Comunidad en Skool',
      eyebrow: 'Aprende IA · Comunidad en Skool',
      title: 'Acelera tu carrera en Datos e Inteligencia Artificial',
      titleBefore: 'Aprende IA y datos',
      titleHighlight: 'en la práctica',
      description: 'Programas de formación, mentoría y recursos diseñados exclusivamente para estudiantes y profesionales que buscan destacar en el ecosistema tecnológico actual.',
      lead: 'Únete a mi comunidad en Skool para aprender inteligencia artificial, datos y automatización con proyectos reales, guías prácticas y dudas resueltas en español sencillo.',
      ctaPrimary: {
        label: 'Entrar a la comunidad en Skool',
        href: 'https://www.skool.com/luis-david-6013/about',
      },
      ctaSecondary: {
        label: 'Ver qué incluye',
        href: '#beneficios',
      },
    },
    skoolCard: {
      eyebrow: 'Comunidad abierta',
      badge: 'Gratis',
      title: 'Luis David · Comunidad en Skool',
      subtitle: 'Un espacio práctico para aprender IA y datos sin teoría de relleno.',
      highlights: [
        'Guías y flujos reales explicados paso a paso',
        'Respuestas directas a tus dudas sobre IA y automatización',
        'Comunidad activa de estudiantes, curiosos y emprendedores',
      ],
      // Sube tu banner horizontal de Skool (1084x576 / 16:9) a public/images/photos/web/banner-skool.jpg y pon la ruta aquí
      bannerImage: '',
      bannerAlt: 'Banner de la comunidad de Luis David en Skool',
      bannerPlaceholderLabel: 'Banner de Skool · 16:9',
      urlLabel: 'skool.com/luis-david-6013',
      ctaLabel: 'Ir al perfil en Skool',
      logo: '/images/photos/skoollogo.png',
      logoAlt: 'Logo de Skool',
    },
    benefits: {
      eyebrow: 'Qué hay en Skool',
      title: '¿Por qué capacitarte conmigo?',
      titleText: 'Menos teoría,',
      titleAccent: 'más sistemas reales',
      darkBlockLabel: 'Para quién es esta comunidad',
      darkBlockText:
        'Para estudiantes, profesionistas curiosos y futuros emprendedores que quieren entender cómo funcionan los datos y la IA en el mundo real, no solo ver videos de teoría.',
      ctaLabel: 'Unirme a Skool',
      items: [
        {
          number: '01',
          title: 'Aprendizaje Práctico',
          description: 'No más teoría sin aplicación. Construirás proyectos reales que enriquecerán tu portafolio desde el primer día.',
        },
        {
          number: '02',
          title: 'Mentoría Directa',
          description: 'Recibe feedback sobre tu código y decisiones para evitar los errores más comunes de la industria.',
        },
        {
          number: '03',
          title: 'Comunidad activa',
          description: 'Conéctate con otros estudiantes y profesionales apasionados. Comparte dudas y colabora en grupo.',
        },
      ],
    },
    programs: {
      eyebrow: 'Dentro de la comunidad',
      title: 'Rutas de Aprendizaje',
      titleText: 'Lo que estamos armando',
      titleAccent: 'dentro de Skool',
      subtitle:
        'Estoy publicando rutas paso a paso dentro de la comunidad. Entra hoy a Skool para empezar con los recursos disponibles y enterarte primero cuando salga cada módulo.',
      rowLabel: 'Qué aprenderás',
      ctaLabel: 'Entrar a Skool para acceder',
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
    closing: {
      titleText: '¿Listo para aprender IA',
      titleAccent: 'en comunidad?',
      description:
        'Entra a mi perfil de Skool, revisa lo que estamos construyendo y únete gratis para empezar hoy.',
      primaryCta: {
        label: 'Entrar gratis a Skool',
        href: 'https://www.skool.com/luis-david-6013/about',
      },
      secondaryLink: {
        label: '¿Tienes negocio? Haz el diagnóstico',
        href: '/diagnostico/',
      },
    },
  },

  // =============================================
  // RESOURCES PAGE
  // =============================================

  resources: {
    subtitle: 'Recursos',
    eyebrow: 'Recursos gratis',
    title: 'Aprende con Materiales Gratuitos',
    titleBefore: 'Guías y plantillas',
    titleHighlight: 'gratuitas',
    headline: {
      before: 'Guías, plantillas y herramientas ',
      em: 'gratuitas',
      after: '.',
    },
    lead: 'Material práctico para empezar a implementar IA y automatización en tu negocio sin costo — el mismo que uso en mis consultorías.',
    description: 'Guías, plantillas y recursos prácticos sobre Data Engineering, Automatización e IA. Solo necesitas tu nombre y correo para descargarlos.',
    catalogEyebrow: 'Descargas',
    catalogTitleText: 'Material práctico para tu',
    catalogTitleAccent: 'negocio',
    newsletterTitleText: 'Ideas de IA, en tu',
    newsletterTitleAccent: 'correo',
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
    detail: {
      eyebrowPrefix: 'Recurso gratis',
      aboutEyebrow: 'De qué trata',
      aboutTitleText: 'Qué vas a',
      aboutTitleAccent: 'encontrar',
      includesEyebrow: 'Incluye',
      includesTitle: 'Lo que trae esta descarga',
      accessCardEyebrow: 'Acceso gratuito',
      accessCardTitle: 'Descárgalo sin costo',
      formatPdfLabel: 'PDF · gratis',
      formatVideoLabel: 'Video · gratis',
      closeLabel: 'Cerrar',
      moreEyebrow: 'Más recursos',
      moreTitleText: 'Sigue con estos',
      moreTitleAccent: 'materiales',
      closing: {
        titleText: '¿Quieres saber qué automatizar',
        titleAccent: 'primero?',
        description:
          'Haz el diagnóstico gratis: son 6 preguntas y en 2 minutos te dice por dónde empezar en tu negocio.',
        ctaLabel: 'Haz el diagnóstico gratis',
        href: '/diagnostico/',
      },
    },
    hub: {
      eyebrow: 'Recursos y productos',
      titleBefore: 'Herramientas prácticas para tu',
      titleHighlight: 'negocio',
      lead: 'Guías paso a paso y sesiones 1 a 1 para recuperar tiempo en tu negocio usando IA, sin tecnicismos.',
      catalogEyebrow: 'Disponibles ahora',
      catalogTitleText: 'Elige cómo empezar',
      catalogTitleAccent: 'hoy',
      catalogDescription:
        'Aquí iré sumando mis guías, sesiones y futuros productos para negocios.',
      emptyMessage: 'Muy pronto habrá nuevos recursos disponibles aquí.',
      sessionStatusOverrides: {
        open: {
          statusPill: 'Disponible · 8 plazas',
          statusVariant: 'azul' as const,
          ctaLabel: 'Ver diagnóstico 1:1',
        },
        sold_out: {
          statusPill: 'Plazas agotadas',
          statusVariant: 'gris' as const,
          ctaLabel: 'Apuntarme a la lista',
        },
      },
      products: [
        {
          id: 'guia-posts-ia',
          visible: true,
          featured: true,
          eyebrow: 'Guía digital · PDF',
          title: 'Tus posts listos con tu propio asistente de IA',
          description:
            'Crea tus posts de Instagram y LinkedIn con IA, en 5 pasos, sin hacerlo todo a mano.',
          priceLabel: '$549 MXN',
          formatPill: 'PDF · 5 pasos',
          statusPill: 'Disponible',
          statusVariant: 'azul',
          highlights: [
            '45 páginas prácticas con plantillas listas para usar',
            'Un video corto por paso, sin tecnicismos',
            'Descarga inmediata en tu correo',
          ],
          ctaLabel: 'Ver la guía',
          href: '/guia/',
          image: '/images/guia/portada-guia.png',
          imageAlt:
            'Portada de la guía Tus posts listos con tu propio asistente de IA',
          imageFit: 'contain',
        },
        {
          id: 'diagnostico-1-1',
          visible: true,
          featured: true,
          eyebrow: 'Diagnóstico 1:1 · 60 min',
          title: '¿En qué se te va el tiempo?',
          description:
            'En 60 minutos revisamos juntos tu negocio para que sepas qué te quita más tiempo y qué automatizar primero.',
          priceLabel: '$1,500 MXN',
          formatPill: 'Google Meet · 60 min',
          statusPill: 'Disponible · 8 plazas',
          statusVariant: 'azul',
          statusSync: 'sesion',
          highlights: [
            'Formulario previo + videollamada de 60 min por Google Meet',
            'Plan escrito en 48 horas con tus 3 prioridades en orden',
            '7 días para escribirme tus dudas por correo (o WhatsApp, si me dejas tu número)',
          ],
          ctaLabel: 'Ver diagnóstico 1:1',
          href: '/sesion/',
          image: '/images/photos/web/portada-luis-david.jpg',
          imageAlt: 'Luis David',
          imageFit: 'cover',
        },
      ] satisfies readonly ResourceProductItem[],
    },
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
    eyebrow: 'Contacto · Respuesta en menos de 24 h',
    subtitle: '¿Tienes un proyecto en mente?',
    description: 'Estoy disponible para proyectos freelance, consultoría o colaboraciones. ¡Hablemos sobre cómo puedo ayudarte!',
    email: 'yosoy@luisdavidmag.com',
    ctaLabel: 'Enviar email',
    directEmailLabel: '¿Prefieres correo directo?',
    formEyebrow: 'Escríbeme',
    formTitleText: 'Cuéntame de tu',
    formTitleAccent: 'negocio',
    formDescription: 'Déjame tus datos y en qué te gustaría ahorrar tiempo o automatizar.',
    qualificationLabel: 'Escríbeme si...',
    qualificationPlainItems: [
      'Quieres que tu WhatsApp o Instagram respondan sin que estés pegado al celular',
      'Necesitas sacar tus posts y contenido de la semana con un asistente de IA',
      'Quieres dejar la libreta atrás y tener orden con tus clientes y pedidos',
      'Buscas tener presencia en línea clara donde te encuentren y te contacten',
      'Tienes tareas que repites todos los días y quieres automatizarlas paso a paso',
    ],

    hero: {
      title: '¿Cómo puedo ayudarte?',
      titleBefore: '¿Cómo te puedo',
      titleHighlight: 'ayudar?',
      subtitle: 'Cuéntame sobre tu proyecto o idea. Respondo en menos de 24 horas con una propuesta clara y sin compromiso.',
      lead: 'Cuéntame brevemente qué hace tu negocio o qué idea tienes en mente. Te respondo en menos de 24 horas, claro y sin compromiso.',
      ctaLabel: 'Ir al formulario',
    },

    closing: {
      titleText: '¿Prefieres empezar en',
      titleAccent: '2 minutos?',
      description: 'Haz el diagnóstico gratis: son 6 preguntas y te dice qué automatizar primero.',
      ctaLabel: 'Haz el diagnóstico gratis',
      href: '/diagnostico/',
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
  // DIAGNOSTIC PAGE (/diagnostico/)
  // =============================================

  diagnostic: {
    meta: {
      title: 'Diagnóstico gratis: ¿en qué se te va el tiempo? · Luis David',
      description:
        '6 preguntas, 2 minutos. Descubre qué tareas te quitan más tiempo en tu negocio y qué automatizar primero.',
    },

    hero: {
      eyebrow: 'Diagnóstico gratis',
      titleBefore: '¿En qué se te va',
      titleHighlight: 'el tiempo',
      titleAfter: 'en tu negocio?',
      description:
        'Contesta 6 preguntas rápidas y descubre qué tareas te quitan más tiempo y qué puedes automatizar primero. Sin tecnicismos.',
      pills: ['6 preguntas', '2 minutos', 'Gratis'] as const,
      ctaLabel: 'Empezar diagnóstico',
    },

    progress: {
      label: 'Pregunta',
      of: 'de',
      valueTextTemplate: 'Pregunta {actual} de {total}',
      ariaLabel: 'Progreso del diagnóstico',
    },

    optionLetters: ['A', 'B', 'C', 'D'] as const,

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
        level: 'critical' as const,
        emoji: '🔴',
        title: 'Todo depende de ti',
        description:
          'Hoy casi todo pasa por tus manos: los mensajes, los pendientes y las cuentas. No es tu culpa: nadie te enseñó otra forma. La buena noticia es que hay mucho tiempo por recuperar.',
        recommendation:
          'Durante 3 días, anota en qué se te va el tiempo. Lo que más se repita es lo primero que conviene automatizar.',
      },
      {
        minScore: 11,
        maxScore: 15,
        level: 'developing' as const,
        emoji: '🟡',
        title: 'Ya diste el primer paso',
        description:
          'Usas algunas herramientas, pero todavía haces muchas cosas a mano y se te van horas en tareas que se repiten.',
        recommendation:
          'Elige una sola tarea que repites todos los días y automatízala esta semana. Si es contestar mensajes, empieza con las respuestas rápidas de WhatsApp Business.',
      },
      {
        minScore: 16,
        maxScore: 20,
        level: 'intermediate' as const,
        emoji: '🟢',
        title: 'Vas por buen camino',
        description:
          'Ya ahorras tiempo con algunas herramientas. Lo que sigue es que trabajen juntas para que no tengas que estar encima de todo.',
        recommendation:
          'Haz que tus pedidos, mensajes y ventas lleguen a un mismo lugar, sin copiarlos a mano de un lado a otro.',
      },
      {
        minScore: 21,
        maxScore: 24,
        level: 'advanced' as const,
        emoji: '🚀',
        title: 'Tu negocio ya trabaja contigo',
        description:
          'Tienes buena parte de tu negocio en orden y automatizado. Ahora toca crecer sin cargarte de trabajo.',
        recommendation:
          'Revisa cuánto tiempo te ahorra cada herramienta y quita las que no usas. Lo siguiente suele ser automatizar el seguimiento a clientes.',
      },
    ],

    resultSection: {
      eyebrow: 'Tu resultado',
      levelCounterTemplate: 'Nivel {actual} de {total}',
      meterAriaLabel: 'Escala de 4 niveles de automatización',
      firstStepLabel: 'Lo primero que yo haría',
    },

    form: {
      title: '¿Te lo mando a tu correo?',
      description:
        'Te envío tu resultado y lo que te recomiendo hacer primero, para que lo tengas a la mano.',
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@email.com',
      buttonLabel: 'Mándamelo',
      submittingLabel: 'Enviando…',
      formAriaLabel: 'Formulario para recibir tu resultado por correo',
      errorCloseAriaLabel: 'Cerrar mensaje de error',
      successTitleTemplate: 'Listo, {nombre}. Te mandé tu resultado a {correo}.',
      successNote: 'Si en 5 minutos no lo ves, revisa Promociones o Spam.',
      errorMessage: 'Hubo un problema. Por favor, inténtalo de nuevo.',
      disclaimer:
        'Solo uso tu correo para mandarte tu resultado y consejos útiles. Puedes darte de baja cuando quieras.',
      privacyLinkLabel: 'Aviso de privacidad',
      privacyLinkHref: '/politica-de-privacidad/',
      validation: {
        nameRequired: 'El nombre es obligatorio.',
        nameMin: 'El nombre debe tener al menos 2 caracteres.',
        emailRequired: 'El correo electrónico es obligatorio.',
        emailInvalid: 'Por favor, introduce un correo electrónico válido.',
      },
    },

    nextStepLabel: 'Tu siguiente paso',

    nextSteps: {
      critical: {
        title: 'Que no tengas que resolverlo solo',
        description:
          'En una sesión 1:1 de 60 minutos revisamos tu negocio juntos y te entrego por escrito tus 3 prioridades, en orden.',
        primaryButton: { label: 'Ver la sesión 1:1', href: '/sesion/' },
        secondaryLink: {
          label: 'Únete gratis a mi comunidad',
          href: SKOOL_URL,
          external: true as const,
        },
      },
      developing: {
        title: 'Empieza por tus redes',
        description:
          'Mi guía te enseña a crear tus posts de la semana con tu propio asistente de IA, en 5 pasos.',
        primaryButton: { label: 'Ver la guía', href: '/guia/' },
        secondaryLink: {
          label: 'Prefiero una sesión 1:1',
          href: '/sesion/',
          external: false as const,
        },
        fallbackWhenGuiaHidden: {
          title: 'Empieza por tu primera automatización',
          description:
            'En una sesión 1:1 de 60 minutos vemos qué te quita más tiempo hoy y qué automatizar primero, con tu plan por escrito.',
          primaryButton: { label: 'Ver la sesión 1:1', href: '/sesion/' },
          secondaryLink: {
            label: 'Únete gratis a mi comunidad',
            href: SKOOL_URL,
            external: true as const,
          },
        },
      },
      intermediate: {
        title: 'Haz que tus herramientas trabajen juntas',
        description:
          'En una sesión 1:1 vemos qué conectar primero para que tu negocio avance aunque no estés. Te llevas tu plan por escrito.',
        primaryButton: { label: 'Ver la sesión 1:1', href: '/sesion/' },
        secondaryLink: {
          label: 'Ver la guía',
          href: '/guia/',
          external: false as const,
        },
      },
      advanced: {
        title: 'Crece sin cargarte de trabajo',
        description:
          'En una sesión 1:1 vemos qué más automatizar para crecer sin sumar horas.',
        primaryButton: { label: 'Ver la sesión 1:1', href: '/sesion/' },
        secondaryLink: {
          label: 'Únete gratis a mi comunidad',
          href: SKOOL_URL,
          external: true as const,
        },
      },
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
    email: 'mailto:yosoy@luisdavidmag.com',
    instagram: 'https://www.instagram.com/luisdavid.mag/',
    youtube: 'https://www.youtube.com/channel/UCbIGQZdHSaTeZqt3ZvV1s4A',
    tiktok: 'https://www.tiktok.com/@luisdavidmag?lang=es-419',
    x: 'https://x.com/LuisDavidMag',
    skool: SKOOL_URL,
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
        url: 'https://buy.stripe.com/aFa5kF4ZT6TgbNp39O1ck00',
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
    coverImage: '/images/guia/portada-guia.png',
    coverAlt: 'Portada de la guía Tus posts listos con tu propio asistente de IA',
    hero: {
      eyebrow: 'Guía práctica · 5 pasos · PDF',
      titleBefore: 'Tus posts listos',
      titleHighlight: 'con IA',
      titleAfter: '',
      lead: 'Con tu propio asistente de IA. Crea tus posts de Instagram y LinkedIn en 5 pasos, sin hacerlo todo a mano.',
    },
    video: {
      eyebrow: 'Video · 1 a 2 minutos',
      titleText: 'Mira la guía',
      titleAccent: 'en 2 minutos',
      description:
        'Un recorrido rápido donde te enseño qué trae por dentro, cómo armas tu asistente y cómo sales con tu semana de publicaciones lista.',
      url: '', // Pegar aquí la URL de YouTube/Vimeo o archivo MP4 cuando el video esté listo
      durationLabel: '1–2 min · horizontal',
      placeholderTitle: 'Video de presentación próximamente',
      placeholderSubtitle:
        'Espacio horizontal (16:9) listo para el video explicando la guía en 1 o 2 minutos.',
    },
    problemEditorial: {
      eyebrow: 'El problema',
      titleText: '¿No te da el tiempo para',
      titleAccent: 'publicar?',
    },
    includedEditorial: {
      eyebrow: 'Lo que te llevas',
      cards: [
        {
          number: '01',
          title: 'Tu asistente de IA',
          description:
            'Configurado paso a paso con lo que vendes, tu tono y tus clientes para que escriba como tú.',
        },
        {
          number: '02',
          title: 'Tu primer post y carrusel',
          description:
            'De la idea al carrusel listo para publicar, con guías claras y ejemplos reales.',
        },
        {
          number: '03',
          title: 'Tu semana de contenido',
          description:
            'Un sistema simple para dejar tus publicaciones de la semana listas en minutos, no en horas.',
        },
      ],
      highlightEyebrow: 'Sin tecnicismos',
      highlightText:
        'Tú le cuentas qué vendes y tu propio asistente de IA te ayuda a escribirlo, sin programar y sin palabras raras.',
    },
    preview: {
      eyebrow: 'Por dentro de la guía',
      titleText: 'Así se ve',
      titleAccent: 'por dentro',
      description:
        '45 páginas prácticas en 5 pasos con ejercicios, plantillas listas para usar y un plan de acción para aplicar desde hoy.',
      image: '/images/guia/interior-guia.jpg',
      imageAlt: 'Vista previa del índice de 21 secciones y la carta de bienvenida de la guía',
      pills: ['45 páginas', '5 pasos guiados', 'Plantillas incluidas'],
      steps: [
        { number: 1, title: 'Crea tu asistente' },
        { number: 2, title: 'Cuéntale de tu negocio' },
        { number: 3, title: 'Tu tono, tu estilo y tus clientes' },
        { number: 4, title: 'Tu primer post y tu carrusel' },
        { number: 5, title: 'Tu semana de publicaciones' },
      ],
    },
    faqEditorial: {
      eyebrow: 'Dudas comunes',
      titleText: 'Preguntas',
      titleAccent: 'frecuentes',
      description: 'Las respuestas claras antes de descargar tu guía. Sin letras chiquitas.',
      helpEyebrow: '¿Otra duda?',
      helpText: 'Si tienes alguna pregunta sobre la guía o el pago, escríbeme directo y te respondo yo.',
      helpCtaLabel: 'Escríbeme por WhatsApp',
    },
    closingEditorial: {
      titleText: '¿Listo para recuperar',
      titleAccent: 'tu tiempo?',
      description:
        'Descarga la guía, sigue los 5 pasos a tu ritmo y deja listas las publicaciones de tu negocio.',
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

  // =============================================
  // DIAGNÓSTICO 1:1 (/sesion/)
  // =============================================

  sesion: {
    estado: 'open' as SessionStatus,
    precio: 1500,
    moneda: 'MXN',
    calLink: 'luisdavidmag/diagnostico-1-1',
    waitlistSource: 'waitlist-diagnostico-1-1',
    whatsapp: 'https://wa.me/529511685129',
    meta: {
      title: 'Diagnóstico 1:1: ¿en qué se te va el tiempo? · Luis David',
      description:
        'En 60 minutos revisamos juntos tu negocio para que sepas qué te quita más tiempo y qué automatizar primero.',
    },
    hero: {
      eyebrowByStatus: {
        open: 'Diagnóstico 1:1 · 60 minutos',
        sold_out: 'Diagnóstico 1:1 · Plazas agotadas',
      },
      titleBefore: '¿En qué se te',
      titleSecondLineBefore: 'va',
      titleHighlight: 'el tiempo?',
      lead: 'En 60 minutos revisamos juntos tu negocio para que sepas qué te quita más tiempo y qué automatizar primero.',
      priceLine:
        'Pago único · Solo 8 plazas fundadoras (2 por semana, lunes y jueves).',
      pills: ['60 minutos', 'Google Meet', 'Solo 8 plazas'],
      ctaByStatus: {
        open: 'RESERVA TU DIAGNÓSTICO',
        sold_out: 'Apuntarme a la lista',
      },
      photo: '/images/photos/web/portada-luis-david.jpg',
      photoAlt: 'Luis David',
      photoCaptionEyebrow: 'Sesión 1 a 1 con Luis David',
      photoCaptionText: '60 minutos en vivo · Plan escrito en 48 h',
    },
    problem: {
      eyebrow: 'El problema',
      titleText: '¿Sientes que el día no te',
      titleAccent: 'alcanza?',
      description:
        'Entre mensajes, pedidos, pendientes y cuentas, se te va el día operando y te queda poco tiempo para vender y atender bien a tus clientes.',
      highlightEyebrow: 'Te entiendo',
      highlightQuote:
        'Hacer todo a mano no te deja atender a tus clientes.',
      highlightNote:
        'Solo 8 plazas fundadoras (2 por semana, lunes y jueves) para revisar tu negocio con calma y entregarte tu plan escrito en 48 horas.',
    },
    included: {
      eyebrow: 'Qué incluye',
      titleText: 'Lo que te llevas en',
      titleAccent: '4 piezas',
      description:
        'Todo está pensado para que salgas con claridad real sobre tu negocio, sin tecnicismos.',
      items: [
        {
          number: 1,
          title: 'Formulario previo',
          description:
            'Me cuentas de tu negocio antes de entrar, para no perder tiempo en la llamada.',
        },
        {
          number: 2,
          title: 'Videollamada de 60 minutos',
          description: 'Por Google Meet, desde tu celular o computadora.',
        },
        {
          number: 3,
          title: 'Plan escrito en 48 horas',
          description:
            'Te entrego tus 3 prioridades en orden para que sepas qué automatizar primero.',
        },
        {
          number: 4,
          title: 'Seguimiento de 7 días',
          description:
            'Tienes 7 días después de la sesión para escribirme tus dudas por correo (o por WhatsApp, si me dejas tu número).',
        },
      ],
    },
    fit: {
      eyebrow: 'Antes de reservar',
      titleText: '¿Esta sesión es',
      titleAccent: 'para ti?',
      description:
        'Prefiero ser claro desde antes para que solo reserves si de verdad te va a servir.',
      yesLabel: '✓ Es para ti si',
      yesItems: [
        'Tienes un negocio abierto, o estás por abrirlo, y sientes que el día no te va a alcanzar.',
        'Haces casi todo a mano: libretas, mensajes y pendientes.',
        'Quieres aprender a usar la IA en tu negocio, aunque no sepas ni por dónde empezar.',
      ],
      noLabel: '× No es para ti si',
      noItems: [
        'Esperas salir de la sesión con todo ya automatizado: aquí encontramos qué automatizar y en qué orden.',
        'Buscas que te garantice ventas o ingresos: eso depende de muchas cosas que no controlo.',
      ],
    },
    action: {
      policyNote:
        'El pago lo procesa Stripe: tu tarjeta nunca pasa por mi sitio. Si te surge algo, avísame con 24 horas de anticipación y movemos tu sesión.',
      open: {
        eyebrow: 'Reserva tu lugar',
        titleText: 'Elige tu día y',
        titleAccent: 'tu hora',
        description:
          '$1,500 MXN · Pago único · Solo 8 plazas fundadoras (2 por semana, lunes y jueves).',
        loadingLabel: 'Cargando calendario de reserva',
        timeoutFallbackMessage:
          'El calendario está tardando en cargar. Puedes abrirlo directamente en una pestaña nueva para elegir tu fecha y hora.',
        timeoutFallbackCtaLabel: 'Abrir el calendario',
        timeoutFallbackAriaLabel:
          'Abrir el calendario de Diagnóstico 1:1 en una pestaña nueva',
      },
      soldOut: {
        eyebrow: 'Plazas agotadas',
        titleText: 'Se llenaron las',
        titleAccent: '8 plazas',
        alertMessage:
          'Se llenaron las 8 plazas. Gracias por la confianza. Te aviso primero cuando vuelva a abrir.',
        buttonLabel: 'Apuntarme a la lista',
        successMessage:
          '¡Listo! Ya estás en la lista. Te aviso primero cuando vuelva a abrir plazas.',
        disclaimer: '',
        formAriaLabel:
          'Formulario de lista de espera para próximas plazas de Diagnóstico 1:1',
      },
    },
    faq: {
      eyebrow: 'Dudas comunes',
      titleText: 'Preguntas',
      titleAccent: 'frecuentes',
      description:
        'Respuestas claras antes de apartar tu lugar. Sin letras chiquitas.',
      helpEyebrow: '¿Otra duda?',
      helpText:
        'Si tienes alguna pregunta sobre el Diagnóstico 1:1 o quieres saber si encaja con tu negocio, escríbeme directo y te respondo yo.',
      helpCtaLabel: 'Escríbeme por WhatsApp',
      items: [
        {
          question: '¿Cómo funciona el pago y cuánto cuesta?',
          answer:
            'El Diagnóstico 1:1 cuesta $1,500 MXN en pago único. El pago se procesa de forma segura con Stripe al reservar tu horario.',
        },
        {
          question: '¿Qué pasa si me surge algo y no puedo asistir?',
          answer:
            'Si te surge algo, avísame con 24 horas de anticipación y movemos tu sesión a otro horario disponible sin problema.',
        },
        {
          question: '¿Necesito saber de tecnología o de IA?',
          answer:
            'No. La sesión es en español sencillo, pensada justo para quienes hoy hacen casi todo a mano y quieren empezar con IA desde cero.',
        },
        {
          question: '¿Salgo de la sesión con todo ya automatizado?',
          answer:
            'No: aquí encontramos qué te quita más tiempo, qué automatizar primero y en qué orden. No automatizamos todo en la llamada; en 48 horas recibes tu plan escrito con tus 3 prioridades.',
        },
        {
          question: '¿Qué pasa después de la videollamada?',
          answer:
            'En un máximo de 48 horas te entrego tu plan escrito con tus 3 prioridades en orden, y tienes 7 días para escribirme tus dudas por correo (o por WhatsApp, si me dejas tu número).',
        },
        {
          question: '¿Puedo cambiar de día o pedir reembolso?',
          answer:
            'Puedes cambiar de día una vez, con al menos 24 horas de anticipación, desde el botón de tu correo de confirmación. Como al reservar apartas un horario que nadie más puede tomar, el diagnóstico no tiene reembolso.',
        },
      ],
    },
    closing: {
      titleTextByStatus: {
        open: '¿Listo para saber qué automatizar',
        sold_out: '¿Quieres enterarte cuando',
      },
      titleAccentByStatus: {
        open: 'primero?',
        sold_out: 'vuelva a abrir?',
      },
      descriptionByStatus: {
        open: 'Aparta tu sesión de 60 minutos por Google Meet y recibe tu plan escrito con tus 3 prioridades en 48 horas.',
        sold_out:
          'Déjame tu nombre y correo para avisarte primero en cuanto vuelvan a abrir plazas.',
      },
      termsLabel: 'Términos de compra y reembolsos',
      termsHref: '/terminos-de-compra/',
    },
  },
};

export type SiteContent = typeof siteContent;
