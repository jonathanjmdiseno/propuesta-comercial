/* ============================================================
       CONTENIDO EDITABLE — modifica textos, precios y servicios aquí.
       No necesitas tocar el HTML ni duplicar tarjetas.

       Para añadir o quitar una especialidad:
       1. Edita SERVICES.
       2. El asistente à la carte se actualiza automáticamente.
       3. Los paquetes se editan en PACKAGES.
    ============================================================ */
    const CONTENT = {
      brand: {
        name: 'Studio',
        accent: 'AV',
        tagline: 'Modernismo Editorial Cálido',
      },

      contact: {
        whatsapp: '553299092071',
        phoneDisplay: '+55 3299 092071',
        availability: 'Disponible para proyectos',
        text: 'Ya sea que necesites estructurar un curso completo, renovar tu identidad visual o dominar el formato corto, estoy a un mensaje de distancia. Sin formularios largos ni tiempos de espera.',
        cta: 'Escríbeme por WhatsApp',
        defaultMessage: 'Hola, me gustaría hablar sobre un proyecto.',
        tags: ['Diseño Gráfico', 'Audiovisual', 'IA'],
      },

      hero: {
        badge: 'Diseño Gráfico & Edición Audiovisual',
        title: ['Eleva tu marca', 'con estética editorial', 'y contenido que retiene.'],
        subtitle: 'Sistemas visuales limpios, minimalismo estratégico y edición de video dinámica impulsada por IA. Construimos una presencia de marca que no solo se ve bien, sino que <strong>conecta y convierte.</strong>',
        primaryCta: 'Ver servicios y precios',
        secondaryCta: 'Armar mi paquete →',
        stats: [
          { number: '3', label: 'Paquetes escalables' },
          { number: 'IA', label: 'Optimización de assets' },
          { number: '100%', label: 'Dark mode editorial' },
        ],
      },

      sections: {
        services: { label: '01 — Especialidades', title: ['Un sistema creativo', 'para tu presencia de marca.'] },
        packages: { label: '02 — Inversión', title: ['Elige el nivel que', 'tu marca necesita.'] },
        custom: { label: '03 — Personalizado', title: ['Arma tu paquete', 'à la carte.'], subtitle: 'Selecciona exactamente lo que necesitas. Al terminar, te conectamos directo a WhatsApp con tu pedido listo.' },
        process: { label: '04 — Proceso', title: ['Cómo trabajamos', 'juntos.'] },
        contact: { label: '05 — Contacto' },
      },

      services: [
        {
          name: 'Diseño Gráfico',
          icon: 'grid',
          description: 'Identidad visual, guías de estilo, paletas en modo oscuro y tipografía premium. “Modernismo Editorial Cálido” aplicado a cada pieza.',
          highlights: ['Identidad de marca', 'Guía de estilo completa', 'Assets con IA', 'Maquetación editorial'],
          wizardIcon: '◐',
          wizardItems: ['Identidad de marca completa', 'Guía de estilo (Brand Book)', 'Paleta de color (Dark Mode)', 'Selección tipográfica premium', 'Assets con IA generativa', 'Maquetación editorial', 'Plantillas para redes sociales'],
          catalog: {
            intro: 'Construimos una identidad visual coherente para que tu marca se reconozca y se vea profesional en cada punto de contacto.',
            items: [
              { name: 'Logotipo esencial', description: 'Concepto visual, una propuesta principal, ajustes y archivos finales para uso digital.', price: 'R$ 800–1.500', unit: 'por proyecto' },
              { name: 'Identidad visual básica', description: 'Logotipo, paleta, tipografías y aplicaciones esenciales para comenzar a comunicar.', price: 'R$ 1.500–3.500', unit: 'por proyecto' },
              { name: 'Manual de marca', description: 'Guía práctica con reglas de uso, versiones del logo, colores, tipografía y ejemplos.', price: 'R$ 2.500–5.000', unit: 'por proyecto' },
              { name: 'Pack para redes sociales', description: 'Sistema de piezas editables y publicaciones listas para mantener una presencia consistente.', price: 'R$ 600–1.500', unit: 'pack de 10 piezas' },
              { name: 'Maquetación editorial', description: 'Organización visual de presentaciones, ebooks, catálogos o materiales educativos.', price: 'R$ 400–1.200', unit: 'por proyecto' },
            ],
          },
        },
        {
          name: 'Edición Audiovisual',
          icon: 'video',
          description: 'Cortes dinámicos, diseño sonoro, color grading cinematográfico y subtítulos. De TikTok a producciones largas, con flujo IA completo.',
          highlights: ['Videos cortos (Reels / TikTok)', 'Color grading DaVinci', 'Diseño sonoro', 'Subtítulos animados'],
          wizardIcon: '▶',
          wizardItems: ['Video corto (Reels / TikTok)', 'Video largo (YouTube / Webinar)', 'Cortes y montaje dinámico', 'Color grading (DaVinci Resolve)', 'Diseño sonoro y efectos', 'Subtítulos animados', 'Intro / Outro de marca', 'Video con flujo IA completo'],
          catalog: {
            intro: 'Editamos tus grabaciones para convertirlas en piezas ágiles, claras y listas para publicar en el formato correcto.',
            items: [
              { name: 'Reel / TikTok básico', description: 'Cortes, música, subtítulos simples y exportación vertical para redes.', price: 'R$ 180–350', unit: 'por video' },
              { name: 'Reel con motion graphics', description: 'Edición dinámica con animaciones, efectos, subtítulos destacados y ritmo de marca.', price: 'R$ 350–800', unit: 'por video' },
              { name: 'Video para YouTube básico', description: 'Montaje, limpieza de silencios, música, intro/outro y ajustes de audio.', price: 'R$ 500–1.200', unit: 'por video final' },
              { name: 'Video avanzado', description: 'Narrativa, diseño sonoro, color grading, recursos visuales y animaciones.', price: 'R$ 1.200–2.500', unit: 'por video final' },
              { name: 'Pack mensual de contenido', description: 'Producción recurrente para mantener un calendario de videos cortos con identidad.', price: 'R$ 1.200–2.000', unit: 'pack de 8 videos' },
            ],
          },
        },
        {
          name: 'Inteligencia Artificial',
          icon: 'ai',
          description: 'Optimización de assets, generación de contenidos y flujos automatizados. La IA como copiloto creativo para multiplicar la producción sin perder calidad.',
          highlights: ['Generación de assets', 'Optimización de flujos', 'Contenido escalable', 'Automatización creativa'],
          wizardIcon: '◎',
          wizardItems: ['Generación de assets con IA', 'Automatización de flujo creativo', 'Optimización de copy con IA', 'Flujo IA completo para video', 'Generación de variantes de diseño', 'Consultoría de herramientas IA'],
          catalog: {
            intro: 'Integramos IA al proceso creativo para producir más variantes, ahorrar tiempo y mantener una dirección visual consistente.',
            items: [
              { name: 'Pack de assets con IA', description: 'Generación, selección y refinamiento de imágenes o recursos visuales para tu contenido.', price: 'R$ 250–700', unit: 'pack de assets' },
              { name: 'Optimización de copy', description: 'Variantes de titulares, ganchos, descripciones y llamados a la acción con revisión humana.', price: 'R$ 200–500', unit: 'pack de contenidos' },
              { name: 'Flujo creativo automatizado', description: 'Estructura de un flujo simple para acelerar tareas repetitivas de contenido y diseño.', price: 'R$ 800–2.000', unit: 'por flujo' },
              { name: 'Variantes de diseño', description: 'Adaptaciones de una pieza en diferentes formatos, estilos o públicos con apoyo de IA.', price: 'R$ 300–800', unit: 'por pack' },
              { name: 'Consultoría de herramientas IA', description: 'Sesión práctica para elegir herramientas, ordenar procesos y definir un uso responsable.', price: 'R$ 300–600', unit: 'por sesión' },
            ],
          },
        },
      ],

      packages: [
        {
          label: 'Paquete 01', name: ['Presencia', 'Esencial'], tagline: 'Da el primer paso con autoridad.', price: '150–250', featured: false,
          features: [
            { title: 'Identidad Visual', text: 'Paleta básica (modo oscuro) y selección tipográfica.' },
            { title: 'Audiovisual', text: '4 videos cortos/mes — cortes y subtítulos.' },
            { title: 'Contenido', text: 'Assets esenciales para comenzar a publicar.' },
          ],
          description: 'Establecemos las bases de tu identidad digital con diseño minimalista y contenido en video optimizado para captar la atención desde el primer segundo.',
          cta: 'Comenzar →',
        },
        {
          label: 'Paquete 02', name: ['Identidad', 'y Retención'], tagline: 'Escala con dirección de arte clara.', price: '400–600', featured: true,
          features: [
            { title: 'Identidad Visual', text: 'Guía de estilo completa y assets generados con IA.' },
            { title: 'Audiovisual', text: '8 videos cortos/mes — diseño sonoro y color grading.' },
            { title: 'Dirección de arte', text: 'Sistema visual consistente para tus contenidos.' },
          ],
          description: '“Modernismo Editorial Cálido” combinado con narrativas visuales de alto impacto y métricas reales para escalar tu contenido.',
          cta: 'Comenzar →',
        },
        {
          label: 'Paquete 03', name: ['Ecosistema', 'Integral'], tagline: 'Delegación total de tu apartado visual.', price: '900–1500+', featured: false,
          features: [
            { title: 'Identidad Visual', text: 'Dirección de arte y maquetación editorial avanzada.' },
            { title: 'Audiovisual', text: '15 videos (cortos/largos) con flujo IA completo.' },
            { title: 'Producción continua', text: 'Planificación y despliegue audiovisual de alta calidad.' },
          ],
          description: 'Diseñamos la experiencia completa, desde la interfaz de tus materiales hasta un despliegue audiovisual constante de calidad cinematográfica.',
          cta: 'Comenzar →',
        },
      ],

      process: [
        { number: '01', title: 'Auditoría y Estilo', text: 'Analizamos a fondo tu marca actual, definimos paletas de color en modo oscuro, sistemas tipográficos y el tono visual que diferenciará tu contenido.', tags: ['Brief', 'Paleta', 'Tipografía', 'Mood Board'] },
        { number: '02', title: 'Producción', text: 'Edición en Adobe Premiere & After Effects, post-producción en DaVinci Resolve y generación de contenidos asistida por IA.', tags: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'IA Creativa'] },
        { number: '03', title: 'Revisión y Entrega', text: 'Rondas de ajuste hasta que el resultado sea perfecto. Entregamos cada pieza en formatos optimizados para publicación y distribución.', tags: ['Revisión', 'Exportación', 'Formatos', 'Entrega'] },
      ],

      tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Illustrator', 'Photoshop', 'Figma', 'IA Generativa', 'Space Grotesk', 'Outfit Font'],

      /* Catálogo: valores de referencia en reales brasileños (BRL). */
      catalog: {
        title: ['Servicios con alcance claro', 'y precios de referencia.'],
        subtitle: 'Explora cada categoría, entiende qué incluye cada entrega y encuentra las condiciones de trabajo antes de solicitar tu presupuesto.',
        priceNote: 'Valores orientativos para proyectos con alcance definido. El precio final puede variar según complejidad, volumen, urgencia, número de revisiones, licencias y materiales entregados por el cliente.',
        delivery: [
          'El proyecto comienza después de aprobar el alcance, enviar los materiales y confirmar el primer pago.',
          'La primera propuesta o previsualización se entrega normalmente en 3–5 días hábiles para piezas simples.',
          'Los archivos finales se envían por enlace privado, organizados y en los formatos acordados: PNG, JPG, PDF, SVG o MP4.',
        ],
        payment: [
          'Proyectos puntuales: 50% para reservar la agenda y 50% antes de liberar los archivos finales y editables.',
          'Paquetes mensuales: pago al inicio de cada ciclo antes de comenzar la producción.',
          'Se aceptan Pix, transferencia u otro medio acordado. Licencias o recursos de terceros se cotizan aparte cuando corresponda.',
        ],
        timeline: [
          'Cada servicio incluye hasta 2 rondas de ajustes. El feedback debe enviarse de forma consolidada para mantener el plazo.',
          'Los cambios fuera del alcance aprobado, nuevas piezas o entregas urgentes se presupuestan por separado.',
          'El plazo puede cambiar si los materiales o aprobaciones del cliente llegan después de la fecha acordada.',
        ],
        sources: [
          { label: 'Freelans — precios de diseño gráfico freelance en Brasil, 2026', url: 'https://freelans.com.br/blog/quanto-custa-designer-grafico-freelancer' },
          { label: 'FreelaSemCrise — referencias de logo e identidad visual, 2026', url: 'https://www.freelasemcrise.com.br/quanto-cobrar/criar-identidade-visual' },
          { label: 'CrazyStack — referencias de edición de video en Brasil, 2026', url: 'https://www.crazystack.com.br/quanto-cobrar-edicao-video-freelancer' },
        ],
      },
    };

    /* ============================================================
       UTILIDADES DE RENDERIZADO
    ============================================================ */
    const $ = (selector, parent = document) => parent.querySelector(selector);
    const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

    function escapeHTML(value = '') {
      return String(value).replace(/[&<>'"]/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
      }[character]));
    }

    function setText(path, value) {
      const element = document.querySelector(`[data-content="${path}"]`);
      if (element) element.innerHTML = escapeHTML(value).replace(/&lt;strong&gt;/g, '<strong>').replace(/&lt;\/strong&gt;/g, '</strong>');
    }

    function whatsappLink(message) {
      return `https://wa.me/${CONTENT.contact.whatsapp}?text=${encodeURIComponent(message)}`;
    }

    function packageMessage(packageName) {
      return `Hola, me interesa el ${packageName}.`;
    }

    const ICONS = {
      grid: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="4" y="4" width="14" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><rect x="22" y="4" width="14" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><rect x="4" y="22" width="14" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><circle cx="29" cy="29" r="7" stroke="currentColor" stroke-width="1.5"/></svg>`,
      video: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="4" y="8" width="32" height="22" rx="3" stroke="currentColor" stroke-width="1.5"/><path d="M16 30l-2 6h12l-2-6" stroke="currentColor" stroke-width="1.5"/><path d="M17 19l7-4-7-4v8z" fill="currentColor"/></svg>`,
      ai: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="14" stroke="currentColor" stroke-width="1.5"/><path d="M14 20c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="20" cy="20" r="2" fill="currentColor"/><path d="M20 8v4M20 28v4M8 20h4M28 20h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    };

    /* ============================================================
       RENDERIZADO — las tarjetas se generan desde CONTENT
    ============================================================ */
    function renderBrand() {
      const brandHTML = `<span class="nav__logo-dot" aria-hidden="true"></span>${escapeHTML(CONTENT.brand.name)}<span class="nav__logo-accent">${escapeHTML(CONTENT.brand.accent)}</span>`;
      $('[data-brand]').innerHTML = brandHTML;
      $('[data-footer-brand]').innerHTML = `${escapeHTML(CONTENT.brand.name)}<span class="nav__logo-accent">${escapeHTML(CONTENT.brand.accent)}</span> <span class="footer__tagline">— ${escapeHTML(CONTENT.brand.tagline)}</span>`;
      $('[data-footer-copy]').textContent = `© ${new Date().getFullYear()} · Diseño Gráfico & Producción Audiovisual`;
    }

    function renderNavigation() {
      const links = [
        { href: '#servicios', label: 'Servicios' },
        { href: '#paquetes', label: 'Paquetes' },
        { href: '#ala-carta', label: 'À la Carte' },
        { href: '#metodologia', label: 'Proceso' },
      ];
      const desktop = $('#desktopNav');
      const mobile = $('#mobileNav');
      const catalogLink = '<li><a href="#catalogOverlay" data-catalog-open class="nav__link">Catálogo</a></li>';
      const mobileCatalogLink = '<li><a href="#catalogOverlay" data-catalog-open class="mobile-menu__link">Catálogo</a></li>';
      desktop.innerHTML = links.map(link => `<li><a href="${link.href}" class="nav__link">${escapeHTML(link.label)}</a></li>`).join('') + catalogLink + `<li><a href="${whatsappLink(CONTENT.contact.defaultMessage)}" target="_blank" rel="noopener" class="nav__cta">Hablemos</a></li>`;
      mobile.innerHTML = links.map(link => `<li><a href="${link.href}" class="mobile-menu__link">${escapeHTML(link.label)}</a></li>`).join('') + mobileCatalogLink + `<li><a href="${whatsappLink(CONTENT.contact.defaultMessage)}" target="_blank" rel="noopener" class="mobile-menu__cta">Hablemos →</a></li>`;
    }

    function renderHero() {
      $('[data-hero-title]').innerHTML = CONTENT.hero.title.map((line, index) => `${index === CONTENT.hero.title.length - 1 ? `<span class="hero__title-accent">${escapeHTML(line)}</span>` : escapeHTML(line)}${index < CONTENT.hero.title.length - 1 ? '<br>' : ''}`).join('');
      CONTENT.hero.stats.forEach(stat => {
        $('#heroStats').insertAdjacentHTML('beforeend', `<div class="hero__stat"><span class="hero__stat-number">${escapeHTML(stat.number)}</span><span class="hero__stat-label">${escapeHTML(stat.label)}</span></div>${stat !== CONTENT.hero.stats.at(-1) ? '<div class="hero__stat-divider" aria-hidden="true"></div>' : ''}`);
      });
    }

    function renderServices() {
      $('#servicesGrid').innerHTML = CONTENT.services.map((service, index) => `
        <article class="servicio-card animate-on-scroll" data-index="${String(index + 1).padStart(2, '0')}">
          <div class="servicio-card__icon">${ICONS[service.icon] || ''}</div>
          <h3 class="servicio-card__title">${escapeHTML(service.name)}</h3>
          <p class="servicio-card__text">${escapeHTML(service.description)}</p>
          <ul class="servicio-card__list">${service.highlights.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>
        </article>
      `).join('');
    }

    function renderPackages() {
      $('#packagesGrid').innerHTML = CONTENT.packages.map((pack, index) => {
        const packageName = pack.name.join(' ');
        return `
          <article class="paquete-card ${pack.featured ? 'paquete-card--featured' : ''} animate-on-scroll">
            ${pack.featured ? '<div class="paquete-card__badge">Más popular</div>' : ''}
            <div class="paquete-card__header">
              <p class="paquete-card__label">${escapeHTML(pack.label)}</p>
              <h3 class="paquete-card__name">${pack.name.map(escapeHTML).join('<br>')}</h3>
              <p class="paquete-card__tagline">${escapeHTML(pack.tagline)}</p>
            </div>
            <div class="paquete-card__price"><span class="paquete-card__currency">USD</span><span class="paquete-card__amount">${escapeHTML(pack.price)}</span><span class="paquete-card__period">/ mes</span></div>
            <ul class="paquete-card__features">${pack.features.map(feature => `<li><span class="feat-icon" aria-hidden="true">◈</span><div><strong>${escapeHTML(feature.title)}</strong><p>${escapeHTML(feature.text)}</p></div></li>`).join('')}</ul>
            <p class="paquete-card__description">${escapeHTML(pack.description)}</p>
            <a href="${whatsappLink(packageMessage(packageName))}" target="_blank" rel="noopener" class="btn ${pack.featured ? 'btn--primary' : 'btn--outline'} paquete-card__cta">${escapeHTML(pack.cta)}</a>
          </article>
        `;
      }).join('');
    }

    function renderAreas() {
      $('#areasContainer').innerHTML = CONTENT.services.map(service => `
        <label class="area-chip">
          <input type="checkbox" value="${escapeHTML(service.name)}" aria-label="${escapeHTML(service.name)}">
          <span class="area-chip__icon" aria-hidden="true">${escapeHTML(service.wizardIcon)}</span>
          <span>${escapeHTML(service.name)}</span>
        </label>
      `).join('');
    }

    function renderProcess() {
      $('#processTimeline').innerHTML = CONTENT.process.map(step => `
        <article class="fase-card animate-on-scroll">
          <div class="fase-card__number">${escapeHTML(step.number)}</div>
          <div class="fase-card__content">
            <h3 class="fase-card__title">${escapeHTML(step.title)}</h3>
            <p class="fase-card__text">${escapeHTML(step.text)}</p>
            <div class="fase-card__tags">${step.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join('')}</div>
          </div>
        </article>
      `).join('');
    }

    function renderTools() {
      const loop = [...CONTENT.tools, ...CONTENT.tools];
      $('#toolsList').innerHTML = loop.map((tool, index) => `${index ? '<span class="sep" aria-hidden="true">·</span>' : ''}<span>${escapeHTML(tool)}</span>`).join('');
    }

    function renderCatalog() {
      $('#catalogCategories').innerHTML = CONTENT.services.map((service, index) => `
        <button class="catalog__category" type="button" role="tab" aria-selected="${index === 0}" aria-controls="catalog-panel-${index}" data-catalog-category="${index}">
          <span class="catalog__category-index">0${index + 1} — Categoría</span>
          <span class="catalog__category-name">${escapeHTML(service.name)}</span>
        </button>
      `).join('');

      $('#catalogContent').innerHTML = CONTENT.services.map((service, index) => `
        <section class="catalog-panel ${index === 0 ? 'is-active' : ''}" id="catalog-panel-${index}" role="tabpanel" aria-labelledby="catalog-category-${index}" ${index === 0 ? '' : 'hidden'}>
          <div class="catalog-panel__header">
            <h3 class="catalog-panel__title">${escapeHTML(service.name)}</h3>
            <p class="catalog-panel__description">${escapeHTML(service.catalog.intro)}</p>
          </div>
          ${service.catalog.items.map(item => `
            <article class="catalog-service">
              <div><h4 class="catalog-service__name">${escapeHTML(item.name)}</h4><p class="catalog-service__description">${escapeHTML(item.description)}</p></div>
              <p class="catalog-service__price">${escapeHTML(item.price)}<span class="catalog-service__unit">${escapeHTML(item.unit)}</span></p>
            </article>
          `).join('')}
        </section>
      `).join('');

      // Asocia cada pestaña con su panel después de renderizar ambos bloques.
      $$('.catalog__category').forEach(button => {
        button.id = `catalog-category-${button.dataset.catalogCategory}`;
        button.addEventListener('click', () => showCatalogCategory(Number(button.dataset.catalogCategory)));
      });

      $('#deliveryList').innerHTML = CONTENT.catalog.delivery.map(item => `<li>${escapeHTML(item)}</li>`).join('');
      $('#paymentList').innerHTML = CONTENT.catalog.payment.map(item => `<li>${escapeHTML(item)}</li>`).join('');
      $('#timelineList').innerHTML = CONTENT.catalog.timeline.map(item => `<li>${escapeHTML(item)}</li>`).join('');
      $('#catalogNote').textContent = CONTENT.catalog.priceNote;
      $('#catalogSources').innerHTML = `Referencias de mercado 2026: ${CONTENT.catalog.sources.map(source => `<a href="${escapeHTML(source.url)}" target="_blank" rel="noopener">${escapeHTML(source.label)}</a>`).join(' · ')}`;
    }

    function showCatalogCategory(index) {
      $$('.catalog__category').forEach(button => button.setAttribute('aria-selected', String(Number(button.dataset.catalogCategory) === index)));
      $$('.catalog-panel').forEach(panel => {
        const active = panel.id === `catalog-panel-${index}`;
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      });
    }

    function renderContact() {
      $('[data-contact-title]').innerHTML = '¿Tienes un proyecto<br>en mente?<br><span class="contacto__title-accent">Hablemos.</span>';
      $('[data-contact-link]').href = whatsappLink(CONTENT.contact.defaultMessage);
      $('#contactTags').innerHTML = CONTENT.contact.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join('');
    }

    function renderContent() {
      renderBrand();
      renderNavigation();
      renderHero();
      renderServices();
      renderPackages();
      renderAreas();
      renderProcess();
      renderTools();
      renderCatalog();
      renderContact();

      document.querySelectorAll('[data-content]').forEach(element => {
        const path = element.dataset.content.split('.');
        let value = CONTENT;
        path.forEach(key => { value = value?.[key]; });
        if (typeof value === 'string') element.innerHTML = escapeHTML(value).replace(/&lt;strong&gt;/g, '<strong>').replace(/&lt;\/strong&gt;/g, '</strong>');
        else if (Array.isArray(value)) element.innerHTML = value.map(escapeHTML).join('<br>');
      });
    }

    /* ============================================================
       NAVEGACIÓN Y MENÚ MÓVIL
    ============================================================ */
    const navbar = $('#navbar');
    const burger = $('#burger');
    const mobileMenu = $('#mobileMenu');

    window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 40), { passive: true });

    function closeMobileMenu() {
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Abrir menú');
      document.body.style.overflow = '';
    }

    burger.addEventListener('click', () => {
      const open = !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileMenu.addEventListener('click', event => {
      if (event.target.closest('a')) closeMobileMenu();
    });

    /* ============================================================
       CATÁLOGO A PANTALLA COMPLETA
    ============================================================ */
    const catalogOverlay = $('#catalogOverlay');
    const catalogClose = $('#catalogClose');
    let lastFocusedElement = null;

    function openCatalog() {
      lastFocusedElement = document.activeElement;
      catalogOverlay.classList.add('is-open');
      catalogOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      catalogClose.focus();
    }

    function closeCatalog() {
      catalogOverlay.classList.remove('is-open');
      catalogOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
    }

    document.addEventListener('click', event => {
      if (event.target.closest('[data-catalog-open]')) {
        event.preventDefault();
        closeMobileMenu();
        openCatalog();
      }
    });
    catalogClose.addEventListener('click', closeCatalog);
    catalogOverlay.addEventListener('click', event => {
      if (event.target === catalogOverlay) closeCatalog();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && catalogOverlay.classList.contains('is-open')) closeCatalog();
    });

    /* ============================================================
       WIZARD À LA CARTE
    ============================================================ */
    let selectedAreas = [];
    let selectedServices = {};

    const stepPanels = { 1: $('#step1'), 2: $('#step2'), 3: $('#step3') };
    const progressBar = $('#progressBar');
    const stepDots = $$('.wizard__step-dot');

    function showPanel(step) {
      Object.entries(stepPanels).forEach(([number, panel]) => panel.classList.toggle('active', Number(number) === step));
      stepDots.forEach(dot => {
        const number = Number(dot.dataset.step);
        dot.classList.toggle('active', number === step);
        dot.classList.toggle('done', number < step);
      });
      progressBar.style.width = `${step * 33.33}%`;
    }

    function buildServicesPanel() {
      const container = $('#servicesContainer');
      container.innerHTML = '';
      selectedServices = Object.fromEntries(selectedAreas.map(area => [area, []]));

      selectedAreas.forEach(area => {
        const service = CONTENT.services.find(item => item.name === area);
        if (!service) return;
        container.insertAdjacentHTML('beforeend', `<p class="service-group-label">${escapeHTML(area)}</p>`);
        service.wizardItems.forEach(item => {
          container.insertAdjacentHTML('beforeend', `
            <label class="service-item">
              <input type="checkbox" value="${escapeHTML(item)}" data-area="${escapeHTML(area)}">
              <span class="service-item__check" aria-hidden="true">✓</span>
              <span class="service-item__name">${escapeHTML(item)}</span>
              <span class="service-item__area">${escapeHTML(area)}</span>
            </label>
          `);
        });
      });
    }

    function buildSummary() {
      const box = $('#summaryBox');
      const selectedGroups = Object.entries(selectedServices).filter(([, items]) => items.length);
      let message = 'Hola, quisiera cotizar los siguientes servicios:\n\n';

      if (!selectedGroups.length) {
        box.innerHTML = '<p class="summary__empty">No seleccionaste servicios específicos. Te conectamos de todas formas para conversar sobre tu proyecto.</p>';
        message += '(Sin servicios específicos — me gustaría conversar sobre mi proyecto)';
      } else {
        box.innerHTML = selectedGroups.map(([area, items]) => {
          message += `*${area}*\n${items.map(item => `  • ${item}`).join('\n')}\n\n`;
          return `<div class="summary__area"><p class="summary__area-title">${escapeHTML(area)}</p><div class="summary__items">${items.map(item => `<span class="summary__tag">${escapeHTML(item)}</span>`).join('')}</div></div>`;
        }).join('');
      }

      message += '\n¿Podríamos agendar una llamada?';
      $('#whatsappCTA').href = whatsappLink(message);
    }

    $('#areasContainer').addEventListener('change', event => {
      const input = event.target.closest('input');
      if (!input) return;
      input.closest('.area-chip').classList.toggle('selected', input.checked);
    });

    $('#servicesContainer').addEventListener('change', event => {
      const input = event.target.closest('input');
      if (!input) return;
      const item = input.closest('.service-item');
      const area = input.dataset.area;
      item.classList.toggle('selected', input.checked);
      selectedServices[area] ??= [];
      selectedServices[area] = input.checked
        ? [...selectedServices[area], input.value]
        : selectedServices[area].filter(service => service !== input.value);
    });

    $('#step1Next').addEventListener('click', () => {
      selectedAreas = $$('.area-chip input:checked').map(input => input.value);
      if (!selectedAreas.length) {
        alert('Por favor, selecciona al menos un área.');
        return;
      }
      buildServicesPanel();
      showPanel(2);
    });
    $('#step2Back').addEventListener('click', () => showPanel(1));
    $('#step2Next').addEventListener('click', () => { buildSummary(); showPanel(3); });
    $('#step3Back').addEventListener('click', () => showPanel(2));

    /* ============================================================
       ANIMACIONES DE ENTRADA
    ============================================================ */
    function initScrollAnimations() {
      const elements = $$('.animate-on-scroll');
      if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        elements.forEach(element => element.classList.add('visible'));
        return;
      }
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
      elements.forEach(element => observer.observe(element));
    }

    renderContent();
    initScrollAnimations();
