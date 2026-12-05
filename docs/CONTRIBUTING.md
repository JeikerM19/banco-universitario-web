# Guía de Contribución, Flujo Git y Protocolo Jira (QA Flow)

Estimado colega, bienvenido al repositorio oficial de la plataforma web del **Banco Universitario** (**Laboratorio II — UCLA**).

Este documento establece las normas obligatorias que rigen el control de versiones en **Git / GitHub**, la nomenclatura estricta de ramas y commits, la prevención de conflictos entre módulos y el protocolo de revisión e integración con **Jira Software (`BU`)**.

---

## 1. Arquitectura de Ramas

```text
main        ← Rama de producción / entregas oficiales al profesor (BLOQUEADA a push directo)
develop     ← Rama de integración del sprint activo (BLOQUEADA a push directo)
feature/*   ← Ramas de desarrollo por ticket de Jira (trabajo diario)
fix/*       ← Ramas de corrección visual o de bugs detectados en QA
chore/*     ← Ramas de infraestructura, configuración, Docker y documentación
```

- Queda **terminantemente prohibido** realizar `commit` o `push` directo sobre `main` o `develop`, así como usar `git push --force` en ramas compartidas.
- Queda **prohibido inventar nombres de ramas**: cada integrante debe utilizar exactamente el nombre de rama asignado a su ticket de Jira en el catálogo oficial de la sección 3.

---

## 2. Catálogo Oficial de Ramas por Ticket (Sprint 2 — Parcial II)

Toda rama debe crearse **partiendo siempre de `develop`** usando el identificador real del ticket en Jira (`BU-XX`):

| Ticket Jira | Responsable | Asignación Técnica | Nomenclatura Estricta de la Rama |
| :--- | :--- | :--- | :--- |
| **`BU-29`** | Jeiker Morales | Inicializar repo, React + Vite + Tailwind v4 y `institutionalData.js` | `chore/BU-29-init-repo-estructura` |
| **`BU-30`** | Fernando Hernández | Tokens del BrandBoard en Tailwind (`@theme`) y exportación de assets | `feature/BU-30-brandboard-tokens-assets` |
| **`BU-31`** | Nickoll Pérez | Enrutamiento institucional (`React Router DOM`) y rutas puente | `feature/BU-31-router-rutas-puente` |
| **`BU-32`** | Jeiker Morales | Contenerización del frontend con Docker y Docker Compose | `chore/BU-32-docker-setup` |
| **`BU-37`** | Gustavo Álvarez | Barra Superior (`TopBar`), `Navbar` Desktop y Menú Hamburguesa Móvil | `feature/BU-37-topbar-navbar-responsive` |
| **`BU-38`** | Gustavo Álvarez | `Footer` Institucional Responsive y componente `Button.jsx` | `feature/BU-38-footer-button-ui` |
| **`BU-39`** | Fernando Hernández | Vista de **Inicio (`/`)** responsive | `feature/BU-39-vista-inicio` |
| **`BU-40`** | Edwuar Pacheco | Vista de **Servicios (`/servicios`)** responsive | `feature/BU-40-vista-servicios` |
| **`BU-41`** | Nickoll Pérez | Vista de **Nosotros (`/nosotros`)** responsive | `feature/BU-41-vista-nosotros` |
| **`BU-42`** | Jeiker Morales | Vista de **Contacto (`/contacto`)** responsive + formulario validado | `feature/BU-42-vista-contacto` |
| **`BU-35`** | Edwuar Pacheco | Auditoría QA Responsive (`390px`, `768px`, `1440px`) y cross-browser | `fix/BU-35-qa-responsive-polish` |
| **`BU-36`** | Jeiker Morales | Build de producción, verificación Docker, Vercel preview y release | `chore/BU-36-release-parcial-2` |

---

## 3. Archivos Sensibles al Conflicto (Regla de Propiedad de Módulos)

Para evitar pisarse cambios durante el desarrollo en paralelo, se respeta la propiedad de archivos:

| Archivo / Carpeta | Responsable / Regla de Modificación |
| :--- | :--- |
| `package.json`, `vite.config.js`, `Dockerfile` | **Jeiker (`BU-29`, `BU-32`)** — Avisar al grupo antes de agregar cualquier librería nueva. |
| `src/index.css`, `public/assets/*` | **Fernando (`BU-30`)** — Define los tokens `@theme` del BrandBoard; las páginas solo consumen las clases. |
| `src/App.jsx`, `src/pages/Placeholder/*` | **Nickoll (`BU-31`)** — Configura las rutas; cada dev solo edita el archivo de su propia página. |
| `src/components/layout/*`, `src/components/ui/Button.jsx` | **Gustavo (`BU-37`, `BU-38`)** — Dueño del layout compartido y botón maestro. |
| `src/pages/Home/*` | **Fernando (`BU-39`)** — Exclusivo. |
| `src/pages/Services/*`, `src/components/ui/ServiceCard.jsx` | **Edwuar (`BU-40`)** — Exclusivo. |
| `src/pages/About/*` | **Nickoll (`BU-41`)** — Exclusivo. |
| `src/pages/Contact/*` | **Jeiker (`BU-42`)** — Exclusivo. |

---

## 4. Ciclo de Vida del Desarrollo en Git y Convención de Commits

### 4.1 Flujo Obligatorio de Comandos

```bash
# 1. Ubicarse en develop y descargar la versión más reciente
git checkout develop
git pull origin develop

# 2. Crear la rama local con el nombre exacto asignado al ticket en Jira
git checkout -b feature/BU-40-vista-servicios

# 3. Desarrollar y registrar commits atómicos siguiendo la convención
git add .
git commit -m "feat(BU-40): maquetar hero y catálogo de los 5 servicios oficiales"

# 4. MANDATORIO ANTES DEL PUSH: absorber cambios integrados en develop por otros compañeros
git pull origin develop
# (Si surgen conflictos, resolverlos localmente, verificar con 'npm run build' y confirmar el merge)

# 5. Subir la rama aislada a GitHub
git push -u origin feature/BU-40-vista-servicios
```

### 4.2 Convención de Mensajes de Commit y Meta de Balanceo

Formato obligatorio en minúsculas incluyendo el código del ticket o módulo:

```text
tipo(BU-XX o módulo): descripción clara en minúsculas
```

- **Tipos permitidos:** `feat`, `fix`, `refactor`, `style`, `chore`, `docs`
- **Regla de Granularidad (Prohibido commits gigantes de 300–400 líneas):**
  Cada commit de código UI debe ser pequeño y enfocado (**entre 40 y 100 líneas por commit**). Para lograrlo, cada vista se modulariza en subcomponentes por sección dentro de su carpeta (`src/pages/<Vista>/components/` o secciones separadas) y se hace **un commit por cada pieza**:
  - **Meta por integrante en el Sprint 2:** entre **10 y 14 commits atómicos** (~6 a 8 commits en su página principal + ~3 a 5 commits en su tarea técnica/QA).
  - *Ejemplo real de desglose para una vista (`BU-39`, `BU-40`, `BU-41`, `BU-42`):*
    1. `feat(BU-XX): crear estructura base de la vista y contenedor principal`
    2. `feat(BU-XX): implementar subcomponente hero en version desktop`
    3. `feat(BU-XX): adaptar hero para movil 390px y tablet 768px`
    4. `feat(BU-XX): maquetar seccion central de tarjetas / contenido`
    5. `feat(BU-XX): agregar estados hover, iconos y enlaces de navegacion`
    6. `feat(BU-XX): implementar seccion secundaria / bloque informativo`
    7. `feat(BU-XX): agregar banner cta inferior reutilizando button`
    8. `fix(BU-XX): pulir espaciados, alturas de linea y responsive final`
- **Requisito crítico de correo en Git:** verifica con `git config user.email` que tu correo local coincida con el correo de tu cuenta de GitHub, para que tus commits aparezcan reflejados con tu usuario en la gráfica de colaboradores.
- **Uso de Merge Commit en PRs:** al fusionar en GitHub se utiliza **Create a merge commit** (nunca *Squash and merge*), de modo que se conserven íntegros todos los commits individuales de cada integrante en `develop` y `main`.

### 4.3 Convención de Idioma y Estándar de Coding Agents

- **Código en inglés, UI y commits en español:** todos los identificadores del código (nombres de archivos, componentes, funciones, variables, props y tokens CSS) deben escribirse en **inglés**. Los textos visibles de la interfaz, comentarios del código, mensajes de commit (`tipo(BU-XX): descripción en minúsculas`) y Pull Requests van en **español**.
- **Reglas y Skills compartidas en Git:** el archivo `AGENTS.md`, la carpeta `.agents/skills/` y `skills-lock.json` forman parte del repositorio para que todo el equipo trabaje con las mismas reglas y habilidades independientemente de su IDE o agente. Lo único que **nunca** se sube a Git son archivos `.env`, contraseñas, tokens o claves de API.
- **Flujo recomendado con Agente:** usar **Plan Mode** (entrevista inversa si hay dudas) antes de escribir código, consultar **Figma MCP** (solo lectura) para fidelidad visual y **Context7 MCP** para documentación actualizada de React 19 / Vite 6 / Tailwind v4.

#### MCPs del Proyecto (Configuración recomendada del equipo)

| MCP Server | Estado en el proyecto | Para qué se usa |
| :--- | :--- | :--- |
| **Context7 MCP** (`context7.com`) | **Obligatorio** | Documentación oficial al día de React 19, Vite 6, Tailwind CSS v4 y React Router v7 (evita código obsoleto). |
| **Figma MCP** | **Obligatorio (tickets visuales)** | Leer medidas, tokens, textos y jerarquía exacta del prototipo (`fileKey: WyiAKBJf4UGLhLU2lV3iOh`, modo solo lectura). |
| **Postman MCP** | Opcional *(cubierto por JSON)* | En Sprint 2 el sitio institucional es estático (`RNF-06`); para la API en sprints futuros ya están las colecciones exportadas en `docs/api/`. |
| **GitHub MCP** | Opcional | Consultar issues o Pull Requests desde el agente; el flujo diario de commits/push se hace por CLI con `git`. |

---

## 5. Protocolo Operativo Jira ↔ GitHub (QA Flow y Traspaso de Asignación)

Para mantener trazabilidad total entre **Jira (`BU`)** y **GitHub**, ningún desarrollador puede autoaprobar su propio Pull Request ni pasar directamente su tarjeta a **"Listo"**. Todo el equipo sigue estos 4 pasos:

### Paso 1: Inicio del Desarrollo (`En curso`)
- Al comenzar a programar, el desarrollador entra a Jira, mueve su ticket de **`Por hacer`** → **`En curso`** y crea su rama local desde `develop`.

### Paso 2: Apertura del Pull Request y Traspaso al Líder
Una vez probado localmente (`npm run build` sin errores y responsive verificado en `390px`, `768px` y `1440px`), el desarrollador sube su rama y abre un **Pull Request en GitHub apuntando estrictamente hacia `develop`** (nunca hacia `main`):

- **Título obligatorio del PR:** `[BU-XX] Nombre formal del ticket en Jira`  
  *(Ejemplo: `[BU-40] Implementar vista de Servicios (/servicios) responsive`)*
- **Descripción obligatoria del PR (3 puntos):**
  1. **Resumen:** qué sección, componente o ajuste se implementó.
  2. **Archivos tocados:** lista de archivos creados o modificados.
  3. **Evidencia de prueba:** capturas de pantalla en Desktop (`1440px`), Tablet (`768px`) y Móvil (`390px`) o confirmación de `npm run build` limpio.
- **Acción obligatoria en Jira (Traspaso):**
  - El desarrollador **NO cambia el estado del ticket a "Listo"**.
  - Pega el enlace del Pull Request en un comentario del ticket y **cambia el campo "Persona asignada" transfiriendo el ticket al Líder de Sprint (`Jeiker Morales`)** para su auditoría.

### Paso 3: Fase de Auditoría (`Code Review`)
- Al recibir la asignación del ticket, el Líder de Sprint revisa el código en GitHub, comprueba que no rompa `develop`, valida la fidelidad con Figma/BrandBoard y verifica los criterios de aceptación (`DoD`).

### Paso 4: Dictamen y Cierre de la Incidencia

- **Escenario A — Aprobación y Cierre (`Listo`):**
  1. Si el PR cumple los criterios y no introduce regresiones, el Líder aprueba (**Approve**) y fusiona (**Merge**) el Pull Request hacia `develop`.
  2. El Líder elimina la rama del ticket en GitHub para mantener limpio el repositorio.
  3. Finalmente, el Líder pasa el ticket en Jira al estado **`Listo`**.

- **Escenario B — Rechazo por Incidencias (`QA Reject`):**
  1. Si el PR presenta errores de compilación, rompe el responsive o incumple el BrandBoard, el Líder solicita cambios (**Request changes**) en GitHub detallando qué corregir.
  2. En Jira, deja el comentario con la etiqueta **`[QA Reject]`**, mantiene o devuelve el ticket a **`En curso`** y **reasigna la tarjeta de vuelta al desarrollador original**.
  3. El desarrollador aplica las correcciones sobre la **misma rama**, hace `git push` (el PR se actualiza solo) y vuelve a transferir el ticket al Líder para repetir la revisión.
