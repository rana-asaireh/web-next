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
