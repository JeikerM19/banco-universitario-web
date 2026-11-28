# Laboratorio II — Primera Entrega (Alcance, Requisitos y Stack)

**Universidad Centroccidental Lisandro Alvarado (UCLA)**  
**Decanato de Ciencias y Tecnología**  
**Barquisimeto, noviembre 2026**

**Autores:**
- Fernando Hernández — C.I: 30.325.234
- Gustavo Álvarez — C.I: 30.396.056
- Nickoll Pérez — C.I: 30.803.393
- Edwuar Pacheco — C.I: 31.271.481
- Jeiker Morales — C.I: 31.533.895

**Docente:** Jorge Chiquín

---

## Descripción General

El **Banco Universitario**, institución con una trayectoria de 5 años prestando servicios financieros a la comunidad estudiantil a través de sucursales físicas y cajeros automáticos, emprende su evolución hacia la banca electrónica mediante el desarrollo de su plataforma web integral. La arquitectura de la solución se compone de dos componentes principales:

- **Sitio Web Institucional (Estático):** el portal principal del banco en internet, de carácter informativo diseñado para exhibir la identidad corporativa de la institución (misión, visión, objetivos del banco), el catálogo de servicios financieros ofrecidos por la institución y los canales de contacto. Este sitio cuenta con un diseño totalmente adaptable (*responsive*) para teléfonos y tabletas, e incluye los enlaces de acceso y registro hacia la banca en línea.
- **Banca en Línea (Dinámica):** el núcleo transaccional de la plataforma web. Permite a los usuarios gestionar sus credenciales (registro, inicio de sesión, recuperación y cambio de contraseña) y acceder a su información financiera. Una vez autenticado, el usuario puede consultar saldo y movimientos, realizar transferencias internas entre estudiantes, descargar o compartir comprobante de transferencia realizada y administrar un CRUD completo de contactos frecuentes. Este componente opera mediante el consumo asíncrono de los servicios web provistos por una API REST externa.

### Objetivos del Proyecto

- **Objetivo General:** desarrollar la interfaz de usuario web (frontend) para el portal institucional y la plataforma de banca en línea del Banco Universitario, garantizando una experiencia de usuario intuitiva, segura y funcional que permita la digitalización de los servicios financieros estudiantiles mediante el consumo de la API REST provista por la institución.
- **Objetivos Específicos:**
  - Diseñar e implementar un sitio web institucional estático, moderno y *responsive* para teléfonos y tabletas, que refleje fielmente la identidad corporativa, servicios, misión, visión, objetivos del banco y la información de contacto.
  - Construir los módulos de autenticación de usuarios (registro, inicio de sesión, recuperación y cambio de contraseña) dentro de la interfaz de la banca en línea.
  - Integrar los servicios web de la API REST externa para la consulta de saldos y movimientos financieros, así como la ejecución de transferencias entre estudiantes.
  - Desarrollar las interfaces gráficas necesarias para la gestión de contactos frecuentes (CRUD) y para la descarga y compartición de comprobantes digitales de transferencias.
  - Proteger las secciones privadas de la banca en línea mediante autenticación con token JWT, de modo que solo los usuarios autenticados accedan a su información financiera.

### Inclusiones Operativas — Límites Funcionales

La implementación bajo la responsabilidad del equipo de desarrollo frontend abarca las siguientes dimensiones:

- **Desarrollo de Portal Institucional:** maquetación de páginas estáticas informativas (inicio, servicios, misión, visión, objetivos del banco y contacto) con diseño adaptable a móviles y tabletas.
- **Desarrollo de Interfaces de Banca en Línea (Desktop):** creación de las vistas para el flujo de autenticación, ver saldos y movimientos, ejecución de transferencias, descargar/compartir comprobante de transferencia realizada, cambio de contraseña y gestión de contactos frecuentes.
- **Integración API REST:** conexión de los formularios y componentes dinámicos de la banca en línea con los endpoints oficiales provistos por el backend del banco.

### Fronteras Técnicas

El proyecto se define bajo los siguientes parámetros tecnológicos y de arquitectura:

- **Naturaleza del proyecto:** desarrollo exclusivo de interfaces de usuario y lógica de presentación (Frontend).
- **Arquitectura de integración:** consumo estricto de servicios RESTful mediante la documentación y colección de la API proporcionada por la institución bancaria.
- **Persistencia de datos:** la gestión de bases de datos, almacenamiento de registros y persistencia de información es manejada íntegramente por el backend externo, quedando fuera de la responsabilidad del equipo de desarrollo web.

### Supuestos y Dependencias

- **Supuestos:**
  - La API REST y su documentación oficial son suministradas en su totalidad por el banco.
  - Los servicios privados de la API emplean autenticación mediante token JWT y los listados devueltos se encuentran paginados.
  - La API no incluye un servicio específico para la generación de comprobantes, por lo que estos se generarán directamente en el frontend.
  - La institución suministra la información institucional y la identidad visual corporativa (nombre, logo y colores).
- **Dependencias:**
  - Disponibilidad operativa de la API REST y definición de su modalidad de entrega (URL pública de acceso o instrucciones para su ejecución en entorno local).

### Exclusiones (Límites de Responsabilidad)

Quedan explícitamente fuera del alcance del presente proyecto:

- **Desarrollo de Backend y Bases de Datos:** no se desarrollará lógica de servidor, controladores, pasarelas de pago ni esquemas de bases de datos propias.
- **Modificación de Endpoints:** no se contempla la creación, alteración o depuración de los servicios de la API REST ni de la colección entregada por el banco.
- **Aplicación Móvil Nativa:** el proyecto se circunscribe exclusivamente al ámbito web, excluyendo el desarrollo de las aplicaciones nativas para iOS o Android.
- **Soporte *Responsive* en la Banca en Línea:** de acuerdo con las pautas oficiales del proyecto, la banca en línea no requerirá diseño adaptativo para móviles o tabletas, enfocándose exclusivamente en la optimización para equipos de escritorio.
- **Operaciones Bancarias Externas:** se excluye cualquier tipo de pago, recarga o transferencia dirigida a instituciones bancarias externas (restringido únicamente a transacciones dentro de la red del Banco Universitario).
- **Servicios Presenciales en la Banca en Línea:** se aclara que los servicios operativos presenciales (depósitos en efectivo, retiros en efectivo, cobro de becas y pago de matrícula estudiantil) no forman parte de los endpoints de la API de la banca en línea; por lo tanto, se muestran de forma estrictamente informativa en el sitio web institucional.

---

## Requisitos Funcionales (RF)

| Código | Módulo | Descripción del Requisito |
| :--- | :--- | :--- |
| RF-INS-01 | Sitio Institucional | Información institucional (misión, visión y objetivos) |
| RF-INS-02 | Sitio Institucional | Catálogo de servicios del banco |
| RF-INS-03 | Sitio Institucional | Información de contacto |
| RF-INS-04 | Sitio Institucional | Enlaces de acceso y registro a la banca en línea |
| RF-INS-05 | Sitio Institucional | Diseño responsive para teléfonos y tabletas |
| RF-AUTH-01 | Autenticación | Registro de usuarios |
| RF-AUTH-02 | Autenticación | Inicio de sesión con token JWT |
| RF-AUTH-03 | Autenticación | Solicitud de recuperación de contraseña |
| RF-AUTH-04 | Autenticación | Restablecimiento de contraseña con código de verificación |
| RF-AUTH-05 | Autenticación | Consulta del perfil del usuario |
| RF-AUTH-06 | Autenticación | Cambio de contraseña |
| RF-AUTH-07 | Autenticación | Cierre de sesión y eliminación del token de autenticación |
| RF-OPS-01 | Operaciones | Consulta de saldo |
| RF-OPS-02 | Operaciones | Listado paginado de movimientos |
| RF-OPS-03 | Operaciones | Filtro de movimientos por crédito o débito |
| RF-OPS-04 | Operaciones | Validación de la cuenta destino |
| RF-OPS-05 | Operaciones | Transferencias internas entre estudiantes |
| RF-OPS-06 | Operaciones | Descarga y compartición del comprobante de transferencia |
| RF-OPS-07 | Operaciones | Consulta del detalle de un movimiento |
| RF-OPS-08 | Operaciones | Selección de un contacto frecuente como destino de la transferencia |
| RF-CONT-01 | Contactos Frecuentes | Registro de contactos frecuentes |
| RF-CONT-02 | Contactos Frecuentes | Listado paginado de contactos |
| RF-CONT-03 | Contactos Frecuentes | Búsqueda de contactos por alias |
| RF-CONT-04 | Contactos Frecuentes | Consulta de un contacto |
| RF-CONT-05 | Contactos Frecuentes | Edición de un contacto |
| RF-CONT-06 | Contactos Frecuentes | Eliminación de un contacto |

## Requisitos No Funcionales (RNF)

| Código | Atributo | Descripción del Requisito |
| :--- | :--- | :--- |
| RNF-01 | Compatibilidad | Soporte de navegadores modernos |
| RNF-02 | Identidad visual | Consistencia visual con el BrandBoard |
| RNF-03 | Seguridad | Autenticación y gestión de sesión mediante token JWT |
| RNF-04 | Rendimiento | Paginación mediante cabeceras HTTP |
| RNF-05 | Trazabilidad | Control de versiones en Git y GitHub |
| RNF-06 | Arquitectura | Sitio institucional estático, sin consumo de servicios web de la API |
| RNF-07 | Plataforma | Banca en línea optimizada para escritorio |
| RNF-08 | Seguridad | Acceso a las secciones privadas de la banca restringido a usuarios autenticados |

---

## Justificación del Stack Tecnológico

### Framework Frontend: React con Vite (JavaScript)

Se seleccionó React frente a Angular y Vue por su curva de aprendizaje moderada. Se apoya en JavaScript y en componentes reutilizables, sin exigir una sintaxis de plantillas propia ni un ecosistema cerrado, lo cual se ajusta al tiempo disponible y al conocimiento actual del equipo. En una aplicación de página única (SPA), React actualiza solo los componentes cuyo estado cambia, lo que permite una navegación fluida entre las vistas de la banca en línea sin recargar la página. Se utilizará Vite por su arranque rápido y configuración sencilla. Finalmente, React cuenta con amplia adopción en el desarrollo profesional, por lo que su uso aporta experiencia aprovechable en el portafolio de los integrantes, en línea con el perfil de Junior Frontend Developer que plantea la asignatura.

### Framework CSS / UI: Tailwind CSS

Se eligió Tailwind CSS frente a frameworks de componentes prediseñados como Bootstrap, Material UI o Foundation, porque el diseño se elaborará de forma personalizada en Figma, respetando el logo y los colores del Banco Universitario. Sus clases de utilidad permiten trasladar con precisión las medidas, colores y tipografías del prototipo sin sobrescribir estilos predefinidos, y sus prefijos de tamaño (sm, md, lg) facilitan cumplir el requisito de responsive del sitio institucional en teléfonos, tabletas y computadoras.

Dado que Tailwind no incluye componentes prediseñados, las tablas, modales y formularios se construirán a medida a partir del diseño de Figma, un esfuerzo que se asume porque la identidad visual (RNF-02) y el responsive del sitio institucional (RF-INS-05) exigen un diseño propio.

### Otras Herramientas

- **Figma:** Para el diseño y prototipado visual colaborativo del sitio institucional y la banca en línea.
- **Jira:** Para la gestión ágil (Scrum), la organización del backlog y la asignación de tareas del equipo.
- **Git/GitHub:** Para el control de versiones del código fuente (requerido para Parcial II y III), el trabajo colaborativo por ramas y la conservación del proyecto como portafolio.
- **React Router DOM:** Para organizar las rutas del sitio institucional y de la banca en línea, proteger las secciones privadas (RNF-08) y enlazar el sitio institucional con el acceso y registro de la banca (RF-INS-04).
- **Context API:** Para centralizar la sesión del usuario y el token JWT sin librerías adicionales.
- **Axios:** Para consumir la API REST del banco. Un interceptor incorpora el token JWT en cada solicitud a los servicios privados (RNF-03) y controla de forma global las respuestas 401, redirigiendo al inicio de sesión cuando la sesión no es válida.
- **jsPDF y Web Share API:** Para generar, descargar y compartir el comprobante de transferencia (RF-OPS-06) en el navegador, ya que la API no ofrece un servicio para ello; se construye con los datos del detalle del movimiento (RF-OPS-07).
- **Node.js y npm:** Para el entorno de ejecución y la administración de las dependencias del proyecto.
- **Postman:** Para probar los servicios web de la API suministrada por el banco antes de integrarlos en la aplicación.
- **Docker:** Para empaquetar el frontend en un contenedor y que los cinco integrantes y el profesor ejecuten la aplicación en un entorno idéntico, sin depender de la versión de Node.js instalada en cada equipo, en línea con la contenerización de la asignatura.
- **Vercel:** Para publicar el frontend a partir del repositorio de GitHub, con despliegue automático ante cada cambio, sujeto a la forma en que el banco entregue la API.

La selección priorizó los tres criterios de la guía: tiempo disponible, conocimientos del equipo y aprovechamiento como portafolio. Por ello se optó por un stack reducido, con JavaScript, sin capas adicionales de tipado ni de caché de datos, que resulta viable para el desarrollo del sitio institucional (Parcial II) y de la banca en línea (Parcial III).

---

## Prototipo Visual (Figma)

El prototipo visual e interactivo del portal institucional (versiones escritorio y móvil) y de la banca en línea (escritorio), se encuentra disponible en los siguientes enlaces de Figma:

- **Prototipo interactivo 1 — Sitio Web Institucional (Escritorio) y Banca en Línea:**  
  https://www.figma.com/proto/WyiAKBJf4UGLhLU2lV3iOh/Banco-Universitario---Prototipos-UI?page-id=72%3A2&node-id=1281-3478&starting-point-node-id=1281%3A3478&scaling=scale-down-width
- **Prototipo interactivo 2 — Sitio Web Institucional (Móvil) y Banca en Línea:**  
  https://www.figma.com/proto/WyiAKBJf4UGLhLU2lV3iOh/Banco-Universitario---Prototipos-UI?page-id=72%3A2&node-id=1281-3831&starting-point-node-id=1281%3A3831&scaling=scale-down-width

*Nota:* Ambos recorridos interactivos permiten navegar de forma continua desde el sitio institucional hacia el inicio de sesión, registro, recuperación de contraseña y todos los módulos privados de la banca en línea, así como retornar a la vista institucional de origen.
