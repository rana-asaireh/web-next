import {Errors} from '@core/models/error.class';
import {useState} from 'react';
import {setApiErrors} from '@core/error/error';
import {ISingleErrorMessage} from '../models/error.interface';

const useError = (): {
	error: Errors | null;
	setErrors: (error: Error, propertyName?: string) => void;
	resetErrors: () => void;
} => {
	const [error, setError] = useState<Errors | null>(null);

	const setErrors = (error: Error, propertyName?: string): void => {
		setApiErrors({error, propertyName});
		if (!(error as ISingleErrorMessage)?.field) {
			setError(error as Errors);
		}
	};
	const resetErrors = (): void => {
		setError(null);
	};

	return {error, setErrors, resetErrors};
};

export default useError;
