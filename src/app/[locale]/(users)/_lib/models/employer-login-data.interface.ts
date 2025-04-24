import {UserType} from '@users/_lib/models/user.type';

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
}
