# Banco Universitario — Plataforma Web

Plataforma web oficial del **Banco Universitario**, desarrollada como proyecto de la asignatura **Laboratorio II (7832)** del Decanato de Ciencias y Tecnología de la **Universidad Centroccidental Lisandro Alvarado (UCLA)**.

## Componentes del Proyecto

1. **Sitio Web Institucional (Parcial II — Estático y Responsive):**
   Portal informativo adaptable a teléfonos, tabletas y escritorio que presenta la identidad corporativa del banco (misión, visión y objetivos), el catálogo de servicios financieros, los canales de contacto y los accesos hacia la banca en línea.
2. **Banca en Línea (Parcial III — Dinámica con API REST):**
   Aplicación web de escritorio conectada a la API REST del Banco Universitario para autenticación con JWT, consulta de saldo y movimientos, transferencias internas entre estudiantes, emisión de comprobantes, gestión de contactos frecuentes (CRUD) y cambio de contraseña.

## Stack Tecnológico

- **Frontend:** React + Vite (JavaScript)
- **Estilos:** Tailwind CSS
- **Enrutamiento:** React Router DOM
- **Estado y API:** Context API · Axios *(Parcial III)*
- **Comprobantes:** jsPDF + Web Share API *(Parcial III)*
- **Contenerización:** Docker & Docker Compose
- **Despliegue:** Vercel
- **Gestión y Diseño:** Jira · Figma · Git / GitHub

## Flujo de Trabajo en Git

- **`main`:** rama estable de producción / entregas.
- **`develop`:** rama de integración del sprint activo.
- **Ramas de trabajo:** cada ticket sale desde `develop` con el formato `feature/bu-XX-descripcion-corta` (o `chore/...`, `fix/...`) y se integra mediante **Pull Request** revisado y aprobado.

```bash
# Crear rama para un ticket desde develop
git checkout develop
git pull origin develop
git checkout -b feature/bu-30-brandboard-tokens
```

## Equipo de Desarrollo

- **Jeiker Morales** — Líder de Sprint / Frontend & DevOps
- **Fernando Hernández** — Frontend
- **Gustavo Álvarez** — Frontend
- **Edwuar Pacheco** — Frontend
- **Nickoll Pérez** — Frontend & QA

---

**Docente:** Ing. Jorge Chiquín · **UCLA — DCyT · Semestre VII**
