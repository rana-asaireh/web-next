import {ILocalizedCompanyInfoInterface} from '@users/_lib/models/employer-profile.interface';

export interface ISignInPayload {
	email: string;
	password: string;
	remember?: boolean;
}

export interface ISignInResponse {
	user: string;
	token: string;
	refresh_token: string;
}

export interface ISignInEmployerResponse extends ISignInResponse {
	companyName: string;
	translations?: ILocalizedCompanyInfoInterface;
}
