import {UserType} from '@users/_lib/models/user.type';
import {ILocalizedCompanyInfoInterface} from '@users/_lib/models/employer-profile.interface';

export interface IUserLoginData {
	accessToken: string;
	refreshToken: string;
	type: UserType;
	companyName: string;
	fullName?: string;
	email: string;
	_id: string;
	completed: boolean;
	confirmed: boolean;
	permissions: {key: string}[];
	translations?: ILocalizedCompanyInfoInterface;
}
