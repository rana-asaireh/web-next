import {ILocalizedCompanyInfoInterface} from '@users/_lib/models/employer-profile.interface';

export interface ISignInPayload {
	email: string;
	password: string;
	remember?: boolean;
}

export interface ISignInResponse {
	_id: string;
	accessToken: string;
	refreshToken: string;
	remember?: boolean;
	type: string;
	email: string;
	completed: boolean;
	confirmed: boolean;
	permissions: {key: string}[];
	fullName?: string;
}

export interface ISignInEmployerResponse extends ISignInResponse {
	companyName: string;
	translations?: ILocalizedCompanyInfoInterface;
}
