# Arquitectura Frontend — Banco Universitario Web

Guía técnica de referencia para el equipo de desarrollo del repositorio **`banco-universitario-web`**.

---

## 1. Stack Oficial

- **Core:** React + Vite (JavaScript) · Node.js & npm
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`, tokens `@theme` en `src/index.css`)
- **Enrutamiento:** React Router DOM
- **Estado & API *(Parcial III)*:** Context API + Axios (JWT + paginación por cabeceras HTTP) · Postman
- **Comprobantes *(Parcial III)*:** jsPDF + Web Share API
- **Contenerización:** Docker + Docker Compose
- **Despliegue:** Vercel

> **Reglas de Alcance (`RNF-06` y `RNF-07`):**
> - El **Sitio Web Institucional** (`/`, `/servicios`, `/nosotros`, `/contacto`) es **100% estático** (`RNF-06`, sin llamadas a la API) y **100% responsive** (`RF-INS-05`).
> - La **Banca en Línea** *(Parcial III)* está optimizada exclusivamente para **escritorio** (`RNF-07`, no requiere diseño responsive).

---

## 2. Estructura de Carpetas (Anti-Conflictos de Merge)

Cada módulo y vista vive en su propia carpeta para que los 5 integrantes trabajen en paralelo sin pisarse archivos:

```text
banco-universitario-web/
├── docs/                          # Documentación técnica, API Postman, BrandBoard y guías
├── public/
│   └── assets/                    # Logo oficial, favicon e imágenes optimizadas
├── src/
│   ├── main.jsx
│   ├── App.jsx                    # Configuración de React Router DOM + ScrollToTop
│   ├── index.css                  # Tailwind v4 (@import "tailwindcss" + tokens @theme)
│   ├── data/
│   │   └── institutionalData.js   # Fuente única de textos oficiales del banco
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopBar.jsx         # Barra superior institucional
│   │   │   ├── Navbar.jsx         # Navegación desktop + menú hamburguesa móvil/tablet
│   │   │   ├── Footer.jsx         # Footer responsive de 4 columnas
│   │   │   └── MainLayout.jsx     # Wrapper común (TopBar + Navbar + Outlet + Footer)
│   │   └── ui/
│   │       ├── Button.jsx         # Variantes BrandBoard: primary, secondary, inverse, onBrand
│   │       └── ServiceCard.jsx    # Tarjeta reutilizable de servicio (En línea / En sucursal)
│   └── pages/
│       ├── Home/HomePage.jsx
│       ├── Services/ServicesPage.jsx
│       ├── About/AboutPage.jsx
│       ├── Contact/ContactPage.jsx
│       └── Placeholder/ComingSoonPage.jsx  # Rutas puente (Parcial III)
├── Dockerfile
├── docker-compose.yml
├── vite.config.js                 # Plugin React + @tailwindcss/vite
└── package.json
```

*(En **Parcial III** se añadirán `src/services/` para Axios, `src/context/` para Auth JWT y `src/pages/Banking/` para las vistas privadas).*

---

## 3. Identidad Visual y Breakpoints (BrandBoard)

Referencia completa en [`docs/design/BrandBoard.md`](./design/BrandBoard.md).

### Colores Oficiales
- **Primario (Verde Oscuro):** `#085F63` *(hover: `#054447`)*
- **Secundario (Turquesa):** `#49BEB7`
- **Tipografía:** `Montserrat Alternates` (pesos `400`, `500`, `600`, `700`)

### Breakpoints Obligatorios de QA (`RF-INS-05`)
- **Móvil:** `390 × 844 px` *(cero scroll horizontal, menú hamburguesa funcional, botones `min-h-[44px]`)*
- **Tableta:** `768 × 1024 px` y `834 × 1194 px` *(grids en 2 columnas equilibradas)*
- **Escritorio:** `1280px` y `1440px` *(fidelidad visual frente al prototipo de Figma)*

---

## 4. Enlaces Oficiales de Referencia

- **Prototipo Figma (Desktop + Banca en Línea):** https://www.figma.com/proto/WyiAKBJf4UGLhLU2lV3iOh/Banco-Universitario---Prototipos-UI?page-id=72%3A2&node-id=1281-3478&starting-point-node-id=1281%3A3478&scaling=scale-down-width
- **Prototipo Figma (Móvil + Banca en Línea):** https://www.figma.com/proto/WyiAKBJf4UGLhLU2lV3iOh/Banco-Universitario---Prototipos-UI?page-id=72%3A2&node-id=1281-3831&starting-point-node-id=1281%3A3831&scaling=scale-down-width
- **Tablero Jira (Proyecto `BU`):** https://mtdavid21.atlassian.net/jira/software/projects/BU/boards/35
- **Alcance, Requisitos y Stack (Parcial I):** [`docs/PARCIAL_I_ALCANCE_Y_REQUISITOS.md`](./PARCIAL_I_ALCANCE_Y_REQUISITOS.md)
- **Colecciones Postman (API Parcial III):** [`docs/api/`](./api/)
