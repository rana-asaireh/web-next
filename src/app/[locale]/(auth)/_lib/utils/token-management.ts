import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {handleRefreshToken} from '@auth/_lib/utils/refresh-token';

export const setUserDataToken = async ({
	currentUser
}: {
	currentUser: IUserLoginData | undefined;
}): Promise<{currentUser: IUserLoginData}> => {
	return await fetchServerApi({
		url: `/next-api/set-user-data`,
		options: {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({currentUser})
		},
		baseApi: process.env.NEXT_PUBLIC_FRONTEND_NEXT_API_ENV
	});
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
	fetchOptions: RequestInit;
	currentUser?: IUserLoginData;
}): Promise<unknown | undefined> => {
	if (!refreshTokenInProgress) {
		refreshTokenInProgress = true;
		refreshTokenPromise = handleRefreshToken();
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
	fetchOptions: RequestInit;
	user?: IUserLoginData;
	fetchUrl: string;
}) => {
	fetchOptions.headers = {
		...fetchOptions.headers,
		authorization: `Bearer ${user?.accessToken}`
	};
	refreshTokenInProgress = false;

	return fetchServerApi({
		url: '',
		options: fetchOptions,
		baseApi: fetchUrl
	});
};
