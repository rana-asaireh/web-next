import {IEntity} from '@bloovo/web-core/models';
import {ITranslatedEntity} from '@bloovo/web-core/ui';
import {ISkill} from '@jobs/_lib/models/job-doc';
import {IUserLightData, IUserLoginData} from './user-data.interface';

export interface IProfileFileDetails {
	_id: string;
	fileDetails: {
		name: string;
		type: string;
	};
}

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
	userFullData: IUserLoginData | undefined;
	userLightData: IUserLightData | undefined;
	currentUserPermissions: string[];
	loading: boolean;
	fetchUserLightData: () => Promise<void>;
	revalidateFullUserData: () => Promise<void>;
}

export interface IUserSwitchApiResponse {
	refresh_token: string;
	token: string;
	user: string;
}
