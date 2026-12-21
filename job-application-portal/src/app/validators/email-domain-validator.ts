import { AbstractControl, ValidationErrors } from '@angular/forms';

export function emailDomainValidator(
  control: AbstractControl
): ValidationErrors | null {

  const email = control.value;

  if (!email) {
    return null;
  }

  const allowedDomains = [
    'gmail.com',
    'outlook.com',
    'yahoo.com'
  ];

  const domain = email.split('@')[1];

  return allowedDomains.includes(domain)
    ? null
    : { invalidEmailDomain: true };
}
