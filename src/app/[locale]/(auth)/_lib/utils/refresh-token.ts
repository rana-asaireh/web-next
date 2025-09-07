'use server';

import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {
	IUserLightData,
	IUserLoginData
} from '@users/_lib/models/user-data.interface';
import {getCurrentUser} from '@users/_lib/utils/users-management';

// Fetches a new access token using the refresh token
export async function refreshAccessToken({
	previousRefreshToken
}: {
	previousRefreshToken: string;
}): Promise<{accessToken: string; refreshToken: string} | unknown> {
	const response = await fetchServerApi<IUserLoginData>({
		url: API_LINKS.REFRESH_TOKEN,
		options: {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer ' + previousRefreshToken
			}
		}
	});

	const {accessToken, refreshToken} = response;

	return {accessToken, refreshToken};
}

export const handleRefreshToken = async (): Promise<
	IUserLightData | undefined
> => {
	const currentUser = await getCurrentUser();
	if (currentUser && currentUser.accessToken) {
		try {
			const {accessToken, refreshToken} = (await refreshAccessToken({
				previousRefreshToken: currentUser.refreshToken!
			})) as {accessToken: string; refreshToken: string};

			return {...currentUser, accessToken, refreshToken};
		} catch (error) {
			throw new Error((error as Error)?.message);
		}
	}
};
