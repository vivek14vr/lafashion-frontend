export function focusFirstInvalidField(form: HTMLFormElement): boolean {
  const firstInvalidField = form.querySelector<HTMLElement>(':invalid')
  if (!firstInvalidField) return false

  firstInvalidField.focus({ preventScroll: false })
  return true
}
