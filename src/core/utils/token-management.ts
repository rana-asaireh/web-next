import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {IFetchOptions} from '@core/models/http/http.interface';
import {handleRefreshToken} from '@auth/_lib/utils/refresh-token';
import {jbFetch} from '@core/utils/http/jb-fetch';

const apiBaseUrl = process.env.NEXT_PUBLIC_API_SERVER;

export const setUserDataToken = async ({
	currentUser
}: {
	currentUser: IUserLoginData | undefined;
}): Promise<{currentUser: IUserLoginData}> => {
	return await jbFetch(
		`/next-api/set-user-data`,
		{
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({currentUser})
		},
		process.env.NEXT_PUBLIC_FRONTEND_ENV
	);
};

/**
 * Re-sends the fetch request after refreshing the access token.
 *
 * @param {string} fetchUrl - The url to fetch from.
 * @param {IFetchOptions} fetchOptions - The fetch options.
 * @param {object} currentUser - The current user object.
 * @returns {Promise<Response>} - A Promise that resolves to the fetch response.
 */
let refreshTokenInProgress = false;
let refreshTokenPromise: Promise<IUserLoginData | undefined>;
export const refreshTokenSendFetchRequest = async ({
	fetchUrl,
	fetchOptions,
	currentUser
}: {
	fetchUrl: string;
	fetchOptions: IFetchOptions;
	currentUser?: IUserLoginData;
}): Promise<unknown | undefined> => {
	if (!refreshTokenInProgress) {
		refreshTokenInProgress = true;
		refreshTokenPromise = handleRefreshToken({apiBaseUrl});
		currentUser = await refreshTokenPromise;
		if (currentUser?.accessToken) {
			const newUser = await setUserDataToken({
				currentUser
			});

			refreshTokenInProgress = false;

			return updateFetchHeadersAndResendRequest({
				fetchOptions,
				user: newUser.currentUser,
				fetchUrl
			});
		}
	} else {
		// if token is being refreshed wait for it to finish then use the new token and return a new fetch request
		const currentUser = await refreshTokenPromise;

		return updateFetchHeadersAndResendRequest({
			fetchOptions,
			user: currentUser,
			fetchUrl
		});
	}

	throw new Error('');
};

const updateFetchHeadersAndResendRequest = ({
	fetchOptions,
	user,
	fetchUrl
}: {
	fetchOptions: IFetchOptions;
	user?: IUserLoginData;
	fetchUrl: string;
}) => {
	fetchOptions.headers = {
		...fetchOptions.headers,
		authorization: `Bearer ${user?.accessToken}`
	};
	refreshTokenInProgress = false;

	return jbFetch('', fetchOptions, fetchUrl);
};
