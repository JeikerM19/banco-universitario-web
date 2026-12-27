const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const ID_NUMBER_REGEX = /^(?:[VEve]-?)?\d{6,9}$/

/**
 * Valida en cliente los 4 campos del formulario de contacto (sin llamadas HTTP).
 * Retorna un objeto con los mensajes de error por campo.
 */
export function validateContactForm(values) {
  const errors = {}
  const fullName = values.fullName.trim()
  const idNumber = values.idNumber.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (!fullName) {
    errors.fullName = 'Ingresa tu nombre completo.'
  } else if (fullName.length < 3) {
    errors.fullName = 'El nombre debe tener al menos 3 caracteres.'
  }

  if (!idNumber) {
    errors.idNumber = 'Ingresa tu cédula de identidad.'
  } else if (!ID_NUMBER_REGEX.test(idNumber)) {
    errors.idNumber = 'Usa un formato válido (ej. V-12345678).'
  }

  if (!email) {
    errors.email = 'Ingresa tu correo electrónico.'
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }

  if (!message) {
    errors.message = 'Escribe tu consulta o requerimiento.'
  } else if (message.length < 10) {
    errors.message = 'Describe tu consulta en al menos 10 caracteres.'
  }

  return errors
}
