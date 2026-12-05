---
name: bu-ui-brandboard
description: >-
  Guía de diseño visual, tokens del BrandBoard, responsive multi-dispositivo (390px,
  768px, 1440px) y fidelidad con el prototipo de Figma del Banco Universitario.
  Activar siempre que se maqueten o revisen componentes, layouts o páginas en React
  y Tailwind CSS v4 dentro de banco-universitario-web.
---

# Estándares Visuales y Responsive — BrandBoard Banco Universitario (`bu-ui-brandboard`)

Usa este skill al construir o auditar cualquier componente o vista en **`banco-universitario-web`**.

---

## 1. Inspección Obligatoria en Figma vía MCP (Mapa Oficial de Nodos)

Antes de maquetar cualquier componente o sección en React/Tailwind, **debes consultar el diseño real en Figma usando el MCP de Figma** (`get_design_context`, `get_screenshot`, `get_metadata`, `get_figma_data` o `use_figma` estrictamente en **modo solo lectura** — nunca modifiques ni borres nodos en el archivo de Figma):

- **`fileKey`:** `WyiAKBJf4UGLhLU2lV3iOh`
- **Página principal (`pageId`):** `72:2` (*Banca en línea - Sitio Institucional - BrandBoard*)

| Ticket | Módulo / Vista | `nodeId` Desktop (`1440px`) | `nodeId` Mobile (`390px`) / Componentes |
| :--- | :--- | :--- | :--- |
| **`BU-30`** | BrandBoard, Tokens y Assets | `1315:3267` (*BrandBoard – Banco Universitario*) | Sección `1323:3159` |
| **`BU-37`** | `TopBar`, `Navbar` y Menú Hamburguesa | `1281:3741` (*Barra superior*), `1281:3829` (*Navegación desktop*), `1281:3753` (*Navegación/Menú*) | `1281:3831` (*Header Mobile y Menú Hamburguesa*), `1281:4112`, `1281:4113` |
| **`BU-38`** | `Footer` y `Button.jsx` | `1281:3830` (*Institucional/Footer desktop*), `1281:3742` (*Controles/Botón*) | `1281:4114` (*R/Footer*) y pie de `1281:3831` |
| **`BU-39`** | Vista **Inicio (`/`)** | `1281:3478` (*1_Inicio_Desktop 2* — `1440×3140`) | `1281:3831` (*sección Inicio*) |
| **`BU-40`** | Vista **Servicios (`/servicios`)** | `1281:3161` (*2_Servicios_Desktop 1* — `1440×2190`) | `1281:3831` (*sección Servicios*) |
| **`BU-41`** | Vista **Nosotros (`/nosotros`)** | `1281:3261` (*3_Nosotros_Desktop 1* — `1440×2808`) | `1281:3831` (*sección Nosotros*) |
| **`BU-42`** | Vista **Contacto (`/contacto`)** | `1281:3371` (*4_Contacto_Desktop 1* — `1440×2012`) | `1281:3831` (*sección Contacto*) |

> **Regla:** Extrae de estos nodos los textos, estructura de secciones, jerarquía tipográfica, espaciados, bordes, sombras e imágenes para que el código React/Tailwind coincida fielmente con el prototipo aprobado.

---

## 2. Identidad Visual Oficial (`RNF-02`)

Referencia oficial: [`docs/design/BrandBoard.md`](../../../docs/design/BrandBoard.md) y prototipos de Figma en [`docs/ARCHITECTURE.md`](../../../docs/ARCHITECTURE.md).

- **Tipografía:** `Montserrat Alternates` (pesos `400`, `500`, `600`, `700`).
- **Paleta institucional:**
  - **Verde Primario (Marca):** `#085F63` (`bg-brand-primary`, `text-brand-primary`)
  - **Verde Primario Hover / Oscuro:** `#054447` (`hover:bg-brand-primary-hover`)
  - **Turquesa Secundario (Acento):** `#49BEB7` (`bg-brand-secondary`, `text-brand-secondary`)
  - **Superficie Menta Suave:** `#E6F7F6` / `#F0FAF9`
  - **Texto Principal:** `#0F292A` / `#1E293B`
  - **Fondo Base:** `#FFFFFF` y `#F8FAFA`

---

## 3. Reglas de Maquetación Responsive (`RF-INS-05`)

Toda vista del Sitio Web Institucional (`/`, `/servicios`, `/nosotros`, `/contacto`) y el layout (`TopBar`, `Navbar`, `Footer`) debe probarse en los 3 breakpoints:

1. **Móvil (`390 × 844 px` — base sin prefijo en Tailwind):**
   - Cero desbordamiento horizontal (`overflow-x-hidden` en contenedores con elementos decorativos).
   - Padding lateral consistente (`px-4` o `px-5`).
   - Grids apilados en 1 sola columna (`grid-cols-1`).
   - Botones e inputs con área táctil mínima de `44px` de alto (`min-h-[44px]`).
   - Navegación mediante el **Menú Hamburguesa** (`< lg`).
2. **Tableta (`768 × 1024 px` y `834 × 1194 px` — prefijo `md:`):**
   - Padding lateral `md:px-8`.
   - Tarjetas de servicios, misión/visión y canales de contacto en 2 columnas (`md:grid-cols-2`).
   - Footer en 2 columnas (`md:grid-cols-2`).
3. **Escritorio (`1280px` y `1440px` — prefijo `lg:` / `xl:`):**
   - Contenedor centrado con ancho máximo (`max-w-7xl mx-auto px-6 lg:px-12`).
   - Navbar completo horizontal visible (`hidden lg:flex`) y botón hamburguesa oculto (`lg:hidden`).
   - Footer en 4 columnas (`lg:grid-cols-4`).

---

## 4. Reglas de Contenido, Idioma y Componentes

- **Código en inglés, UI y comentarios en español:** todos los identificadores de código (archivos, componentes React, funciones, props, hooks y tokens CSS) se escriben en **inglés**; los textos visibles de la interfaz y comentarios de código pueden ir en **español**.
- **Documentación al día (Context7 MCP):** consulta **Context7 MCP** si necesitas verificar sintaxis actual de Tailwind CSS v4 (`@theme`, utilidades) o React 19.
- **Cero textos inventados (`RF-INS-01`, `RF-INS-02`, `RF-INS-03`):**
  Importar siempre misión, visión, los 5 objetivos, los 5 servicios (2 *En línea* y 3 *En sucursal*) y los datos de contacto desde `src/data/institutionalData.js`.
- **Cero llamadas a la API en el Sitio Institucional (`RNF-06`):**
  El formulario de `/contacto` valida en cliente (React state) y muestra confirmación visual en pantalla sin hacer peticiones HTTP.
- **Navegación SPA (`RF-INS-04`):**
  Usar siempre `<Link>` o `<NavLink>` de `react-router-dom` (o el componente `Button.jsx` con prop `to="..."`) para enlaces internos (`/`, `/servicios`, `/nosotros`, `/contacto`, `/login`, `/registro`, `/recuperar-contrasena`). Nunca usar `<a href="/...">` que recargue la página.
