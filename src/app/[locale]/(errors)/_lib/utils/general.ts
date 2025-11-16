import {Errors, IErrorMessage} from '@bloovo/web-core/models';
import {ERROR_EXCEPTION_API_PATHS} from '@auth/_lib/constants/constants';
import {IFieldError} from '../model/general';

export const isErrorExceptionApiPath = ({
	pathname
}: {
	pathname: string;
}): boolean =>
	ERROR_EXCEPTION_API_PATHS.some((api) => pathname?.split('?')[0] === api);

// adapt api error shape to core error shape
export const convertApiErrorToInputError = (error: IFieldError): Error => {
	if (!error?.errors) return new Error(error.message);
	const newErrors: IErrorMessage[] = error.errors.map(
		({param, msg, message}) => ({
			//  if array field (e.g. questions[0].title) convert to dot notation (e.g. questions.0.title)
			property: param?.replace(/\[(\d+)\]/g, '.$1') ?? 'general',
			error: {message: msg ?? message ?? '', rule: 'server'}
		})
	);

	return new Errors({errors: newErrors});
};
