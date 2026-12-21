
export interface Skill {
  name: string;
  proficiency: string;
}

export interface Project {
  title: string;
  technologies: string;
  description: string;
  githubUrl?: string;
}

export interface PersonalInformation {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  pinCode: string;
}

export interface EducationalInformation {
  qualification: string;
  specialization: string;
  college: string;
  graduationYear: number;
  percentage: number;
}

export interface ProfessionalInformation {
  jobRole: string;
  experienceType: string;
  yearsOfExperience?: number;
  previousCompany?: string;
  expectedSalary: number;
  preferredLocation: string;
  noticePeriod?: string;
}

export interface JobApplication {
  id: number;
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  skills: Skill[];
  projects: Project[];
}
