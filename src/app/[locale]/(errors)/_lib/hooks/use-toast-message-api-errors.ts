import {showDangerToast} from '@bloovo/web-core/utils';
import {Errors, IErrorMessage} from '@bloovo/web-core/models';

export const useValidationToastError = (): {
	showErrorToast: (error: Errors) => void;
} => {
	const showErrorToast = (error: Errors) => {
		if (error?.message === 'validation_error') {
			error?.errors.forEach(
				(innerError: IErrorMessage & {msg?: string}) => {
					showDangerToast({
						title: innerError?.msg,
						message: ''
					});
				}
			);
		} else {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		}
	};

	return {showErrorToast};
};
