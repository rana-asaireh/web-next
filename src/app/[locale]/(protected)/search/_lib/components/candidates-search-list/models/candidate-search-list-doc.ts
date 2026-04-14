import {IEntity} from '@bloovo/web-core/models';
import {IElasticResponse, ITranslatedEntity, Level} from '@bloovo/web-core/ui';

export interface ICandidateSearchList extends IElasticResponse {
	docs: ICandidateSearchListDoc[];
	page: number;
}
export interface ICandidateSearchListDoc {
	_id: string;
	fullName: string;
	functionalArea?: IEntity;
	sequentialId: number;
	sectorExperience?: IEntity;
	currentCountryOfResidence: IEntity;
	currentCityOfResidence: IEntity;
	nationality: IEntity;
	skills?: ISkillEntity[];
	highestEducation?: IEntity;
	expectedMonthSalary?: number;
	yearsOfExperience?: number;
	profilePicture?: string;
	profileVideo?: string;
	lastLoginDate?: string;
	gender?: ITranslatedEntity;
	cv: string;
}

export interface ISkillEntity {
	_id: string;
	skill: string;
	level: Level;
}
