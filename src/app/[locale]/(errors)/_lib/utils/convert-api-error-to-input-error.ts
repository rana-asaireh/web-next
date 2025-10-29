import {Errors, IErrorMessage} from '@bloovo/web-core/models';

import { IFieldError } from '@core-adapter/_lib/model/general';

export const convertApiErrorToInputError = (error: IFieldError): Error => {
	if(!error?.errors) return new Error(error.message);
	const newErrors: IErrorMessage[] = error.errors.map(
		({param, msg, message}) => ({
			property: param ?? 'general',
			error: {message: msg ?? message ?? '', rule: 'server'}
		})
	);

	return new Errors({errors: newErrors});
};
