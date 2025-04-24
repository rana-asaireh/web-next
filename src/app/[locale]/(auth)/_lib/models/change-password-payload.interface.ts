import {Errors} from '@/core/models/error.class';

export interface IChangePasswordPayload {
	token: string;
	userId: string;
	password: string;
	password_confirmation: string;
}
export interface IUseChangePasswordReturn {
	loading: boolean;
	error: Errors | null;
	employeeConfirmationStatusLoading: boolean;
	employeeConfirmationStatus:
		| {
				hasPassword: boolean;
				hasConfirmation: boolean;
		  }
		| undefined;
	changePassword: (
		payload: Omit<IChangePasswordPayload, 'token'>,
		token: string,
		isFirstTime: boolean,
		recaptchaToken: string
	) => Promise<void>;
}
