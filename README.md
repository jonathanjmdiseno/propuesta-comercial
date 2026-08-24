# StudioAV

Proyecto web estático separado por responsabilidades.

## Estructura

```text
/
├── index.html          # Página principal y catálogo a pantalla completa
├── precios.html        # Página independiente con lista de servicios y precios
├── css/
│   ├── styles.css      # Estilos de la página principal
│   └── precios.css     # Estilos de la página de precios
└── js/
    ├── main.js         # Contenido y comportamiento de index.html
    └── precios.js       # Contenido y renderizado de precios.html
```

## Dónde editar

- **Página principal:** edita el objeto `CONTENT` en `js/main.js`.
- **Precios y descripciones:** edita el objeto `PRICE_LIST` en `js/precios.js`.
- **Colores y tipografías:** edita las variables al inicio de cada archivo CSS.
- **Formulario:** reemplaza `REEMPLAZA_CON_TU_ID` en `precios.html` por el endpoint de Formspree.

Ambas páginas son estáticas y se pueden publicar directamente en GitHub Pages, Netlify, Vercel o cualquier hosting convencional.
