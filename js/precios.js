/* ============================================================
       CONTENIDO EDITABLE — cambia nombres, descripciones y precios aquí.
       La página genera automáticamente todas las listas y el selector del formulario.
    ============================================================ */
    const PRICE_LIST = {
      categories: [
        {
          id: 'diseno',
          number: '01 — Identidad',
          name: 'Diseño Gráfico',
          description: 'Construye una identidad visual coherente para que tu marca se reconozca y se vea profesional en cada pieza.',
          services: [
            { name: 'Identidad de marca completa', description: 'Logotipo, paleta, tipografías y aplicaciones esenciales para comenzar a comunicar.', price: 'R$ 1.500–3.500', unit: 'por proyecto' },
            { name: 'Guía de estilo · Brand Book', description: 'Manual práctico con reglas de uso, versiones del logo, colores, tipografía y ejemplos.', price: 'R$ 2.500–5.000', unit: 'por proyecto' },
            { name: 'Paleta de color · Dark Mode', description: 'Selección y organización de colores funcionales para una presencia visual oscura y consistente.', price: 'R$ 300–700', unit: 'por proyecto' },
            { name: 'Selección tipográfica premium', description: 'Combinación de fuentes y jerarquías tipográficas para títulos, textos y piezas de comunicación.', price: 'R$ 200–500', unit: 'por proyecto' },
            { name: 'Assets con IA generativa', description: 'Creación, selección y refinamiento de recursos visuales para campañas, redes o presentaciones.', price: 'R$ 250–700', unit: 'por pack' },
            { name: 'Maquetación editorial', description: 'Organización visual de ebooks, catálogos, presentaciones o materiales educativos.', price: 'R$ 400–1.200', unit: 'por proyecto' },
            { name: 'Plantillas para redes sociales', description: 'Sistema de piezas editables para mantener una comunicación ágil y visualmente consistente.', price: 'R$ 600–1.500', unit: 'pack de 10 piezas' },
          ],
        },
        {
          id: 'audiovisual',
          number: '02 — Movimiento',
          name: 'Edición Audiovisual',
          description: 'Convierte tus grabaciones en piezas ágiles, claras y listas para publicar en el formato correcto.',
          services: [
            { name: 'Video corto · Reels / TikTok', description: 'Cortes, música, subtítulos simples y exportación vertical para redes sociales.', price: 'R$ 180–350', unit: 'por video' },
            { name: 'Video largo · YouTube / Webinar', description: 'Montaje, limpieza de silencios, música, intro/outro y ajustes de audio.', price: 'R$ 500–1.200', unit: 'por video final' },
            { name: 'Cortes y montaje dinámico', description: 'Selección de momentos clave, ritmo narrativo y estructura para aumentar la retención.', price: 'R$ 250–600', unit: 'por video' },
            { name: 'Color grading · DaVinci Resolve', description: 'Corrección y tratamiento de color para dar coherencia y una apariencia más cinematográfica.', price: 'R$ 300–800', unit: 'por video' },
            { name: 'Diseño sonoro y efectos', description: 'Limpieza de audio, música, efectos y mezcla para que el contenido se sienta completo.', price: 'R$ 250–700', unit: 'por video' },
            { name: 'Subtítulos animados', description: 'Subtítulos sincronizados y destacados visualmente para mejorar comprensión y retención.', price: 'R$ 150–400', unit: 'por video' },
            { name: 'Intro / Outro de marca', description: 'Apertura y cierre audiovisual con identidad, ritmo y formatos listos para reutilizar.', price: 'R$ 350–900', unit: 'por pieza' },
            { name: 'Video con flujo IA completo', description: 'Guion visual, generación de recursos, edición y finalización con apoyo de herramientas IA.', price: 'R$ 700–1.500', unit: 'por video' },
          ],
        },
        {
          id: 'ia',
          number: '03 — Escala',
          name: 'Inteligencia Artificial',
          description: 'Integra IA al proceso creativo para producir más variantes, ahorrar tiempo y mantener una dirección visual consistente.',
          services: [
            { name: 'Generación de assets con IA', description: 'Creación y refinamiento de imágenes o recursos visuales para tu contenido.', price: 'R$ 250–700', unit: 'por pack' },
            { name: 'Automatización de flujo creativo', description: 'Estructura de un flujo simple para acelerar tareas repetitivas de contenido y diseño.', price: 'R$ 800–2.000', unit: 'por flujo' },
            { name: 'Optimización de copy con IA', description: 'Variantes de titulares, ganchos, descripciones y llamados a la acción con revisión humana.', price: 'R$ 200–500', unit: 'por pack de contenidos' },
            { name: 'Flujo IA completo para video', description: 'Apoyo de IA en ideación, recursos, edición y variantes de una pieza audiovisual.', price: 'R$ 700–1.500', unit: 'por video' },
            { name: 'Generación de variantes de diseño', description: 'Adaptaciones de una pieza en diferentes formatos, estilos o públicos con apoyo de IA.', price: 'R$ 300–800', unit: 'por pack' },
            { name: 'Consultoría de herramientas IA', description: 'Sesión práctica para elegir herramientas, ordenar procesos y definir un uso responsable.', price: 'R$ 300–600', unit: 'por sesión' },
          ],
        },
      ],
      packages: [
        { name: 'Presencia Esencial', description: 'Identidad visual básica, 4 videos cortos al mes y assets esenciales.', price: 'USD 150–250', unit: 'por mes' },
        { name: 'Identidad y Retención', description: 'Guía de estilo, 8 videos cortos al mes y dirección de arte consistente.', price: 'USD 400–600', unit: 'por mes' },
        { name: 'Ecosistema Integral', description: 'Dirección de arte, 15 videos cortos/largos y producción audiovisual continua.', price: 'USD 900–1.500+', unit: 'por mes' },
      ],
    };

    const phone = '553299092071';
    const whatsapp = message => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    function renderPriceSections() {
      const container = document.querySelector('#priceSections');
      const serviceOptions = [];

      container.innerHTML = PRICE_LIST.categories.map(category => {
        category.services.forEach(service => serviceOptions.push(service.name));
        return `
          <section class="price-section" id="${category.id}">
            <div class="container">
              <div class="price-section__header">
                <div><span class="section-number">${category.number}</span><h2>${category.name}</h2></div>
                <p class="price-section__description">${category.description}</p>
              </div>
              <ul class="price-list">
                ${category.services.map(service => `
                  <li class="price-item">
                    <div><h3 class="price-item__name">${service.name}</h3><p class="price-item__description">${service.description}</p></div>
                    <p class="price-item__price">${service.price}<span class="price-item__unit">${service.unit}</span></p>
                    <a class="price-item__cta" href="${whatsapp(`Hola, me interesa el servicio: ${service.name}.`)}" target="_blank" rel="noopener">Consultar</a>
                  </li>
                `).join('')}
              </ul>
            </div>
          </section>
        `;
      }).join('');

      const select = document.querySelector('#service');
      select.insertAdjacentHTML('beforeend', serviceOptions.map(service => `<option value="${service}">${service}</option>`).join(''));
    }

    function renderPackages() {
      document.querySelector('#packageList').innerHTML = PRICE_LIST.packages.map(packageItem => `
        <div class="package-row">
          <div><h3 class="package-row__name">${packageItem.name}</h3><p class="package-row__description">${packageItem.description}</p></div>
          <p class="package-row__price">${packageItem.price}<small>${packageItem.unit}</small></p>
        </div>
      `).join('');
    }

    renderPriceSections();
    renderPackages();
