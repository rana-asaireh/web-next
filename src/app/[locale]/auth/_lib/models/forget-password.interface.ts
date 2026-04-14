import {ForgetPasswordType} from '@auth/_lib/models/forget-password.type';
import {Errors} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SubmitHandler, UseFormReturn} from 'react-hook-form';

export interface IForgetPasswordPayload {
	email: string;
	emailType: ForgetPasswordType;
	token: string;
}

export interface IUseForgetPassword {
	loading: boolean;
	error: Errors | null;
	submitted: boolean;
	methods: UseFormReturn<{email: string}>;
	onSubmit: SubmitHandler<{email: string}>;
	forgetPasswordSchema: InputSchema;
}

export interface IHandleForgetPassword {
	payload: {email: string; emailType: ForgetPasswordType};
	recaptchaToken: string;
}
