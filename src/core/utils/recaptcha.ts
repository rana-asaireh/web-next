import {FieldValues} from 'react-hook-form';
import {IFetchOptions} from '@core/models/http/http.interface';
import {HTTPMethod} from '@core/models/http/http.type';

export const generateOptionsWithRecaptcha = ({
	method = 'POST',
	payload,
	recaptchaToken
}: {
	method?: HTTPMethod;
	payload: FieldValues;
	recaptchaToken: string;
}): {options: IFetchOptions} => {
	const options: IFetchOptions = {
		method,
		payload
	};
	if (recaptchaToken) {
		options.headers = {
			'recaptcha-token': recaptchaToken
		};
	}

	return {options};
};
