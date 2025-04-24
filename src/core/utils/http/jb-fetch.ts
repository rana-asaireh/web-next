import {IFetchOptions} from '@core/models/http/http.interface';
import {isClient} from '@core/utils/general';
import {Errors} from '@core/models/error.class';
import {FETCH_API_INTERCEPTOR_LINK} from '@core/constants/api.constant';
import {
	generateJbFetchBody,
	handleUnauthorizedResponse,
	parseResponseBasedOnContentType,
	redirectToErrorPage
} from '@core/utils/http/fetch-helpers';
import {HttpResponseStatus} from '@core/models/http/http.enum';
import {isErrorExceptionApiPath} from '@errors/_lib/utils/general';
import {showDangerToast} from '@/core/utils/notifications';

/**
 * Performs an asynchronous fetch request to the specified url.
 *
 * @template T - The type of the response data.
 * @param {string} url - The url to fetch from.
 * @param {IFetchOptions} [httpOptions={}] - The fetch options.
 * @param {string} apiBaseUrl - The origin url.
 * @returns {Promise<T>} - A Promise that resolves to the response data.
 * @throws {Error} - If the response status is not ok, an error is thrown.
 */

export const jbFetch = async <T>(
	url: string,
	httpOptions: IFetchOptions = {},
	apiBaseUrl: string = FETCH_API_INTERCEPTOR_LINK
): Promise<T> => {
	const {
		method = 'GET',
		payload,
		headers,
		isFormData,
		...restOptions
	} = httpOptions;
	const fetchOptions: IFetchOptions = {
		method,
		headers: {
			...(!(payload instanceof FormData) && {
				'Content-Type': 'application/json'
			}),
			...headers
		},
		body: generateJbFetchBody({method, payload, isFormData}),
		...restOptions
	};

	const fetchUrl = apiBaseUrl + url;

	const response = await fetch(fetchUrl, fetchOptions);

	if (!response.ok) {
		const errorData = await response.json();
		const apiPrefix = url.includes('auth');
		if (
			errorData.statusCode === HttpResponseStatus.NOT_AUTHORIZED &&
			!apiPrefix
		) {
			return await handleUnauthorizedResponse<T>({
				fetchUrl,
				fetchOptions
			});
		}
		if (
			errorData?.statusCode === HttpResponseStatus.NOT_FOUND &&
			isClient &&
			!isErrorExceptionApiPath({pathname: url})
		)
			redirectToErrorPage({errorData, url});

		if (errorData.statusCode === HttpResponseStatus.DELETED_USER) {
			showDangerToast({
				title: errorData?.title,
				message: errorData?.message
			});
			throw '';
		} else if (Array.isArray(errorData.message)) {
			throw new Errors({errors: errorData.message});
		} else {
			throw errorData;
		}
	}

	return await parseResponseBasedOnContentType<T>({response});
};
