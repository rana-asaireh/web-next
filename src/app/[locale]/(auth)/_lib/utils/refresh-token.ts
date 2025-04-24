'use server';

import {API_LINKS} from '@auth/_lib/constants/apis';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {getCurrentUser} from '@users/_lib/utils/users-management';
import {jbFetch} from '@core/utils/http/jb-fetch';

// Fetches a new access token using the refresh token
export async function refreshAccessToken({
	apiBaseUrl,
	previousRefreshToken
}: {
	apiBaseUrl: string;
	previousRefreshToken: string;
}): Promise<{accessToken: string; refreshToken: string} | unknown> {
	const response = await jbFetch<IUserLoginData>(
		API_LINKS.REFRESH_TOKEN,
		{
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: 'Bearer ' + previousRefreshToken
			}
		},
		apiBaseUrl
	);

	const {accessToken, refreshToken} = response;

	return {accessToken, refreshToken};
}

export const handleRefreshToken = async ({
	apiBaseUrl
}: {
	apiBaseUrl?: string;
}): Promise<IUserLoginData | undefined> => {
	const currentUser = await getCurrentUser();
	if (currentUser && currentUser.accessToken) {
		try {
			const {accessToken, refreshToken} = (await refreshAccessToken({
				apiBaseUrl: apiBaseUrl as string,
				previousRefreshToken: currentUser.refreshToken!
			})) as {accessToken: string; refreshToken: string};

			return {...currentUser, accessToken, refreshToken};
		} catch (error) {
			throw new Error((error as Error)?.message);
		}
	}
};
