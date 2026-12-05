---
name: bu-ticket-workflow
description: >-
  Flujo guiado paso a paso para desarrollar cualquier ticket de Jira (BU-29 a BU-42)
  del proyecto Banco Universitario Web. Activar siempre que un integrante del equipo
  pida iniciar, programar, continuar o cerrar un ticket BU-XX, crear su rama, planificar
  sus commits atómicos o preparar su Pull Request hacia develop.
---

# Flujo de Desarrollo por Ticket (`bu-ticket-workflow`)

Sigue este procedimiento estricto cada vez que un integrante del equipo trabaje en un ticket **`BU-XX`**.

---

## Fase 1: Verificación Inicial y Plan de Commits

1. **Identificar el ticket (`BU-XX`):**
   Lee la sección correspondiente en [`docs/SPRINT_2_BACKLOG.md`](../../../docs/SPRINT_2_BACKLOG.md) y verifica en [`docs/CONTRIBUTING.md`](../../../docs/CONTRIBUTING.md):
   - Nombre exacto y obligatorio de la rama (ej. `feature/BU-40-vista-servicios`).
   - Archivos que el integrante tiene permitido tocar (propiedad de módulos).
   - Criterios de aceptación (`DoD`).
2. **Verificar conexión con MCP de Figma y Context7:**
   - Para tickets visuales (`BU-30`, `BU-37` a `BU-42`), consulta el nodo de Figma asignado (`fileKey: "WyiAKBJf4UGLhLU2lV3iOh"`, ver tabla exacta de `nodeId` en [`bu-ui-brandboard/SKILL.md`](../bu-ui-brandboard/SKILL.md)) usando `get_design_context`, `get_screenshot` o `use_figma` (solo lectura). Si el MCP de Figma no aparece o pide sesión, **detente y ayuda a autenticarlo** antes de codear.
   - Usa **Context7 MCP** cuando necesites verificar sintaxis actualizada de React 19, Vite 6, Tailwind CSS v4 o React Router DOM v7.
3. **Plan Mode y Entrevista Inversa (antes de codear):**
   - Si algún requisito, detalle visual o comportamiento tiene ambigüedades, haz preguntas breves de aclaración al programador antes de escribir código.
   - Al cambiar de ticket o funcionalidad, recomienda iniciar un chat nuevo o usar `/compact`.
4. **Verificar rama local:**
   Indica al usuario (o verifica con `git status` / `git branch --show-current`) que esté sobre su rama partiendo de `develop` actualizado:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b <rama-oficial-del-catalogo>
   ```
   *Nota para el agente:* La IA **no** modifica Jira; solo déjale un recordatorio breve al programador por si aún no ha pasado manualmente su ticket a **`En curso`** en Jira.
5. **Presentar el Plan de Commits Atómicos (antes de programar):**
   Diseña una secuencia de **4 a 8 commits pequeños** (40–100 líneas por commit, nunca un commit monolítico de 300+ líneas), separando la tarea en subcomponentes o pasos verificables. Todos los mensajes de commit van en **español** (`tipo(BU-XX): descripción en minúsculas`). Muestra la tabla al usuario:

   | # | Alcance del paso | Archivos | Mensaje de commit propuesto |
   | :--- | :--- | :--- | :--- |
   | 1 | ... | `...` | `feat(BU-XX): ...` |
   | 2 | ... | `...` | `feat(BU-XX): ...` |

---

## Fase 2: Ejecución Iterativa (1 Commit a la Vez)

Por cada commit `#N` del plan:

1. **Escribe únicamente el código correspondiente al Commit `#N`.**
   - **Código en inglés, UI y comentarios en español:** nombres de archivos, componentes, funciones, variables, props y tokens CSS deben ir en **inglés**; textos visibles de la interfaz y comentarios del código pueden ir en **español**.
   - Reutiliza `src/data/institutionalData.js` para los textos oficiales del banco.
   - Reutiliza `src/components/ui/Button.jsx` y los tokens `@theme` del BrandBoard (`#085F63`, `#054447`, `#49BEB7`, `Montserrat Alternates`).
2. **NO ejecutes `git commit` tú mismo.** Detente tras guardar los archivos de ese paso.
3. **Entrega al usuario el bloque de validación y commit:**
   - **Qué probar:** qué ruta abrir en `http://localhost:5173` y qué verificar en Desktop (`1440px`), Tablet (`768px`) y Móvil (`390px`).
   - **Comandos para que el usuario haga el commit:**
     ```bash
     git add <lista-exacta-de-archivos-del-paso>
     git commit -m "tipo(BU-XX): descripción en minúsculas"
     ```
4. **Espera la confirmación del usuario** (*"listo, sigue con el commit N+1"*) antes de programar el siguiente paso.

---

## Fase 3: Cierre del Ticket, Pull Request y Traspaso en Jira

Cuando el usuario confirme que completó el último commit del plan:

1. **Verificación previa al push:**
   Indica al usuario ejecutar:
   ```bash
   git pull origin develop
   npm run build
   git push -u origin <rama-oficial-del-catalogo>
   ```
2. **Plantilla del Pull Request lista para copiar (SIEMPRE en bloques de código Markdown):**
   Entrégale al programador tanto el **Título** como el **Cuerpo** del PR encerrados dentro de bloques de código (```` ```text ```` y ```` ```markdown ````) para que pueda copiarlos con un solo clic y pegarlos directo en GitHub con su formato Markdown intacto, apuntando a **`base: develop`** (nunca a `main`):
   - **Título del PR (entregar en bloque copiable):**
     ```text
     [BU-XX] <Título formal del ticket en Jira>
     ```
   - **Cuerpo del PR (entregar en bloque `markdown` copiable con los datos reales de lo que se programó):**
     ```markdown
     ### 1. Resumen de cambios
     - ...

     ### 2. Archivos creados / modificados
     - `...`

     ### 3. Evidencia de pruebas y responsive
     - [x] `npm run build` compila sin errores.
     - [x] Verificado en Móvil (`390px`), Tableta (`768px`) y Escritorio (`1440px`) sin scroll horizontal.
     ```
3. **Recordatorio del Protocolo Jira (QA Flow):**
   Recuérdale al desarrollador:
   - **NO cambiar el estado del ticket a "Listo"**.
   - Pegar el enlace del Pull Request en un comentario del ticket `BU-XX` en Jira.
   - Cambiar **"Persona asignada"** transfiriendo el ticket a **`Jeiker Morales`** para revisión QA.
