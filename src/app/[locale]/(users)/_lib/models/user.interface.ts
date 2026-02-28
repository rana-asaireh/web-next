import {IEntity} from '@bloovo/web-core/models';
import {ITranslatedEntity} from '@bloovo/web-core/ui';
import {ISkill} from '@jobs/_lib/models/job-doc';
import {IUserLightData, IUserFullData} from './user-data.interface';

export interface IProfileFileDetails {
	_id: string;
	fileDetails: {
		name: string;
		type: string;
	};
}

export interface IBaseCandidateInfo {
	jssi?: string;
	full_name?: string;
	job_by_title?: string;
	last_login_date?: string;
	company?: string;
	current_country_of_residence?: ITranslatedEntity;
	current_city_of_residence?: ITranslatedEntity;
	completed?: boolean;
	is_internal?: boolean;
	uploaded_by?: UploadedBy;
}
export interface UploadedBy {
	user: string;
	at: Date;
	name: string;
	from: string;
	source: string;
}
export interface ICandidateItem extends IBaseCandidateInfo {
	_id: string;
	created_at: string;
	nationality?: ITranslatedEntity;
	profile_picture?: string;
	highest_education: ITranslatedEntity;
	skills: ISkill[];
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
	isPasswordUpdated?: boolean;
}

export interface IProfileCV {
	_id: string;
	file: IProfileFileDetails;
	cvType: string;
	type: string;
}

export interface IProfileVideo {
	_id: string;
	file: IProfileFileDetails;
	sequentialId: number;
	thumbnail: string;
	type: string;
}

export interface IUseCurrentUserReturn {
	userFullData: IUserFullData | undefined;
	userLightData: IUserLightData | undefined;
	currentUserPermissions: string[];
	loading: boolean;
}

export interface IUserApiResponse {
	refresh_token: string;
	token: string;
	user: string;
}
