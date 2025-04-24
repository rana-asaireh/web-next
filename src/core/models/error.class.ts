import {IErrorMessage} from '@core/models/error.interface';

/**
 * Custom error class for handling multiple error messages.
 *
 * @param {Object} params - The parameters object.
 * @param {IErrorMessage[] | string} params.errors - The errors array or message string.
 */
export class Errors extends Error {
	public errors: IErrorMessage[];

	constructor({errors}: {errors: IErrorMessage[] | string}) {
		super(typeof errors === 'string' ? errors : undefined);
		this.errors = Array.isArray(errors) ? errors : [];
		Object.setPrototypeOf(this, Errors.prototype);
	}
}
