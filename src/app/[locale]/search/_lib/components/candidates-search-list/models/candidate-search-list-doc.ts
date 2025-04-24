import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {Level} from '@core/ui/components/jb-progress/models/jb-progress.type';
import {IEntity} from '@core/models/general';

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
