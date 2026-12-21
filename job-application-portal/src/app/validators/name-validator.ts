import { AbstractControl, ValidationErrors } from '@angular/forms';

export function nameValidator(
  control: AbstractControl
): ValidationErrors | null {

  const name = control.value;

  if (!name) {
    return null;
  }

  const namePattern = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;

  return namePattern.test(name.trim())
    ? null
    : { invalidName: true };
}
