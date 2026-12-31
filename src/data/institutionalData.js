export const BANK_INFO = {
  name: 'Banco Universitario',
  yearsInMarket: 5,
  tagline: 'Finanzas ágiles para tu vida universitaria.',
  footerTagline:
    'Soluciones financieras ágiles y eficientes para estudiantes universitarios.',
  mission:
    'Somos una confiable institución financiera comprometida con los estudiantes universitarios, brindando soluciones financieras ágiles y eficientes. Nuestra misión es facilitar la gestión de sus recursos y contribuir al crecimiento económico y personal de nuestros clientes.',
  vision:
    'Queremos ser la principal opción financiera para estudiantes universitarios en el país. Deseamos ser reconocidos por nuestros servicios innovadores, la calidad de atención al cliente y nuestro compromiso con la educación y el desarrollo social.',
  securityNotice:
    'Banco Universitario nunca te solicitará tu contraseña por llamada, correo o mensajería. Ingresa solo desde la dirección oficial.',
  contactSecurityNotice:
    'Atención Segura: Ningún asesor o canal oficial te solicitará tu clave de internet, token o coordenadas para gestionar tus solicitudes.',
  legal: {
    copyright: '© 2026 Banco Universitario. Todos los derechos reservados.',
    regulator: 'RIF: G-20000000-0 | Supervisado por SUDEBAN',
  },
}

export const INSTITUTIONAL_METRICS = [
  { value: '0 %', label: 'de comisión en transferencias entre estudiantes' },
  { value: '24 h', label: 'para depósitos y pago de matrícula' },
  { value: '5 años', label: 'en el mercado al servicio de los estudiantes' },
]

export const OBJECTIVES = [
  {
    id: '01',
    text: 'Brindar a los estudiantes universitarios un servicio eficiente y de calidad en la gestión de sus recursos financieros, a través de nuestros canales digitales y nuestros puntos de atención presencial.',
  },
  {
    id: '02',
    text: 'Fomentar el uso de nuestras plataformas digitales para hacer transferencias entre estudiantes sin comisión, depósitos y retiros en efectivo, ofreciendo herramientas tecnológicas fáciles y seguras.',
  },
  {
    id: '03',
    text: 'Promover la educación financiera de los estudiantes universitarios, a través de charlas, talleres y capacitaciones sobre temas como el ahorro, la inversión y el uso responsable del crédito.',
  },
  {
    id: '04',
    text: 'Establecer alianzas estratégicas con universidades y empresas para ofrecer beneficios exclusivos a nuestros clientes, tales como descuentos en matrículas, becas, prácticas laborales, entre otros.',
  },
  {
    id: '05',
    text: 'Mantener una cultura de innovación y mejora continua en nuestros procesos, productos y servicios, para estar siempre a la vanguardia de las necesidades de nuestros clientes y del mercado.',
  },
]

export const SERVICES = [
  {
    id: 'transferencias',
    title: 'Transferencias entre estudiantes sin comisión',
    shortTitle: 'Transferencias',
    summary:
      'Transfiere dinero entre estudiantes universitarios sin costo alguno, de manera rápida, segura y eficiente.',
    description:
      'El Banco Universitario ofrece un servicio de transferencias entre estudiantes sin costo alguno, con el objetivo de facilitar el intercambio de dinero entre los estudiantes universitarios. Este servicio permite transferir dinero de manera rápida, segura y eficiente, lo que permite a los estudiantes contar con una alternativa más para realizar sus pagos y transacciones.',
    channel: 'online',
    channelLabel: 'En línea',
    highlight: 'Sin comisión · En línea',
    ctaRoute: '/login',
    featured: true,
  },
  {
    id: 'matricula',
    title: 'Pago de matrícula estudiantil',
    shortTitle: 'Pago de matrícula',
    summary:
      'Paga tu matrícula estudiantil en línea de manera rápida y sencilla, disponible las 24 horas del día.',
    description:
      'El Banco Universitario también ofrece un servicio de pago de matrícula estudiantil, que permite a los estudiantes universitarios pagar sus matrículas de manera rápida y sencilla. Este servicio se realiza en línea y está disponible las 24 horas del día, lo que permite a los estudiantes realizar sus pagos en cualquier momento que lo necesiten.',
    channel: 'online',
    channelLabel: 'En línea',
    highlight: 'En línea · 24 horas',
    ctaRoute: '/login',
    featured: false,
  },
  {
    id: 'depositos',
    title: 'Depósitos en efectivo',
    shortTitle: 'Depósitos',
    summary:
      'Realiza depósitos en efectivo de forma sencilla y cómoda en cualquiera de nuestras sucursales, las 24 horas, los 7 días de la semana.',
    description:
      'El Banco Universitario permite a los estudiantes realizar depósitos en efectivo de manera sencilla y cómoda en cualquiera de sus sucursales. Este servicio está disponible las 24 horas del día, los 7 días de la semana, lo que permite a los estudiantes realizar sus depósitos en cualquier momento que lo necesiten.',
    channel: 'branch',
    channelLabel: 'En sucursal',
    highlight: 'En sucursal · 24/7',
    ctaRoute: '/contacto',
    featured: false,
  },
  {
    id: 'retiros',
    title: 'Retiros en efectivo',
    shortTitle: 'Retiros',
    summary:
      'Realiza retiros en efectivo de manera rápida y segura en cualquiera de nuestras sucursales, con la tranquilidad de tener tus fondos protegidos.',
    description:
      'El Banco Universitario también permite a los estudiantes realizar retiros en efectivo de manera rápida y segura. Los estudiantes pueden realizar retiros en cualquiera de las sucursales del banco, con la tranquilidad de que sus fondos están seguros y protegidos.',
    channel: 'branch',
    channelLabel: 'En sucursal',
    highlight: 'En sucursal',
    ctaRoute: '/contacto',
    featured: false,
  },
  {
    id: 'becas',
    title: 'Cobro de becas estudiantiles',
    shortTitle: 'Cobro de becas',
    summary:
      'Cobra tus becas estudiantiles de manera sencilla, eficiente y segura en cualquiera de nuestras sucursales.',
    description:
      'El Banco Universitario también permite a los estudiantes universitarios cobrar sus becas estudiantiles de manera sencilla y eficiente. Este servicio está disponible en cualquiera de las sucursales del banco, lo que permite a los estudiantes acceder a sus fondos de manera rápida y segura.',
    channel: 'branch',
    channelLabel: 'En sucursal',
    highlight: 'En sucursal',
    ctaRoute: '/contacto',
    featured: false,
  },
]

export const CONTACT_INFO = {
  address: 'Av. Universidad, Edificio Banco Universitario, piso 12, Caracas, Venezuela',
  phone: '+58 212-555-5555',
  phoneNote: 'Atención de lunes a viernes: 8:00 AM a 4:30 PM',
  fax: '+58 212-555-5556',
  faxNote: 'Recepción formal de recaudos institucionales',
  email: 'info@bancouniversitario.com.ve',
  emailNote: 'Tiempo de respuesta promedio: 24 horas hábiles',
  schedule: 'Lun – Vie · 8:00–16:30',
  socials: [
    { name: 'Facebook', handle: '@bancouniversitariove', url: 'https://facebook.com/bancouniversitariove' },
    { name: 'Instagram', handle: '@bancouniversitariove', url: 'https://instagram.com/bancouniversitariove' },
    { name: 'Twitter', handle: '@bancouniversitariove', url: 'https://twitter.com/bancouniversitariove' },
  ],
}

export const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' },
]

export const BANKING_LINKS = {
  login: '/login',
  register: '/registro',
  forgotPassword: '/recuperar-contrasena',
}
