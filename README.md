<div align="center">

<img src="./docs/design/banner-header.svg" alt="Banco Universitario — Portal Institucional Responsive y Banca en Línea" width="100%"/>

<br/>

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![Figma](https://img.shields.io/badge/Figma-Prototype-F24E1E?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/proto/WyiAKBJf4UGLhLU2lV3iOh/Banco-Universitario---Prototipos-UI?page-id=72%3A2&node-id=1281-3478&starting-point-node-id=1281%3A3478&scaling=scale-down-width)

<br/>

[![GitHub last commit](https://img.shields.io/github/last-commit/JeikerM19/banco-universitario-web?color=085F63&style=flat-square&label=%C3%9Altimo%20Commit)](https://github.com/JeikerM19/banco-universitario-web)
[![Jira Board](https://img.shields.io/badge/Jira-Scrum%20Board%20(BU)-0052CC?style=flat-square&logo=jira&logoColor=white)](https://mtdavid21.atlassian.net/jira/software/projects/BU/boards/35)
[![BrandBoard](https://img.shields.io/badge/BrandBoard-%23085F63%20%7C%20%2349BEB7-49BEB7?style=flat-square)](./docs/design/BrandBoard.md)

<br/>

> *Plataforma web integral del **Banco Universitario**: portal corporativo estático 100% responsive (móvil, tableta y escritorio) y aplicación transaccional de Banca en Línea conectada vía API REST con autenticación JWT.*

<br/>

</div>

---

## 📑 Tabla de Contenidos

| # | Sección |
| :---: | :--- |
| 1 | [👥 Equipo de Desarrollo](#-equipo-de-desarrollo) |
| 2 | [🛠️ Stack Tecnológico](#️-stack-tecnológico) |
| 3 | [🗺️ Mapa de Documentación (`docs/`)](#️-mapa-de-documentación-docs) |
| 4 | [🏦 Módulos del Sistema y Prototipos Figma](#-módulos-del-sistema-y-prototipos-figma) |
| 5 | [⚙️ Requisitos Previos](#️-requisitos-previos) |
| 6 | [🚀 Instalación y Ejecución Local](#-instalación-y-ejecución-local) |
| 7 | [🐳 Ejecución con Docker](#-ejecución-con-docker) |
| 8 | [🌿 Flujo de Trabajo en Git y Protocolo Jira](#-flujo-de-trabajo-en-git-y-protocolo-jira) |
| 9 | [🏗️ Arquitectura del Repositorio](#️-arquitectura-del-repositorio) |

---

## 👥 Equipo de Desarrollo

<div align="center">

| 👤 Integrante | 🪪 Cédula | 🎯 Rol y Responsabilidad Principal (Parcial II) |
| :---: | :---: | :--- |
| **Jeiker Morales** | `31.533.895` | **Líder de Sprint / DevOps & UI:** Setup repo (`BU-29`), Docker (`BU-32`), Vista **Contacto** (`BU-42`) y Release (`BU-36`) |
| **Fernando Hernández** | `30.325.234` | **Frontend & BrandBoard:** Tokens Tailwind v4 + Assets (`BU-30`) y Vista **Inicio** (`BU-39`) |
| **Gustavo Álvarez** | `30.396.056` | **Layout & UI Kit:** `TopBar`, `Navbar` + Menú Hamburguesa (`BU-37`), `Footer` y `Button.jsx` (`BU-38`) |
| **Nickoll Pérez** | `30.803.393` | **Routing & Frontend:** Enrutamiento `React Router` + Rutas puente (`BU-31`) y Vista **Nosotros** (`BU-41`) |
| **Edwuar Pacheco** | `31.271.481` | **Frontend & QA:** Vista **Servicios** + `ServiceCard.jsx` (`BU-40`) y Auditoría QA Responsive (`BU-35`) |

*Asignatura: **Laboratorio II (7832)** — Docente: **Ing. Jorge Chiquín***  
*Universidad Centroccidental Lisandro Alvarado (UCLA) · Decanato de Ciencias y Tecnología*

</div>

---

## 🛠️ Stack Tecnológico

<div align="center">

| Capa | Tecnología | Propósito en el Proyecto |
| :---: | :---: | :--- |
| ⚛️ **Core Frontend** | React + Vite (JavaScript) | SPA modular con arranque instantáneo (HMR) y empaquetado optimizado |
| 🎨 **Estilos & Tokens** | Tailwind CSS v4 (`@tailwindcss/vite`) | Tokens del BrandBoard (`@theme` en `src/index.css`) y diseño responsive (`sm`, `md`, `lg`) |
| 🧭 **Enrutamiento** | React Router DOM | Navegación SPA institucional (`/`, `/servicios`, `/nosotros`, `/contacto`) y rutas protegidas |
| 🔐 **Estado & API** | Context API + Axios *(Parcial III)* | Gestión de sesión JWT, interceptor de cabeceras y paginación HTTP (`RNF-03`, `RNF-04`) |
| 📄 **Comprobantes** | jsPDF + Web Share API *(Parcial III)* | Generación, descarga y compartición de recibos de transferencia en cliente (`RF-OPS-06`) |
| 🐳 **Contenedores** | Docker + Docker Compose | Entorno reproducible idéntico para los 5 desarrolladores y evaluación docente |
| ☁️ **Despliegue** | Vercel | Despliegue continuo conectado al repositorio de GitHub |
| 📋 **Gestión & Diseño** | Jira Software + Figma | Tablero Scrum con trazabilidad por ramas y prototipado interactivo de alta fidelidad |

</div>

---

## 🗺️ Mapa de Documentación (`docs/`)

Toda la documentación técnica, funcional, de diseño y contratos de la API se encuentra centralizada dentro del directorio [`docs/`](./docs/):

| Documento / Carpeta | Descripción |
| :--- | :--- |
| 📐 **[`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)** | Arquitectura frontend, estructura de carpetas anti-conflictos, reglas `RNF-06`/`RNF-07`, breakpoints obligatorios (`390px`, `768px`, `1440px`) y enlaces oficiales. |
| 🤝 **[`docs/CONTRIBUTING.md`](./docs/CONTRIBUTING.md)** | Guía de contribución, catálogo estricto de ramas (`BU-29` a `BU-42`), propiedad de archivos, regla de commits atómicos y protocolo **QA Flow** con Jira. |
| 📑 **[`docs/PARCIAL_I_ALCANCE_Y_REQUISITOS.md`](./docs/PARCIAL_I_ALCANCE_Y_REQUISITOS.md)** | Documento oficial entregado en el Parcial I: descripción general, objetivos, fronteras técnicas, 26 Requisitos Funcionales (`RF`) y 8 No Funcionales (`RNF`). |
| 📋 **[`docs/SPRINT_2_BACKLOG.md`](./docs/SPRINT_2_BACKLOG.md)** | Backlog maestro del Sprint 2 (Parcial II) con el desglose de historias, tareas, subtareas, criterios de aceptación (`DoD`) y matriz de trazabilidad. |
| 🎨 **[`docs/design/BrandBoard.md`](./docs/design/BrandBoard.md)** | Manual de identidad visual oficial en Markdown con logotipo, isotipo, paleta (`#085F63`, `#49BEB7`, `#FFFFFF`) y tipografía (`Montserrat Alternates`). |
| 🔌 **[`docs/api/Bank-service.postman_collection.json`](./docs/api/Bank-service.postman_collection.json)** | Colección oficial principal de la API REST del Banco Universitario (con autenticación JWT y paginación) para el Parcial III. |
| 🧪 **[`docs/api/Bank-service without JWT.postman_collection.json`](./docs/api/Bank-service%20without%20JWT.postman_collection.json)** | Variante oficial de la colección Postman sin requerimiento de token JWT. |
| 🧪 **[`docs/api/Bank-service without pagination.postman_collection.json`](./docs/api/Bank-service%20without%20pagination.postman_collection.json)** | Variante oficial de la colección Postman sin paginación en listados. |

---

## 🏦 Módulos del Sistema y Prototipos Figma

<table>
<tr>
<td width="50%" valign="top">

### 🌐 1. Sitio Web Institucional *(Parcial II)*
- **Naturaleza:** Web estática (`RNF-06`, sin consumo de API) y 100% responsive (`RF-INS-05`).
- **Vistas incluidas:**
  - **Inicio (`/`):** Hero, propuesta de valor, servicios destacados y métricas institucionales.
  - **Servicios (`/servicios`):** Catálogo de los 5 servicios oficiales (2 *En línea* y 3 *En sucursal*).
  - **Nosotros (`/nosotros`):** Trayectoria de 5 años, Misión, Visión y los 5 Objetivos Institucionales.
  - **Contacto (`/contacto`):** Sede en Caracas, teléfonos, redes `@bancouniversitariove` y formulario validado.
- **Prototipos Interactivos en Figma:**
  - 🖥️ [Abrir Prototipo Escritorio (`1440px`)](https://www.figma.com/proto/WyiAKBJf4UGLhLU2lV3iOh/Banco-Universitario---Prototipos-UI?page-id=72%3A2&node-id=1281-3478&starting-point-node-id=1281%3A3478&scaling=scale-down-width)
  - 📱 [Abrir Prototipo Móvil (`390px`)](https://www.figma.com/proto/WyiAKBJf4UGLhLU2lV3iOh/Banco-Universitario---Prototipos-UI?page-id=72%3A2&node-id=1281-3831&starting-point-node-id=1281%3A3831&scaling=scale-down-width)

</td>
<td width="50%" valign="top">

### 🔐 2. Banca en Línea *(Parcial III)*
- **Naturaleza:** Aplicación dinámica optimizada para escritorio (`RNF-07`) conectada a la API REST.
- **Módulos transaccionales:**
  - **Autenticación:** Registro (`RF-AUTH-01`), Login JWT (`RF-AUTH-02`), Recuperación y restablecimiento de clave (`RF-AUTH-03/04`).
  - **Dashboard y Movimientos:** Consulta de saldo (`RF-OPS-01`), historial paginado y filtros (`RF-OPS-02/03/07`).
  - **Transferencias y Comprobantes:** Validación de cuenta destino, envío sin comisión y descarga/compartición PDF (`RF-OPS-04/05/06/08`).
  - **Agenda de Contactos (CRUD):** Registro, búsqueda por alias, edición y eliminación (`RF-CONT-01..06`).
  - **Mi Perfil:** Consulta de datos y cambio de contraseña (`RF-AUTH-05/06/07`).

</td>
</tr>
</table>

---

## ⚙️ Requisitos Previos

<table>
<tr>
<td width="50%" valign="top">

### 🖥️ Desarrollo Local
- [Node.js LTS (v20+)](https://nodejs.org/) y `npm`
- [Git](https://git-scm.com/)
- Navegador moderno (Chrome, Edge o Firefox)

</td>
<td width="50%" valign="top">

### 🐳 Con Docker *(Entorno Unificado)*
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) en ejecución
- [Git](https://git-scm.com/)

> No requiere instalar Node.js localmente en el equipo.

</td>
</tr>
</table>

---

## 🚀 Instalación y Ejecución Local

### 1. Clonar el repositorio y cambiar a `develop`

```bash
git clone https://github.com/JeikerM19/banco-universitario-web.git
cd banco-universitario-web
git checkout develop
```

### 2. Instalar dependencias y levantar el servidor de desarrollo

```bash
npm install
npm run dev
```

### 3. Scripts disponibles

<div align="center">

| Comando | Descripción | URL / Resultado |
| :---: | :--- | :---: |
| `npm run dev` | Levanta el servidor de desarrollo con HMR | `http://localhost:5173` |
| `npm run build` | Compila y empaqueta la aplicación para producción | Carpeta `dist/` |
| `npm run preview` | Sirve localmente el build de producción | `http://localhost:4173` |

</div>

---

## 🐳 Ejecución con Docker

El proyecto incluye contenerización multi-stage (`Node 22 + Nginx`) lista para levantar el portal con un solo comando, sin necesidad de instalar Node.js localmente:

| Modo | Comando | URL Local | Uso recomendado |
| :--- | :--- | :--- | :--- |
| **Producción** *(por defecto)* | `docker compose up --build` | `http://localhost:5173` | Revisión del build final con Nginx (SPA) |
| **Desarrollo** *(perfil `dev`)* | `docker compose --profile dev up --build` | `http://localhost:5174` | Programar con Vite HMR usando Node dentro del contenedor |

> 💡 **Arranque rápido sin internet:** una vez construida la imagen la primera vez, puedes volver a iniciar el contenedor sin conexión y sin reconstruir usando `docker compose start` (o `docker compose up -d`).

```bash
# Producción en segundo plano (Nginx en http://localhost:5173)
docker compose up --build -d

# Modo desarrollo con HMR en segundo plano (Vite en http://localhost:5174)
docker compose --profile dev up --build -d
```

<details>
<summary>💡 <strong>Comandos útiles de Docker</strong> (clic para expandir)</summary>

```bash
docker compose ps                     # Verificar estado y puertos de los contenedores
docker compose logs -f                # Ver logs en tiempo real
docker compose start                  # Iniciar contenedores ya creados (sin internet)
docker compose stop                   # Detener contenedores sin borrarlos
docker compose down                   # Detener y eliminar contenedores de producción
docker compose --profile dev down     # Detener y eliminar también el contenedor dev
```

</details>

---

## 🌿 Flujo de Trabajo en Git y Protocolo Jira

El equipo trabaja bajo un esquema estricto de ramas por ticket de Jira y revisión por **Pull Request** detallado en [`docs/CONTRIBUTING.md`](./docs/CONTRIBUTING.md):

1. **`main`** *(Protegida)*: solo recibe releases estables al cierre de cada parcial.
2. **`develop`** *(Protegida)*: rama de integración donde confluyen todos los Pull Requests aprobados.
3. **Ramas por Ticket (`BU-XX`):** cada integrante crea su rama desde `develop` respetando la nomenclatura exacta asignada en Jira:

```bash
git checkout develop
git pull origin develop
git checkout -b feature/BU-40-vista-servicios
```

4. **Commits Atómicos:** formato `tipo(BU-XX): descripción en minúsculas` (commits pequeños de 40–100 líneas por sección/subcomponente).
5. **Sincronización y Pull Request:** antes de subir, ejecutar `git pull origin develop` y `npm run build`, abrir PR hacia `develop` con título `[BU-XX] <Título>` y **reasignar el ticket en Jira al Líder de Sprint (`Jeiker Morales`)** para auditoría QA.

---

## 🏗️ Arquitectura del Repositorio

```text
banco-universitario-web/
├── .agents/
│   └── skills/                                   # Skills públicas del stack (autoskills) y flujo BU
├── AGENTS.md                                     # Reglas del proyecto para Coding Agents
├── skills-lock.json                              # Registro de versiones de las skills instaladas
├── docs/                                         # Documentación técnica, diseño y API
│   ├── api/                                      # 3 colecciones oficiales de Postman
│   ├── design/
│   │   ├── BrandBoard.md                         # Identidad visual oficial en Markdown
│   │   └── imagenes/media/                       # Logotipos e isotipo del BrandBoard
│   ├── ARCHITECTURE.md                           # Guía de arquitectura y breakpoints
│   ├── CONTRIBUTING.md                           # Flujo Git, catálogo de ramas y QA Flow Jira
│   ├── PARCIAL_I_ALCANCE_Y_REQUISITOS.md         # Alcance, RF, RNF y stack (Parcial I)
│   └── SPRINT_2_BACKLOG.md                       # Backlog detallado del Sprint 2 (Parcial II)
├── public/
│   └── assets/                                   # Logo oficial, favicon y fotografías optimizadas
├── src/
│   ├── main.jsx                                  # Punto de entrada React
│   ├── App.jsx                                   # Enrutador React Router DOM + ScrollToTop
│   ├── index.css                                 # Tailwind CSS v4 (@import "tailwindcss" + @theme)
│   ├── data/
│   │   └── institutionalData.js                  # Fuente única de textos oficiales del banco
│   ├── components/
│   │   ├── layout/                               # TopBar.jsx, Navbar.jsx, Footer.jsx, MainLayout.jsx
│   │   └── ui/                                   # Button.jsx, ServiceCard.jsx
│   └── pages/
│       ├── Home/                                 # Vista Inicio (/) y subcomponentes
│       ├── Services/                             # Vista Servicios (/servicios)
│       ├── About/                                # Vista Nosotros (/nosotros)
│       ├── Contact/                              # Vista Contacto (/contacto) + formulario
│       └── Placeholder/                          # ComingSoonPage.jsx (/login, /registro, etc.)
├── .dockerignore                                 # Exclusiones del contexto de build Docker
├── Dockerfile                                    # Imagen Docker multi-stage (dev y prod)
├── docker-compose.yml                            # Orquestación de perfiles prod y dev
├── nginx.conf                                    # Configuración Nginx con fallback SPA
├── vite.config.js                                # Configuración de Vite + Tailwind v4
├── package.json
└── README.md
```

---

## 📄 Licencia y Uso Académico

Proyecto académico desarrollado para la asignatura **Laboratorio II (7832)** de Ingeniería en Informática en la **Universidad Centroccidental Lisandro Alvarado (UCLA)**.

---

<div align="center">

<img src="./docs/design/banner-footer.svg" alt="Banco Universitario" width="100%"/>

**Banco Universitario — Plataforma Web** • Laboratorio II — UCLA

*Desarrollado por Jeiker Morales · Fernando Hernández · Gustavo Álvarez · Nickoll Pérez · Edwuar Pacheco*

</div>
