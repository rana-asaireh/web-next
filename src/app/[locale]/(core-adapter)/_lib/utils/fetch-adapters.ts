import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {refreshTokenSendFetchRequest} from '@auth/_lib/utils/token-management';
import {HttpResponseStatus, IFetchOptions} from '@bloovo/web-core/models';
import {isClient} from '@bloovo/web-core/utils';
import {isErrorExceptionApiPath} from '@errors/_lib/utils/general';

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
