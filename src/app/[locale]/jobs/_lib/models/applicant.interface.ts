import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {ILanguages, ISkill} from './job-doc';
import {ISocialLinks} from '@users/_lib/models/employer-profile.interface';
import {AssessmentStatus} from '@users/_lib/models/applicant-data.enum';
import {IFileResponseWithInfo} from '@/core/models/api-response.interface';

export interface IApplicant {
	_id: string;
	createdAt: string;
	updatedAt: string;
	email: string;
	mobileNumber: string;
	loginCount: number;
	isActive: boolean;
	multiFactorAuthenticationEnabled: boolean;
	loginAttemptsCounter: number;
	currentStep: number;
	completedSteps: string[];
	completed: boolean;
	confirmed: boolean;
	firstName: string;
	lastName: string;
	currentCountryOfResidence: ITranslatedEntity;
	currentCityOfResidence: ITranslatedEntity;
	nationality: ITranslatedEntity;
	workExperiences: IWorkExperience[];
	skills: ISkill[];
	languages: ILanguages[];
	educationInformation: IEducationInformation[];
	sequentialId: number;
	type: string;
	fullName: string;
	lastLoginDate: string;
	lastSignInIp: string;
	dateOfBirth: string;
	drivingLicence: boolean;
	gender: ITranslatedEntity;
	maritalStatus: ITranslatedEntity;
	highestEducation: ITranslatedEntity;
	experienceLevel: ITranslatedEntity;
	functionalArea: ITranslatedEntity;
	expectedMonthSalary: number;
	projects: IProjects[];
	certificates: ICertificates[];
	otherExperiences: IOtherExperience[];
	priorWorkExperience: boolean;
	sectorExperience: ITranslatedEntity;
	yearsOfExperience: number;
	profilePicture: IFileResponseWithInfo;
	profileVideo: IFileResponseWithInfo;
	firstLoginAttempt: number;
	about?: string;
	cv?: IFileResponseWithInfo;
	socialLinks: ISocialLinks;
	assessmentStatus: AssessmentStatus;
	visaStatus: ITranslatedEntity;
	issuingCountry: ITranslatedEntity;
	defaultCurrency: IBaseCurrency;
	currency: ICurrency;
}
export interface IBaseCurrency extends ITranslatedEntity {
	abbreviation: string;
}
export interface ICurrency extends IBaseCurrency {
	symbol: string;
}
export interface IProjects {
	_id: string;
	jobseeker: string;
	title: string;
	description: string;
}
export interface ICertificates {
	_id: string;
	courseTitle: string;
	country: ITranslatedEntity;
	city: ITranslatedEntity;
	universityOrSchool: ITranslatedEntity;
	startDate: string;
	endDate: string;
	certificate: IFileResponseWithInfo;
}
export interface IOtherExperience {
	_id: string;
	title: string;
	instituteName: string;
	country: ITranslatedEntity;
	city: ITranslatedEntity;
	startDate: string;
	endDate: string;
}

export interface IEducationInformation {
	_id: string;
	createdAt: string;
	updatedAt: string;
	country: ITranslatedEntity;
	city: ITranslatedEntity;
	universityOrSchool: ITranslatedEntity;
	fieldOfStudy: ITranslatedEntity;
	educationalQualification: ITranslatedEntity;
	gradingSystem: number;
	grade: number;
	startDate: string;
	endDate: string;
	currentlyStudying: boolean;
}

export interface IWorkExperience {
	_id: string;
	createdAt: string;
	updatedAt: string;
	country: ITranslatedEntity;
	city: ITranslatedEntity;
	company: string;
	jobTitle: string;
	sector: ITranslatedEntity;
	functionalArea: ITranslatedEntity;
	rolesAndResponsibilities: string[];
	startDate: string;
	endDate: string;
	currentlyWorking: boolean;
}
