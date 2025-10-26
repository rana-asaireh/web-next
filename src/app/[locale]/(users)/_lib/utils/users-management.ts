'use server';

import {CookieSameSite} from '@core-adapter/_lib/model/http.type';
import {getCookie, setCookie} from '@core-adapter/_lib/utils/storage-managment';
import {LOGIN_COOKIE_EXPIRATION_PERIOD} from '@users/_lib/constants/constants';
import {
	IUserLightData,
	IUserFullData
} from '@users/_lib/models/user-data.interface';

/**
 * Sets the access and refresh tokens along with user details in a single cookie.
 *
 * @param userData - IUserFullData & {completed?: boolean}.
 * @param remember - Flag to set long-term cookie.
 */
export async function setCurrentUser({
	userData,
	remember = false
}: {
	userData: Partial<IUserFullData & {completed?: boolean}>;
	remember: boolean;
}): Promise<void> {
	const options = {
		path: '/',
		...(remember && {
			maxAge: LOGIN_COOKIE_EXPIRATION_PERIOD
		}),
		httpOnly: true,
		secure: true,
		sameSite: 'strict' as CookieSameSite
	};

	const {
		_id,
		email,
		first_name,
		last_name,
		full_name,
		profile_picture,
		type,
		completed,
		accessToken,
		refreshToken
	} = userData;
	await setCookie({
		name: 'CURRENT_USER',
		value: JSON.stringify({
			_id,
			email,
			first_name,
			last_name,
			full_name,
			profile_picture,
			type,
			completed,
			accessToken,
			refreshToken,
			rememberMe: !!remember
		}),
		options
	});
}

/**
 * Gets the user details from the cookie.
 *
 * @returns An object containing the user details.
 */
export async function getCurrentUser(): Promise<IUserLightData | undefined> {
	const userDetails = await getCookie({name: 'CURRENT_USER'});
	if (!userDetails) {
		return undefined;
	}

	try {
		const userData = JSON.parse(userDetails) as IUserLightData;

		return userData;
	} catch {
		return undefined;
	}
}
