import {Errors} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SubmitHandler, UseFormReturn} from 'react-hook-form';

export interface IResetMfaForm {
	code: string;
	confirmCode: string;
}

export interface IUseResetMfa {
	loading: boolean;
	error: Errors | null;
	submitted: boolean;
	isLinkValid: boolean;
	qrCode: string;
	methods: UseFormReturn<IResetMfaForm>;
	onSubmit: SubmitHandler<IResetMfaForm>;
	resetMfaSchema: InputSchema[];
}
