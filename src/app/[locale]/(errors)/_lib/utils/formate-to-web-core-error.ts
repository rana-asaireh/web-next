import {Errors} from '@bloovo/web-core/models';

import {ServerErrorPayload, CoreErrorEntry} from '../models/errors.models';

const isValidationErrorPayload = (
	value: unknown
): value is Required<ServerErrorPayload> => {
	return Boolean(
		value &&
			typeof value === 'object' &&
			Array.isArray((value as ServerErrorPayload).errors) &&
			(value as ServerErrorPayload)?.message === 'validation_error'
	);
};

export const formatToWebCoreError = (error: unknown): Error => {
	if (isValidationErrorPayload(error)) {
		const newErrors: CoreErrorEntry[] = error.errors.map(
			({param, msg, message}) => ({
				property: param ?? 'general',
				error: {message: msg ?? message ?? '', rule: 'server'}
			})
		);

		return new Errors({errors: newErrors});
	}

	return error instanceof Error ? error : new Error(String(error));
};
