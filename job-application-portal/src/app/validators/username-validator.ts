import { AbstractControl, ValidationErrors } from '@angular/forms';

export function usernameValidator(
  control: AbstractControl
): ValidationErrors | null {

  const username = control.value;

  if (!username) {
    return null;
  }

  const usernamePattern = /^[A-Za-z][A-Za-z0-9_]*$/;

  return usernamePattern.test(username)
    ? null
    : { invalidUsername: true };
}
