import {IFileResponseWithInfo, ITranslation} from '@bloovo/web-core/models';

export interface IFormattedLocation {
	city?: string;
	country?: string;
}
export interface IFormattedDate {
	startDate: string;
	endDate: string;
}
export interface IFormattedEducationInformation extends IFormattedLocation, IFormattedDate {
	university: string;
	fieldOfStudy: string;
	educationalQualification: string;

	gradingSystem: string | number;
	grade: string | number;
	id: string;
	currentlyStudying: boolean;
	isHighSchool?: boolean;
}

export interface IFormattedProfessionalInformation {
	sectorExperience: string;
	functionalArea: string;
	experienceLevel: string;
	expectedMonthSalary: string | number;
	yearsOfExperience: string | number;
	preferredCurrency: string;
}

export interface IFormattedPersonalInformation {
	fullName: string;
	highestEducation: string;
	nationality: string;
	maritalStatus: string;
	gender: string;
	cityOfResidence: string;
	countryOfResidence: string;
	email: string;
	mobileNumber: string;
	drivingLicence: boolean;
	dateOfBirth: string;
	visaStatus: string;
	issuingCountry: string;
}

export interface IFormattedWorkExperience extends IFormattedLocation, IFormattedDate {
	id: string;
	company: string;
	jobTitle: string;
	sector: string;
	functionalArea: string;
	rolesAndResponsibilities: string[];
	currentlyWorking: boolean;
}

export interface IFormattedSkill {
	name: string;
	level: string;
}

export interface IFormattedLanguage {
	name: string;
	level: string;
}
export interface IFormattedProjects {
	_id: string;
	title: string;
	description: string;
}
export interface IFormattedCertificates extends IFormattedLocation, IFormattedDate {
	_id: string;
	courseTitle: string;
	universityOrSchool: string;
	certificate: IFileResponseWithInfo;
}
export interface IFormattedOtherExperience extends IFormattedLocation, IFormattedDate {
	_id: string;
	title: string;
	instituteName: string;
}

export interface IFormattedApplicantProfile {
	educationInformation: IFormattedEducationInformation[];
	professionalInformation: IFormattedProfessionalInformation;
	personalInformation: IFormattedPersonalInformation;
	workExperience: IFormattedWorkExperience[];
	skills?: IFormattedSkill[];
	languages: IFormattedLanguage[];
	projects: IFormattedProjects[];
	certificates: IFormattedCertificates[];
	otherExperiences: IFormattedOtherExperience[];
}
export interface IJobSeekerDataHubDocument {
	order: number;
	translations: ITranslation;
	name: string;
	type: string; // e.g., 'LevelCode'
	deleted: boolean;
	_id: string;
}
