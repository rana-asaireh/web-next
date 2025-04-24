import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {IStageClone} from './stages.interface';

export interface IJobDoc {
	_id: string;
	createdAt: string;
	updatedAt: string;
	views: number;
	applicantsCount: number;
	closedVacanciesCount: number;
	jobInformation: IJobInformation;
	summary: string;
	jobDescription: string;
	jobRequirements: string;
	benefits: ITranslatedEntity[];
	skills: ISkill[];
	employer: string;
	jobPostNumber: number;
	jobStatus?: ITranslatedEntity;
	publishedDate?: string;
	stagesClone?: IStageClone[];
	unsavedChanges: boolean;
	companyName?: string;
	companyLogo?: string;
}

export interface IJobInformation {
	jobTitle: string;
	jobType: ITranslatedEntity;
	experienceLevel: ITranslatedEntity;
	numberOfVacancies: number;
	startDate: string;
	expiryDate: string;
	country: ITranslatedEntity;
	city: ITranslatedEntity;
	sector: ITranslatedEntity;
	functionalArea: ITranslatedEntity;
	minimumEducation: ITranslatedEntity;
	yearsOfExperienceFrom: number;
	yearsOfExperienceTo: number;
	expectedMonthlySalary: string;
	joiningDate: string;
	immediatelyHiring: boolean;
	certificates: string[];
}
export interface ISkill {
	_id: string;
	skill: string | ITranslatedEntity;
	level: string;
	createdAt: string;
	updatedAt: string;
}
export interface ILanguages {
	_id: string;
	language: string | ITranslatedEntity;
	level: string;
	createdAt: string;
	updatedAt: string;
}
