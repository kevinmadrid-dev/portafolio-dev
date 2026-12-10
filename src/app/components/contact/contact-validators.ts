import { AbstractControl, ValidationErrors, Validators } from "@angular/forms"

const DOMAIN_WITH_EXTENSION = /@[^\s@]+\.[^\s@.]+$/

export const notBlank = (control: AbstractControl<string>): ValidationErrors | null =>
  control.value.trim() ? null : { required: true }

export const emailAddress = (control: AbstractControl<string>): ValidationErrors | null => {
  if (!control.value) {
    return null
  }
  const hasDomainExtension = DOMAIN_WITH_EXTENSION.test(control.value)
  return hasDomainExtension && Validators.email(control) === null ? null : { email: true }
}
