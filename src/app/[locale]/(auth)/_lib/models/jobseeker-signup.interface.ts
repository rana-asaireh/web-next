import {ISignUpPayload} from '@auth/_lib/models/signup.interface';
import {Errors} from '@bloovo/web-core/models';

export interface IUseJobseekerSignup {
	loading: boolean;
	error: Errors | null;
	signUp: ({
		data,
		recaptchaToken
	}: {
		data: ISignUpPayload;
		recaptchaToken: string;
	}) => Promise<void>;
}
