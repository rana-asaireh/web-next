import {Errors} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SubmitHandler, UseFormReturn} from 'react-hook-form';

export interface IResetPasswordForm {
	password: string;
	confirmPassword: string;
}

export interface IUseResetPassword {
	loading: boolean;
	error: Errors | null;
	submitted: boolean;
	isLinkValid: boolean;
	methods: UseFormReturn<IResetPasswordForm>;
	onSubmit: SubmitHandler<IResetPasswordForm>;
	resetPasswordSchema: InputSchema[];
}
