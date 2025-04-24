import {
	IErrorMessage,
	IErrorObject,
	IErrorDetail
} from '@core/models/error.interface';
import {FieldErrors} from 'react-hook-form';
import {Errors} from '@core/models/error.class';
import {ISingleErrorMessage} from '@/core/models/error.interface';

/**

Sets the error message for a field and scrolls to it.

@param {string} elementId - The ID of the DOM element where the error message should be displayed.

@param {string} [message] - The error message to display. If not provided, only scrolling is applied.

@param {boolean} [scroll] - Whether to scroll to the element. Defaults to true.
 */
export const setErrorAndScrollToField = (
	elementId: string,
	message?: string,
	scroll: boolean = true
): void => {
	const errorElement = document.getElementById(elementId);
	if (!errorElement) return;

	if (message) {
		errorElement.innerText = message;
	}

	if (scroll) {
		errorElement.scrollIntoView({
			behavior: 'smooth',
			block: 'center'
		});
	}
};
export const clearInputError = ({
	inputErrorId
}: {
	inputErrorId: string;
}): void => {
	const errorElement = document.getElementById(inputErrorId);
	if (errorElement) {
		errorElement.innerText = '';
	}
};

/**
 * Handles a single error, sets it on the field, and scrolls to the field.
 */
const handleSingleError = ({
	error,
	propertyName
}: {
	error: ISingleErrorMessage;
	propertyName?: string;
}) => {
	const {field, message} = error;

	return setErrorAndScrollToField(propertyName ?? field, message, true);
};

/**
 * Handles an array of errors, sets them on fields, and scrolls to the first error.
 */
const handleArrayErrors = ({
	error,
	propertyName
}: {
	error: Errors;
	propertyName?: string;
}) => {
	const errors = error.errors;
	if (!Array.isArray(errors) || !errors.length) return;
	errors.forEach(({property, error: {message}}: IErrorMessage, index) => {
		setErrorAndScrollToField(
			propertyName ?? property,
			message,
			index === 0
		);
	});
};

/**
Sets API errors on corresponding elements and scrolls to the first error.
@param {unknown} error - The error object, expected to be an instance of Errors.
@param propertyName
@return {void}
 */
export const setApiErrors = ({
	error,
	propertyName
}: {
	error: unknown;
	propertyName?: string;
}): void => {
	if (typeof (error as ISingleErrorMessage) && !(error instanceof Errors)) {
		handleSingleError({error, propertyName} as {
			error: ISingleErrorMessage;
		});
	} else if (error instanceof Errors) {
		handleArrayErrors({error, propertyName});
	}
};

/**

Handles field errors from react-hook-form and scrolls to the first error field.
@param {FieldErrors} error - The errors object from react-hook-form.
@return {void}
 */
export const handleFormErrors = (error: FieldErrors): void => {
	const firstErrorKey = Object.values(error)[0];
	const refName = getRefNameError(firstErrorKey as IErrorObject);
	setErrorAndScrollToField(refName);
};

/**
 * Retrieves the reference name from an error object.
 *
 * @param {IErrorObject | IErrorDetail} error - The error object or detail.
 * @return {string} The reference name of the error field.
 */
const getRefNameError = (error: IErrorObject | IErrorDetail): string => {
	if (error && typeof error.ref === 'object') {
		const errorDetail = error as IErrorDetail;

		return errorDetail.ref.name;
	} else if (error && typeof error === 'object') {
		const firstErrorKey = Object.values(error)[0];

		return getRefNameError(firstErrorKey as IErrorObject);
	}

	return '';
};
