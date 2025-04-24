import {ISkill} from '@jobs/_lib/models/job-doc';
import {IEntity} from '@core/models/general';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';

export interface IUserInfo {
	fullName: string;
	sequentialId: number;
	currentCountryOfResidence: IEntity;
	currentCityOfResidence: IEntity;
	functionalArea: IEntity;
	sectorExperience?: IEntity;
}
export interface IJobseeker {
	_id: string;
	currentCityOfResidence: IEntity;
	currentCountryOfResidence: IEntity;
	fullName: string;
	isActive: boolean;
	nationality: IEntity;
	functionalArea: IEntity;
	sectorExperience?: IEntity;
	sequentialId: number;
	skills: ISkill[];
	yearsOfExperience?: number;
	expectedMonthSalary?: number;
	matchingScore?: number;
	profilePicture?: string;
	profileVideo?: string;
	gender?: ITranslatedEntity;
	highestEducation?: IEntity;
	cv: string;
	deleted: boolean;
	email?: string;
}
