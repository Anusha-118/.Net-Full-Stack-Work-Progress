import { AbstractControl, ValidationErrors } from '@angular/forms';

export function passwordStrengthValidator(
  control: AbstractControl
): ValidationErrors | null {

  const password = control.value;

  if (!password) {
    return null;
  }

  const errors: string[] = [];

  if (!/[A-Z]/.test(password)) {
    errors.push('uppercase');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('lowercase');
  }

  if (!/[0-9]/.test(password)) {
    errors.push('number');
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('specialCharacter');
  }

  if (/\s/.test(password)) {
    errors.push('whitespace');
  }

  return errors.length > 0
    ? { weakPassword: errors }
    : null;
}
