'use server';

import {getCookie, setCookie} from '@core-adapter/_lib/utils/storage-managment';
import {LOGIN_COOKIE_EXPIRATION_PERIOD} from '@users/_lib/constants/constants';
import {ICurrentUser} from '@users/_lib/models/user.interface';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';

/**
 * Sets the access and refresh tokens along with user details in a single cookie.
 *
 * @param accessToken - The access token to be set.
 * @param refreshToken - The refresh token to be set.
 * @param remember - Flag to set long-term cookie.
 * @param type - The type of user.
 * @param companyName - The name of the user's company.
 * @param email - The email of the user.
 * @param _id - The user ID.
 * @param completed - User completed Registration form.
 * @param confirmed - User Confirmed email.
 * @param permissions - User permissions.
 * @param fullName - User fullName.
 * @param translations - User translations for company and about name.
 */
export async function setCurrentUser({
	userData,
	remember = false
}: {
	userData: Partial<IUserLoginData>;
	remember: boolean;
}): Promise<void> {
	const userDetails: string = JSON.stringify({
		...userData,
		fullName: userData.full_name
	});
	const options = remember
		? {
			path: '/',
			maxAge: LOGIN_COOKIE_EXPIRATION_PERIOD,
			httpOnly: true,
			secure: true,
			sameSite: true
		} // 30 days expiration // TODO: to optimize this
		: {path: '/', httpOnly: true};
	await setCookie({name: 'CURRENT_USER', value: userDetails, options});
}

/**
 * Gets the user details from the cookie.
 *
 * @returns An object containing the user details.
 */
export async function getCurrentUser(): Promise<ICurrentUser | undefined> {
	const userDetails = await getCookie({name: 'CURRENT_USER'});
	if (!userDetails) {
		return undefined;
	}

	try {
		const userData = JSON.parse(userDetails) as ICurrentUser;

		return {
			...userData,
			//TODO:: FOR Ignore type error, to do later
			translations: {
				AR: {},
				EN: {}
			},
			permissions: []
		};
	} catch {
		return undefined;
	}
}
