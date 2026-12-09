import { computed, reactive, ref } from 'vue'
import { EMAIL_PATTERN } from './useLoginForm'

/** The backend's rule for new passwords (`NewPassword` in raabta-ai-backend). */
export const MIN_PASSWORD_LENGTH = 8

export function useSignupForm() {
  const form = reactive({ name: '', email: '', password: '' })
  const showPassword = ref(false)
  const submitted = ref(false)

  const errors = computed(() => ({
    name: form.name ? '' : 'Enter your name.',
    email: !form.email
      ? 'Enter your email.'
      : !EMAIL_PATTERN.test(form.email)
        ? 'Enter a valid email address.'
        : '',
    password:
      form.password.length >= MIN_PASSWORD_LENGTH
        ? ''
        : `Use at least ${MIN_PASSWORD_LENGTH} characters.`,
  }))

  const isValid = computed(() => Object.values(errors.value).every((message) => !message))

  function togglePassword() {
    showPassword.value = !showPassword.value
  }

  /** Marks the form as submitted (reveals errors) and reports whether it can be sent. */
  function validate() {
    submitted.value = true
    return isValid.value
  }

  return { form, errors, isValid, submitted, showPassword, togglePassword, validate }
}
