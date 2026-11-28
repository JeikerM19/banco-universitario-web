# Sprint 2 — Backlog Maestro
## Parcial II · Sitio Web Institucional Responsive · Banco Universitario · Laboratorio II

> **Entregable Oficial:** Parcial II — `15%` Proyecto (Entrega presencial en el decanato, fecha por definir)  
> **Requisitos del Profesor:** Sitio web institucional programado con su responsive (*teléfonos, tabletas y escritorio*) + Repositorio con el código (`git` / GitHub)  
> **Equipo:** 5 integrantes — Jeiker *(Líder de Sprint / QA)*, Fernando, Edward, Gustavo, Nickoll  
> **Stack Oficial (Parcial I):** `React` + `Vite (JS)` · `Tailwind CSS` · `React Router DOM` · `Docker` · `Git / GitHub` · `Vercel`

---

## 1. Contexto y Alcance Estricto del Sprint 2

### ¿Qué SÍ construimos en este Sprint?
1. **Arquitectura base del proyecto frontend** (`React + Vite + Tailwind CSS + React Router DOM + Docker`) configurada con los tokens exactos del BrandBoard (`#085F63`, `#49BEB7`, `Montserrat Alternates`).
2. **Sitio Web Institucional completo, estático y 100% responsive** (móvil `390px`, tablet `768px–1024px`, escritorio `1440px`), fiel al prototipo aprobado en Figma:
   * **Inicio (`/`)**
   * **Servicios (`/servicios`)**
   * **Nosotros (`/nosotros`)**
   * **Contacto (`/contacto`)**
   * **Componentes compartidos:** Barra superior, Navegación Desktop + Menú Hamburguesa Móvil/Tablet, Footer y Botones.
3. **Rutas puente a la Banca en Línea (`/login`, `/registro`, `/recuperar-contrasena`):** Vistas mínimas *"Próximamente / Parcial III"* para que ningún botón del sitio institucional arroje un error `404` durante la defensa presencial.
4. **Trazabilidad limpia en GitHub:** Historial de ramas (`main`, `develop`, `feature/S2-XX-...`), Pull Requests revisados y commits reales de los **5 integrantes**.

### ¿Qué NO entra en el Sprint 2? (Queda para Sprint 3 / Parcial III)
* ❌ **Consumo de la API REST / Axios / JWT:** El sitio institucional es **100% estático** (`RNF-06`).
* ❌ **Pantallas de la Banca en Línea:** Login funcional, Registro, Dashboard, Movimientos, Transferencias, Contactos y Perfil se programan en el Sprint 3 (Parcial III).
* ❌ **Backend o envío real de correos en Contacto:** El formulario de `/contacto` solo realiza validación en frontend y muestra un estado visual de confirmación (no existe endpoint en la API para formularios de contacto).

---

## 2. Arquitectura de Carpetas (Anti-Conflictos de Merge en Git)

Para que los 5 integrantes trabajen en paralelo sin pisarse el mismo archivo, cada ticket vive en su propio módulo:

```text
banco-universitario-web/
├── Dockerfile
├── docker-compose.yml
├── index.html                   # Carga Google Fonts (Montserrat Alternates) + Favicon
├── package.json
├── vite.config.js               # Plugin React + @tailwindcss/vite (Tailwind v4)
├── public/
│   └── assets/                  # Logo oficial, favicon y fotos optimizadas
└── src/
    ├── main.jsx
    ├── App.jsx                  # Configuración de React Router DOM
    ├── index.css                # Tailwind v4 (@import "tailwindcss" + tokens @theme del BrandBoard)
    ├── data/
    │   └── institutionalData.js # Textos oficiales del banco (misión, visión, 5 servicios, contacto)
    ├── components/
    │   ├── layout/
    │   │   ├── TopBar.jsx       # Barra superior (dirección, teléfono, correo)
    │   │   ├── Navbar.jsx       # Navegación desktop + Menú hamburguesa móvil/tablet
    │   │   ├── Footer.jsx       # Footer responsive de 4 columnas
    │   │   └── MainLayout.jsx   # Wrapper común (TopBar + Navbar + Outlet + Footer)
    │   └── ui/
    │       ├── Button.jsx       # Variantes: primary, secondary, inverse, onBrand
    │       └── ServiceCard.jsx  # Tarjeta reutilizable de servicio (En línea / En sucursal)
    └── pages/
        ├── Home/
        │   └── HomePage.jsx
        ├── Services/
        │   └── ServicesPage.jsx
        ├── About/
        │   └── AboutPage.jsx
        ├── Contact/
        │   └── ContactPage.jsx
        └── Placeholder/
            └── ComingSoonPage.jsx  # Ruta puente para /login, /registro y /recuperar-contrasena
```

---

## 3. Épica del Sprint 2

### ÉPICA S2: Desarrollo del Sitio Web Institucional Responsive y Base Frontend (Parcial II)
Agrupa la inicialización técnica del repositorio (`React + Vite + Tailwind + Docker`), la librería de componentes institucionales compartidos, la maquetación responsive de las 4 vistas del portal corporativo y el aseguramiento de calidad multi-dispositivo exigido para la entrega presencial del Parcial II.

---

## 4. Backlog Detallado de Tickets (Listo para cargar en Jira)

> **Convención de Ramas Git:** `feature/S2-XX-descripcion-corta` saliendo siempre desde `develop`.  
> **Regla de Pull Request:** Nadie hace push directo a `main` ni a `develop`. Todo ticket pasa por PR revisado por el Líder antes de pasar a **Finalizado**.

---

### FASE 0: Infraestructura y Cimientos (Bloqueantes — Días 1 y 2)

#### `[DEV-01]` Inicializar repositorio GitHub, proyecto React + Vite + Tailwind CSS y flujo de ramas
* **Tipo:** Tarea Técnica (`Task`)
* **Prioridad:** 🔴 Highest *(Bloqueante para todo el equipo)*
* **Asignado a:** **Jeiker** *(Líder de Sprint)*
* **Dependencias:** Ninguna
* **Rama:** `chore/BU-29-init-repo-estructura`

**Descripción:**  
Crear el repositorio oficial en GitHub, inicializar el proyecto con `Vite (React + JavaScript)`, instalar `Tailwind CSS` y `React Router DOM`, crear las ramas protegidas `main` y `develop`, y estructurar las carpetas base acordadas en la sección 2.

**Criterios de Aceptación / DoD:**
* [ ] Repositorio público/compartido creado en GitHub con los 5 integrantes como colaboradores.
* [ ] Proyecto arranca limpio con `npm install && npm run dev` sin errores en consola.
* [ ] Ramas `main` y `develop` configuradas; `.gitignore` excluye `node_modules/` y `dist/`.
* [ ] Archivo `src/data/institutionalData.js` creado con los textos oficiales literales de `Información de Banco Universitario.md` (para evitar typos entre compañeros).

---

#### `[DEV-02]` Configurar tokens del BrandBoard en Tailwind CSS y exportar assets oficiales
* **Tipo:** Tarea Técnica (`Task`)
* **Prioridad:** 🔴 Highest *(Bloqueante para componentes y páginas)*
* **Asignado a:** **Fernando**
* **Dependencias:** `[DEV-01]`
* **Rama:** `feature/BU-30-brandboard-tokens-assets`

**Descripción:**  
Trasladar fielmente la paleta de colores, tipografía (`Montserrat Alternates`) y escalas de espaciado/radios de [`docs/design/BrandBoard.md`](./design/BrandBoard.md) y Figma al bloque `@theme` de Tailwind v4 en `src/index.css` e `index.html`. Optimizar y organizar el logo oficial, favicon y fotografías de estudiantes en `public/assets/`.

**Criterios de Aceptación / DoD:**
* [ ] `Montserrat Alternates` cargada correctamente (pesos 400, 500, 600, 700) y configurada como fuente por defecto en `@theme` (`src/index.css`).
* [ ] Colores oficiales definidos como tokens semánticos en `@theme` (`--color-brand-primary: #085F63`, `--color-brand-primary-hover: #054447`, `--color-brand-secondary: #49BEB7`, etc.).
* [ ] Favicon oficial visible en la pestaña del navegador (`<title>Banco Universitario</title>`).
* [ ] Imágenes del sitio institucional exportadas desde Figma en formato ligero (`.webp` / `.png` / `.svg`) dentro de `public/assets/`.

---

#### `[DEV-03]` Configurar enrutamiento institucional y rutas puente con React Router DOM
* **Tipo:** Tarea Técnica (`Task`)
* **Prioridad:** 🟠 High
* **Asignado a:** **Nickoll**
* **Dependencias:** `[DEV-01]`
* **Rama:** `feature/BU-31-router-rutas-puente`

**Descripción:**  
Configurar `BrowserRouter` en `App.jsx` con `MainLayout` envolviendo las 4 rutas institucionales (`/`, `/servicios`, `/nosotros`, `/contacto`), scroll automático al inicio (`ScrollToTop`) al cambiar de vista, y una pantalla limpia `ComingSoonPage.jsx` para las rutas futuras de la Banca en Línea (`/login`, `/registro`, `/recuperar-contrasena`) y fallback `404`.

**Criterios de Aceptación / DoD:**
* [ ] Navegación SPA sin recarga completa entre `/`, `/servicios`, `/nosotros` y `/contacto`.
* [ ] Al cambiar de ruta, el scroll sube automáticamente al top (`window.scrollTo(0, 0)`).
* [ ] Los enlaces a `/login`, `/registro` y `/recuperar-contrasena` muestran una vista prolija indicando que pertenecen al módulo de Banca en Línea (Parcial III) con botón *"← Volver al sitio web"*.
* [ ] Ningún enlace produce página en blanco ni error 404 roto.

---

#### `[DEV-04]` Contenerizar el frontend con Docker y Docker Compose
* **Tipo:** Tarea Técnica (`Task`)
* **Prioridad:** 🟠 High *(Requisito del stack del Parcial I)*
* **Asignado a:** **Jeiker**
* **Dependencias:** `[DEV-01]`
* **Rama:** `chore/BU-32-docker-setup`

**Descripción:**  
Crear `Dockerfile` (multi-stage con Node + Nginx para producción o modo dev según perfil) y `docker-compose.yml` para que los 5 integrantes y el profesor puedan levantar el sitio web institucional con un solo comando sin importar la versión de Node.js instalada.

**Criterios de Aceptación / DoD:**
* [ ] `docker compose up --build` levanta la aplicación y responde en `http://localhost:5173` (o puerto definido y documentado).
* [ ] Incluye archivo `.dockerignore` (excluyendo `node_modules`, `.git`, `dist`).
* [ ] Probado al menos por 2 integrantes distintos del equipo.

---

### FASE 1: Componentes Compartidos de Layout y UI (Días 2 al 4)

#### `[FE-01]` Implementar Barra Superior, Navbar Desktop y Menú Hamburguesa Responsive
* **Tipo:** Historia de Usuario (`User Story`) — cubre `RF-INS-04`, `RF-INS-05`, `RNF-02`
* **Prioridad:** 🔴 Highest
* **Asignado a:** **Gustavo**
* **Dependencias:** `[DEV-02]`, `[DEV-03]`
* **Rama:** `feature/BU-37-topbar-navbar-responsive`

> *Como visitante del sitio web del Banco Universitario, quiero navegar cómodamente entre todas las secciones y acceder a la Banca en Línea desde cualquier dispositivo (teléfono, tableta o computadora).*

**Alcance:**
* `TopBar.jsx`: Dirección, teléfono `+58 212-555-5555` y correo `info@bancouniversitario.com.ve` (adaptable u oculto de forma limpia en móvil según diseño Figma).
* `Navbar.jsx` (Desktop `lg:`): Logo oficial → `/`, enlaces `Inicio`, `Servicios`, `Nosotros`, `Contacto` con indicador visual de ruta activa (`NavLink`), y botones `Iniciar sesión` (`/login`) y `Abrir cuenta` (`/registro`).
* **Menú Hamburguesa (Móvil y Tablet `< lg`):** Drawer/overlay a pantalla completa fiel al diseño `Menu_Mobile` de Figma, con botón cerrar `X`, los 4 enlaces de navegación, botones `Iniciar sesión` / `Abrir cuenta`, y cierre automático al seleccionar una opción.

**Criterios de Aceptación / DoD:**
* [ ] Se visualiza sin desbordamientos en `390px` (móvil), `768px` (tablet) y `1440px` (desktop).
* [ ] El enlace de la página actual se resalta automáticamente usando `NavLink`.
* [ ] El menú hamburguesa abre, cierra con la `X` y cierra automáticamente al navegar.
* [ ] Transiciones y estados `hover` suaves en todos los enlaces y botones.

---

#### `[FE-02]` Implementar Footer Institucional Responsive y Librería de Botones (`Button.jsx`)
* **Tipo:** Historia de Usuario (`User Story`) — cubre `RF-INS-03`, `RF-INS-04`, `RF-INS-05`, `RNF-02`
* **Prioridad:** 🟠 High
* **Asignado a:** **Gustavo**
* **Dependencias:** `[DEV-02]`, `[DEV-03]`
* **Rama:** `feature/BU-38-footer-button-ui`

**Alcance:**
* `Button.jsx`: Componente reutilizable con las 4 variantes del BrandBoard (`primary`, `secondary`, `inverse`, `onBrand`) + soporte para renderizar como `<button>` o `<Link>` de React Router, con estados `hover` y `focus`.
* `Footer.jsx`: Logo blanco + eslogan, columna *Navegación* (`Inicio`, `Servicios`, `Nosotros`, `Contacto`), columna *Banca en línea* (`Iniciar sesión`, `Abrir cuenta`, `Recuperar contraseña`), columna *Contacto* (teléfono, correo, dirección, redes `@bancouniversitariove`) y barra legal inferior.
* **Responsive:** 4 columnas en Desktop (`lg:grid-cols-4`), 2 columnas en Tablet (`md:grid-cols-2`) y 1 columna apilada en Móvil (`grid-cols-1`).

**Criterios de Aceptación / DoD:**
* [ ] Todos los enlaces del Footer navegan correctamente mediante `<Link>` (sin recargar la página).
* [ ] `Button.jsx` es reutilizado por el resto del equipo en todas las páginas del sitio.
* [ ] Cero scroll horizontal en `390px`, `768px` y `1440px`.

---

### FASE 2: Maquetación Responsive de las 4 Vistas (En Paralelo — Días 4 al 9)

#### `[FE-03]` Implementar Vista de Inicio (`/`) Responsive
* **Tipo:** Historia de Usuario (`User Story`) — cubre `RF-INS-01`, `RF-INS-02`, `RF-INS-04`, `RF-INS-05`
* **Prioridad:** 🟠 High
* **Asignado a:** **Fernando**
* **Dependencias:** `[FE-01]`, `[FE-02]`
* **Rama:** `feature/BU-39-vista-inicio`

> *Como estudiante universitario, quiero ver una página principal atractiva que resuma la propuesta del banco, sus servicios destacados y me permita entrar a la banca en línea en un clic.*

**Secciones a maquetar (fiel a `1_Inicio_Desktop 2` y `Inicio` Mobile):**
1. **Hero principal:** Badge *"5 años en el mercado"*, título principal, descripción, botones `Ir a la banca en línea` (`/login`) y `Conocer servicios` (`/servicios`), fotografía de estudiantes y tarjeta/mockup flotante de Banca en Línea.
2. **Resumen de Servicios destacados:** 3 tarjetas rápidas (*Pago de matrícula*, *Cobro de becas*, *Transferencias*) + enlace `Ver todos los servicios` (`/servicios`).
3. **Bloque Institucional ("5 años al servicio universitario"):** Estadística/propuesta de valor + botón `Conoce quiénes somos` (`/nosotros`).
4. **Banda CTA Banca en Línea:** Llamado a la acción final con botones `Iniciar sesión` (`/login`) y `Abrir cuenta` (`/registro`).

**Criterios de Aceptación / DoD:**
* [ ] Fiel al diseño de Figma en colores, tipografía y jerarquía visual (`RNF-02`).
* [ ] En móvil (`390px`) y tablet (`768px`) el Hero y las tarjetas se apilan limpiamente sin solapar textos ni imágenes.
* [ ] Todos los CTA usan `Button.jsx` y enlazan a sus rutas reales.

---

#### `[FE-04]` Implementar Vista de Servicios (`/servicios`) Responsive
* **Tipo:** Historia de Usuario (`User Story`) — cubre `RF-INS-02`, `RF-INS-04`, `RF-INS-05`
* **Prioridad:** 🟠 High
* **Asignado a:** **Edward**
* **Dependencias:** `[FE-01]`, `[FE-02]`
* **Rama:** `feature/BU-40-vista-servicios`

> *Como estudiante, quiero consultar el catálogo completo de los 5 servicios oficiales del Banco Universitario distinguiendo cuáles son en línea y cuáles son presenciales.*

**Secciones a maquetar (fiel a `2_Servicios_Desktop 1` y `Servicios` Mobile):**
1. **Hero de Servicios:** Eyebrow `PRODUCTOS Y SERVICIOS`, título, subtítulo y botones `Ver servicios` (scroll suave al grid) y `Abrir cuenta` (`/registro`).
2. **Grid de los 5 Servicios Oficiales** (consumiendo `institutionalData.js` y `ServiceCard.jsx`):
   * **En línea (badge digital → enlace `Ver servicio` a `/login`):**
     1. *Transferencias entre estudiantes sin comisión* (tarjeta destacada en verde primario `#085F63`).
     2. *Pago de matrícula estudiantil*.
   * **En sucursal (badge presencial → enlace `Ver servicio` a `/contacto`):**
     3. *Depósitos en efectivo*.
     4. *Retiros en efectivo*.
     5. *Cobro de becas estudiantiles*.
3. **Banner CTA inferior:** *"¿Listo para operar en línea?"* con botones `Iniciar sesión` (`/login`) y `Abrir cuenta` (`/registro`).

**Criterios de Aceptación / DoD:**
* [ ] Se muestran exactamente los **5 servicios oficiales** del banco sin inventar productos adicionales.
* [ ] Grid adaptable: `grid-cols-1` en móvil, `md:grid-cols-2` en tablet y layout de 2 columnas + tarjeta destacada en desktop.
* [ ] Distinción clara entre servicios *En línea* (`/login`) y *En sucursal* (`/contacto`).

---

#### `[FE-05]` Implementar Vista de Nosotros (`/nosotros`) Responsive
* **Tipo:** Historia de Usuario (`User Story`) — cubre `RF-INS-01`, `RF-INS-04`, `RF-INS-05`
* **Prioridad:** 🟡 Medium
* **Asignado a:** **Nickoll**
* **Dependencias:** `[FE-01]`, `[FE-02]`
* **Rama:** `feature/BU-41-vista-nosotros`

> *Como estudiante o visitante, quiero conocer la misión, visión, trayectoria y los 5 objetivos institucionales del Banco Universitario para confiar en la entidad.*

**Secciones a maquetar (fiel a `3_Nosotros_Desktop 1` y `Nosotros` Mobile):**
1. **Hero Institucional:** Eyebrow `QUIÉNES SOMOS · BANCO UNIVERSITARIO`, título *"5 años al servicio de la universidad"*, subtítulo y botón `Abrir mi cuenta` (`/registro`).
2. **Tarjetas de Misión y Visión:** Textos literales del documento oficial del banco, dispuestas en 2 columnas en desktop/tablet y apiladas en móvil.
3. **Sección de los 5 Objetivos Institucionales:** Listado numerado/tarjetas limpias con iconos y los 5 objetivos oficiales (gestión eficiente, plataformas digitales sin comisión, educación financiera, alianzas con universidades, innovación continua).
4. **Banner CTA final:** Botones `Iniciar sesión` (`/login`) y `Abrir cuenta` (`/registro`).

**Criterios de Aceptación / DoD:**
* [ ] Textos de Misión, Visión y 5 Objetivos coinciden con `Información de Banco Universitario.md`.
* [ ] Diseño 100% legible y proporcionado en móvil (`390px`), tablet (`768px`) y desktop (`1440px`).

---

#### `[FE-06]` Implementar Vista de Contacto (`/contacto`) Responsive
* **Tipo:** Historia de Usuario (`User Story`) — cubre `RF-INS-03`, `RF-INS-05`
* **Prioridad:** 🟡 Medium
* **Asignado a:** **Edward**
* **Dependencias:** `[FE-01]`, `[FE-02]`
* **Rama:** `feature/BU-42-vista-contacto`

> *Como cliente o interesado, quiero encontrar fácilmente la dirección, teléfonos, correo y redes sociales del banco, y poder llenar un formulario de consulta.*

**Secciones a maquetar (fiel a `4_Contacto_Desktop 1` y `Contacto` Mobile):**
1. **Hero de Contacto:** Eyebrow `BANCO UNIVERSITARIO · CANALES OFICIALES` y descripción.
2. **Bloque de Canales Oficiales (datos reales):**
   * **Dirección:** Av. Universidad, Edificio Banco Universitario, piso 12, Caracas, Venezuela.
   * **Teléfono:** `+58 212-555-5555` · **Fax:** `+58 212-555-5556`.
   * **Correo:** `info@bancouniversitario.com.ve`.
   * **Redes sociales:** `@bancouniversitariove` (Facebook, Instagram, Twitter).
3. **Formulario Visual de Consulta:** Campos *Nombre completo*, *Correo electrónico*, *Asunto* y *Mensaje*, con validación básica en frontend (campos requeridos y formato de correo) y un mensaje visual de confirmación al enviar (sin llamadas HTTP a la API).

**Criterios de Aceptación / DoD:**
* [ ] Todos los datos oficiales de contacto están presentes y sin errores tipográficos.
* [ ] El formulario valida campos vacíos / correo inválido y muestra estado de éxito visual al enviarlo.
* [ ] En móvil y tablet, las tarjetas de información y el formulario se apilan en 1 columna sin desbordarse.

---

### FASE 3: QA Multi-Dispositivo, Docker y Defensa Presencial (Días 9 al 12)

#### `[QA-01]` Ejecutar Auditoría Responsive (Móvil, Tablet, Desktop) y Cross-Browser
* **Tipo:** Tarea de QA (`Task`) — cubre `RF-INS-05`, `RNF-01`, `RNF-02`, `RNF-06`
* **Prioridad:** 🔴 Highest
* **Asignado a:** **Edward** *(con soporte de **Jeiker**)*
* **Dependencias:** `[FE-03]`, `[FE-04]`, `[FE-05]`, `[FE-06]`
* **Rama:** `fix/BU-35-qa-responsive-polish`

**Checklist de Pruebas Obligatorias:**
* [ ] **Móvil (`390 × 844 px`):** Cero scroll horizontal (`overflow-x`), menú hamburguesa funcional, botones tocables (`min-h-[44px]`), textos legibles.
* [ ] **Tablet (`768 × 1024 px` y `834 × 1194 px`):** Grids en 2 columnas equilibradas, header sin saltos de línea raros ni botones apretados.
* [ ] **Desktop (`1280px` y `1440px`):** Fidelidad visual al 95%+ frente al prototipo de Figma.
* [ ] **Cross-Browser (`RNF-01`):** Probado en Chrome, Firefox y Edge.
* [ ] **Consola limpia:** Cero errores rojos en DevTools y cero peticiones de red a la API (`RNF-06`).

---

#### `[DEV-05]` Build de producción, verificación Docker, despliegue preview en Vercel y README
* **Tipo:** Tarea Técnica (`Task`) — cubre `RNF-05`
* **Prioridad:** 🟠 High
* **Asignado a:** **Jeiker**
* **Dependencias:** `[QA-01]`, `[DEV-04]`
* **Rama:** `chore/BU-36-release-parcial-2`

**Descripción:**  
Hacer el merge final de `develop` → `main`, verificar que `npm run build` compile sin warnings bloqueantes, validar el arranque desde cero con `docker compose up --build`, publicar un preview en Vercel y redactar un `README.md` claro en la raíz del repositorio con instrucciones de instalación local y con Docker.

**Criterios de Aceptación / DoD:**
* [ ] Rama `main` actualizada, estable y etiquetada con tag `v1.0-parcial-2`.
* [ ] `README.md` incluye: descripción del proyecto, stack, capturas del sitio, pasos para correr con `npm run dev` y pasos con `docker compose up`.
* [ ] Historial de commits en GitHub muestra aportes claros y reales de los **5 integrantes**.
* [ ] URL de preview en Vercel activa como respaldo visual para la defensa en el decanato.

---

## 5. Matriz de Reparto del Equipo (5 Integrantes)

| Integrante | Tickets Asignados | Responsabilidad Principal |
| :--- | :--- | :--- |
| **Jeiker** *(Líder)* | `[DEV-01]` (`BU-29`), `[DEV-04]` (`BU-32`), `[DEV-05]` (`BU-36`) | Setup repo/Git, Docker, revisión de PRs y Release final en Vercel |
| **Fernando** | `[DEV-02]` (`BU-30`), `[FE-03]` (`BU-39`) | Tokens BrandBoard en Tailwind, assets de Figma y Página **Inicio (`/`)** |
| **Gustavo** | `[FE-01]` (`BU-37`), `[FE-02]` (`BU-38`) | Layout compartido: `TopBar`, `Navbar` + Menú Hamburguesa, `Footer` y `Button` |
| **Edward** | `[FE-04]` (`BU-40`), `[FE-06]` (`BU-42`) | Página **Servicios (`/servicios`)** y Página **Contacto (`/contacto`)** |
| **Nickoll** | `[DEV-03]` (`BU-31`), `[FE-05]` (`BU-41`), `[QA-01]` (`BU-35`) | Enrutamiento `React Router` + rutas puente, Página **Nosotros (`/nosotros`)** y Auditoría QA Responsive |

---

## 6. Matriz de Trazabilidad (Requisitos Parcial I → Tickets Sprint 2)

| Código | Requisito del Documento Parcial I | Tickets que lo cubren |
| :--- | :--- | :--- |
| `RF-INS-01` | Información institucional (misión, visión y objetivos) | `[DEV-01]`, `[FE-03]`, `[FE-05]` |
| `RF-INS-02` | Catálogo de servicios del banco | `[FE-03]`, `[FE-04]` |
| `RF-INS-03` | Información de contacto | `[FE-01]`, `[FE-02]`, `[FE-06]` |
| `RF-INS-04` | Enlaces de acceso y registro a la banca en línea | `[DEV-03]`, `[FE-01]`, `[FE-02]`, `[FE-03]`, `[FE-04]`, `[FE-05]` |
| `RF-INS-05` | Diseño responsive para teléfonos y tabletas | `[FE-01]` a `[FE-06]`, `[QA-01]` |
| `RNF-01` | Soporte de navegadores modernos | `[QA-01]` |
| `RNF-02` | Consistencia visual con el BrandBoard | `[DEV-02]`, `[FE-01]` a `[FE-06]` |
| `RNF-05` | Control de versiones en Git y GitHub | `[DEV-01]`, `[DEV-05]` (PRs de todo el equipo) |
| `RNF-06` | Sitio institucional estático, sin consumo de API | `[DEV-03]`, `[FE-06]`, `[QA-01]` |

---

## 7. Convención Rápida de Git para el Equipo

```bash
# 1. Antes de empezar tu ticket, actualiza develop y crea tu rama:
git checkout develop
git pull origin develop
git checkout -b feature/BU-40-vista-servicios

# 2. Haz commits pequeños y claros:
git commit -m "feat(servicios): maquetar grid responsive de los 5 servicios oficiales"
git commit -m "fix(servicios): ajustar espaciado en vista tablet 768px"

# 3. Sube tu rama y abre un Pull Request hacia develop en GitHub:
git push -u origin feature/BU-40-vista-servicios
```

---

## 8. Checklist Previo a la Defensa Presencial en el Decanato

* [ ] Probar `git clone` + `npm install && npm run dev` en una laptop limpia (sin caché).
* [ ] Probar `docker compose up --build` para demostrar la contenerización si el profesor pregunta.
* [ ] Abrir Chrome DevTools (`F12` → barra de dispositivos) y probar frente al profesor: **iPhone (`390px`)**, **iPad (`768px`)** y **Desktop (`1440px`)**.
* [ ] Mostrar el gráfico de *Insights → Contributors* o el historial de commits en GitHub demostrando trabajo real de todos los integrantes.
