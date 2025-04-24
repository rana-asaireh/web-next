import {HttpResponseStatus} from '@core/models/http/http.enum';
import {isClient} from '@core/utils/general';
import {isErrorExceptionApiPath} from '@auth/_lib/utils/authorization-managment';
import {IFetchOptions} from '@core/models/http/http.interface';
import {refreshTokenSendFetchRequest} from '@core/utils/token-management';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {MIME_TYPE} from '@/core/constants/general';

/**
 * Checks if a given value is a valid type for the body parameter in a fetch request.
 *
 * @param {unknown} value - The value to be checked.
 * @return {boolean} A boolean indicating whether the value is a valid fetch body type.
 */
export const isValidFetchBodyType = (
	value: unknown
): value is
	| object
	| Blob
	| BufferSource
	| FormData
	| URLSearchParams
	| ReadableStream<Uint8Array>
	| string
	| null => {
	return (
		value instanceof Object ||
		value === null ||
		typeof value === 'string' ||
		value instanceof Blob ||
		value instanceof ArrayBuffer ||
		value instanceof DataView ||
		value instanceof FormData ||
		value instanceof URLSearchParams ||
		value instanceof ReadableStream
	);
};

export const generateJbFetchBody = ({
	method,
	payload,
	isFormData
}: {
	method: string;
	payload: unknown;
	isFormData?: boolean;
}): BodyInit | null | undefined => {
	return method !== 'GET' && isValidFetchBodyType(payload)
		? isFormData
			? (payload as BodyInit)
			: JSON.stringify(payload)
		: null;
};

export const parseResponseBasedOnContentType = async <T>({
	response
}: {
	response: Response;
}): Promise<T> => {
	const contentType = response?.headers?.get('content-type');
	const isContentTypeText = contentType?.includes('text/html');

	const blobMimeTypes = [
		MIME_TYPE.ZIP,
		MIME_TYPE.IMAGE,
		MIME_TYPE.PDF,
		MIME_TYPE.XLSX,
		MIME_TYPE.VIDEO,
		MIME_TYPE.WORD,
		MIME_TYPE.XML,
		MIME_TYPE.CSV,
		MIME_TYPE.XLS,
		MIME_TYPE.XLSM,
		MIME_TYPE.DOCX
	];

	const isContentTypeBlob =
		!!contentType &&
		blobMimeTypes.some((type) => contentType.includes(type));

	if (isContentTypeBlob) {
		return (await response.blob()) as T;
	}

	return isContentTypeText || !contentType
		? ((await response.text()) as T)
		: response.json();
};

export const redirectToErrorPage = ({
	errorData,
	url
}: {
	errorData: {statusCode: number};
	url: string;
}): void => {
	const shouldRedirectTo404 =
		errorData?.statusCode === HttpResponseStatus.NOT_FOUND &&
		isClient &&
		!isErrorExceptionApiPath({pathname: url}) &&
		window.location.href !== PUBLIC_ROUTES.NOT_FOUND;
	if (shouldRedirectTo404) {
		window.location.href = PUBLIC_ROUTES.NOT_FOUND;
	}
};

export const handleUnauthorizedResponse = async <T>({
	fetchUrl,
	fetchOptions
}: {
	fetchUrl: string;
	fetchOptions: IFetchOptions;
}): Promise<T> => {
	return (await refreshTokenSendFetchRequest({
		fetchUrl,
		fetchOptions
	})) as T;
};
