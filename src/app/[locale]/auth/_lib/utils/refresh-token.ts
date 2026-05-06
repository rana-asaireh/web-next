'use server';

import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {IUserLightData} from '@users/_lib/models/user-data.interface';
import {getCurrentUser} from '@users/_lib/utils/users-management';

// Fetches a new access token using the refresh token
export async function refreshAccessToken({
	previousRefreshToken,
	previousAccessToken
}: {
	previousRefreshToken: string;
	previousAccessToken: string;
}): Promise<{accessToken: string; refreshToken: string} | unknown> {
	const response = await fetchServerApi<{token: string}>({
		url: API_LINKS.REFRESH_TOKEN,
		options: {
			method: 'POST',
			body: JSON.stringify({
				token: previousAccessToken,
				refresh_token: previousRefreshToken
			})
		}
	});
	const {token} = response;

	return {accessToken: token, refreshToken: previousRefreshToken};
}

export const handleRefreshToken = async (): Promise<(IUserLightData | undefined) | Error> => {
	const currentUser = await getCurrentUser();
	if (currentUser && currentUser.accessToken) {
		try {
			const {accessToken, refreshToken} = (await refreshAccessToken({
				previousRefreshToken: currentUser.refreshToken!,
				previousAccessToken: currentUser.accessToken!
			})) as {accessToken: string; refreshToken: string};

			return {...currentUser, accessToken, refreshToken};
		} catch (error) {
			//eslint-disable-next-line no-console
			console.error('Error In handleRefreshToken:', error);

			return error as Error;
		}
	}
};
