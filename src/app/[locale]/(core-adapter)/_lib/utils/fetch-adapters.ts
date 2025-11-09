import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {refreshTokenSendFetchRequest} from '@auth/_lib/utils/token-management';
import {
	HttpResponseStatus,
	IFetchOptions,
	ITranslateFunction
} from '@bloovo/web-core/models';
import {isClient, setSessionStorage} from '@bloovo/web-core/utils';
import {isErrorExceptionApiPath} from '@errors/_lib/utils/general';
import {removeUserDataFromStorage} from './client-storage-managment';
import {useRouter} from 'next/navigation';
import {clearGlobalSwrCache} from './swr';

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
		window.location.href !== ROUTES.NOT_FOUND;
	if (shouldRedirectTo404) {
		window.location.href = ROUTES.NOT_FOUND;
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

/**
 * Handles Blob-based API error responses (e.g., file downloads that return error JSON instead of a file).
 * Safely extracts and parses the message from Blob, and shows a danger toast.
 */
export const handleBlobErrorResponse = async ({
	errorData,
	t
}: {
	errorData: Blob;
	t: ITranslateFunction;
}): Promise<string> => {
	const text = await errorData.text();
	const parsedMessage = JSON.parse(text) as {message?: string};
	const message = parsedMessage?.message ?? t('api_error');

	return message;
};

/**
 * Handles session/authentication-related errors (e.g., session interrupted, banned, expired).
 * Clears local data and redirects user to login with appropriate query params.
 */
export const handleSessionError = async ({
	message,
	router,
	pathname,
	removeUserCookieFn
}: {
	message: string;
	router: ReturnType<typeof useRouter>;
	pathname: string;
	removeUserCookieFn: () => Promise<void>;
}): Promise<void> => {
	setSessionStorage({
		name: 'routeToRedirect',
		value: `${pathname}${window.location.search}`
	});

	await removeUserCookieFn();
	removeUserDataFromStorage();

	window.addEventListener('unload', () => clearGlobalSwrCache());

	const params = new URLSearchParams();
	if (message === 'session_interrupted')
		params.set('isSessionInterrupted', 'true');
	if (message === 'account_banned') params.set('isAccountBanned', 'true');

	router.push(`${ROUTES.LOGIN}?${params.toString()}`);
};
