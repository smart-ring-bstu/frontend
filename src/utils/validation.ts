export const MAX_NAME_LENGTH = 100
export const MAX_EMAIL_LENGTH = 254
export const MAX_PHONE_LENGTH = 40
export const MIN_PASSWORD_LENGTH = 15
export const MAX_PASSWORD_LENGTH = 128

// Keep in sync with InputRules.java.
const emailAtom = "[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+"
const domainLabel = '[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?'
const emailFormat = new RegExp(
  `^(?=[^@]{1,64}@)${emailAtom}(?:\\.${emailAtom})*@${domainLabel}(?:\\.${domainLabel})+$`,
)
const phoneFormat = /^(?=(?:[^0-9]*[0-9]){7,15}[^0-9]*$)\+?(?:[0-9]|\([0-9]+\))(?:[0-9. \u00a0\u202f-]|\([0-9]+\))*(?<![. \u00a0\u202f-])$/

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

export function validateEmail(value: string) {
  const email = value.trim()
  if (!email) return 'Введите email'
  if (email.length > MAX_EMAIL_LENGTH) return `Email — не длиннее ${MAX_EMAIL_LENGTH} символов`
  if (!emailFormat.test(email)) return 'Некорректный email'
}

export function validatePhone(value: string) {
  const phone = value.trim()
  if (!phone) return 'Введите номер телефона'
  if (phone.length > MAX_PHONE_LENGTH) return `Номер телефона — не длиннее ${MAX_PHONE_LENGTH} символов`
  if (!phoneFormat.test(phone)) return 'Некорректный номер телефона'
}

export function validatePassword(password: string, minimum = 0) {
  if (!password.trim()) return 'Введите пароль'
  if (password.length > MAX_PASSWORD_LENGTH) return `Пароль — не длиннее ${MAX_PASSWORD_LENGTH} символов`
  if (password.length < minimum) return `Пароль — не короче ${minimum} символов`
}
