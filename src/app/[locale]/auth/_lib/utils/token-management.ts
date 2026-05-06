import {setUserDataStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {IUserFullData, IUserLightData} from '@users/_lib/models/user-data.interface';
import {handleRefreshToken} from '@auth/_lib/utils/refresh-token';
import {setCurrentUser} from '@users/_lib/utils/users-management';
import {getLocalStorage, getSessionStorage} from '@bloovo/web-core/utils';

/**
 * Re-sends the fetch request after refreshing the access token.
 *
 * @param {string} fetchUrl - The url to fetch from.
 * @param {IFetchOptions} fetchOptions - The fetch options.
 * @param {object} currentUser - The current user object.
 * @returns {Promise<Response>} - A Promise that resolves to the fetch response.
 */
let refreshTokenInProgress = false;
let refreshTokenPromise: Promise<(IUserLightData | undefined) | Error>;
export const refreshTokenSendFetchRequest = async ({
	fetchUrl,
	fetchOptions,
	currentUser
}: {
	fetchUrl: string;
	fetchOptions: RequestInit;
	currentUser?: IUserLightData;
}): Promise<unknown | undefined> => {
	if (!refreshTokenInProgress) {
		refreshTokenInProgress = true;
		refreshTokenPromise = handleRefreshToken();
		const refreshTokenApiResponse = await refreshTokenPromise;
		if (refreshTokenApiResponse?.hasOwnProperty('message')) {
			throw refreshTokenApiResponse;
		}
		currentUser = refreshTokenApiResponse as IUserLightData | undefined;
		if (currentUser?.accessToken) {
			await setNewTokenCookieAndLocalStorage({
				userData: currentUser
			});
			refreshTokenInProgress = false;

			return updateFetchHeadersAndResendRequest({
				fetchOptions,
				user: currentUser,
				fetchUrl
			});
		}
	} else {
		// if token is being refreshed wait for it to finish then use the new token and return a new fetch request
		const refreshTokenApiResponse = await refreshTokenPromise;
		if (refreshTokenApiResponse?.hasOwnProperty('message')) {
			throw refreshTokenApiResponse;
		}
		const currentUser = refreshTokenApiResponse as IUserLightData | undefined;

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
	user?: IUserLightData;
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

// Sets the user data with new tokens in both cookies and local storage.
const setNewTokenCookieAndLocalStorage = async ({userData}: {userData: IUserLightData}): Promise<void> => {
	await setCurrentUser({
		userData,
		remember: !!userData?.rememberMe
	});
	// Update local storage to sync with angular project
	const currentUserStorage = (getLocalStorage({name: 'user'}) || getSessionStorage({name: 'user'})) as {
		user: IUserFullData;
	};

	//TODO::Remove store user from local storage after finishing refactor
	setUserDataStorage({
		user: {
			user: currentUserStorage?.user,
			token: userData.accessToken,
			refresh_token: userData.refreshToken
		},
		remember: !!userData?.rememberMe
	});
};
