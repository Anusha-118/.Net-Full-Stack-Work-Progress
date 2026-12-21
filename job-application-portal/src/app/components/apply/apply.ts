
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  FormArray,
  Validators
} from '@angular/forms';

import { nameValidator } from '../../validators/name-validator';
import { emailDomainValidator } from '../../validators/email-domain-validator';
import { passwordStrengthValidator } from '../../validators/password-strength-validator';
import { passwordMatchValidator } from '../../validators/password-match-validator';
import { minimumAgeValidator } from '../../validators/minimum-age-validator';
import { usernameValidator } from '../../validators/username-validator';

import { Application } from '../../services/application';

@Component({
  selector: 'app-apply',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './apply.html',
  styleUrl: './apply.css'
})
export class Apply {

  applicationForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private applicationService: Application
  ) {

    this.applicationForm = this.fb.group({

      personalInformation: this.fb.group({
        fullName: ['', [Validators.required, Validators.minLength(3), nameValidator]],
        email: ['', [Validators.required, Validators.email, emailDomainValidator]],
        phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
        dateOfBirth: ['', [Validators.required, minimumAgeValidator(18)]],
        gender: ['', Validators.required],
        address: ['', [Validators.required, Validators.minLength(10)]],
        city: ['', Validators.required],
        pinCode: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]]
      }),

      educationalInformation: this.fb.group({
        qualification: ['', Validators.required],
        specialization: ['', Validators.required],
        college: ['', Validators.required],
        graduationYear: ['', [
          Validators.required,
          Validators.max(new Date().getFullYear())
        ]],
        percentage: ['', [
          Validators.required,
          Validators.min(0),
          Validators.max(100)
        ]]
      }),

      professionalInformation: this.fb.group({
        jobRole: ['', Validators.required],
        experienceType: ['Fresher', Validators.required],
        yearsOfExperience: [''],
        previousCompany: [''],
        expectedSalary: ['', [Validators.required, Validators.min(15000)]],
        preferredLocation: ['', Validators.required],
        noticePeriod: ['']
      }),

      accountInformation: this.fb.group({
        username: ['', [Validators.required, Validators.minLength(5), usernameValidator]],
        password: ['', [Validators.required, Validators.minLength(6), passwordStrengthValidator]],
        confirmPassword: ['', Validators.required],
        terms: [false, Validators.requiredTrue]
      }, { validators: passwordMatchValidator }),

      skills: this.fb.array([]),
      projects: this.fb.array([])

    });

    this.applicationForm.get('professionalInformation.experienceType')
      ?.valueChanges.subscribe(value => {

        const professional = this.applicationForm.get('professionalInformation');

        const years = professional?.get('yearsOfExperience');
        const company = professional?.get('previousCompany');
        const notice = professional?.get('noticePeriod');

        if (value === 'Experienced') {
          years?.setValidators([Validators.required, Validators.min(1)]);
          company?.setValidators(Validators.required);
          notice?.setValidators(Validators.required);
        } else {
          years?.clearValidators();
          company?.clearValidators();
          notice?.clearValidators();

          years?.reset();
          company?.reset();
          notice?.reset();
        }

        years?.updateValueAndValidity();
        company?.updateValueAndValidity();
        notice?.updateValueAndValidity();
      });
  }

  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  addSkill(): void {
    if (this.skills.length >= 10) {
      alert('Maximum 10 skills are allowed.');
      return;
    }

    this.skills.push(this.fb.group({
      name: ['', Validators.required],
      proficiency: ['Beginner', Validators.required]
    }));
  }

  removeSkill(index: number): void {
    this.skills.removeAt(index);
  }

  addProject(): void {
    this.projects.push(this.fb.group({
      title: ['', Validators.required],
      technologies: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(20)]],
      githubUrl: ['', Validators.pattern(/^https:\/\/github\.com\/.+/)]
    }));
  }

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  submitApplication(): void {

    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      alert('Please fill all required fields correctly.');
      return;
    }

    const formData = this.applicationForm.getRawValue();

    const { accountInformation, ...applicationData } = formData;

    this.applicationService.addApplication(applicationData);

    alert('Application submitted successfully!');

    this.resetForm();
  }

  resetForm(): void {
    this.applicationForm.reset({
      professionalInformation: {
        experienceType: 'Fresher'
      },
      accountInformation: {
        terms: false
      }
    });

    this.skills.clear();
    this.projects.clear();
  }

}
