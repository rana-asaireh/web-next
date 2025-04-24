'use server';

import {USER_TYPE} from '@/core/constants/general';
import {
	getCookie,
	isCookieExpired,
	setCookie
} from '@/core/utils/storage-managment';
import {LOGIN_COOKIE_EXPIRATION_PERIOD} from '@users/_lib/constants/constants';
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
 */
export async function setCurrentUser({
	accessToken,
	refreshToken,
	remember = false,
	type,
	companyName,
	email,
	_id,
	completed,
	confirmed,
	permissions,
	fullName
}: {
	accessToken: string;
	refreshToken: string;
	remember?: boolean;
	type: string;
	companyName?: string;
	email: string;
	_id: string;
	completed: boolean;
	confirmed: boolean;
	permissions: {key: string}[];
	fullName: string;
}): Promise<void> {
	const userDetails: string = JSON.stringify({
		accessToken,
		refreshToken,
		type: type || USER_TYPE.EMPLOYER,
		companyName,
		email,
		_id,
		completed,
		confirmed,
		permissions,
		fullName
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
export async function getCurrentUser(): Promise<IUserLoginData | undefined> {
	const userDetails = await getCookie({name: 'CURRENT_USER'});
	if (!userDetails) {
		return undefined;
	}

	try {
		const {
			accessToken,
			refreshToken,
			type,
			companyName,
			email,
			_id,
			completed,
			confirmed,
			permissions,
			fullName
		} = JSON.parse(userDetails) as IUserLoginData;

		return {
			completed,
			confirmed,
			accessToken,
			refreshToken,
			type,
			companyName,
			email,
			_id,
			permissions,
			fullName
		};
	} catch {
		return undefined;
	}
}

/**
 * Returns if the user is authenticated based on the cookie value.
 *
 * @param cookieValue - The value of the cookie to check for expiration.
 * @returns boolean indicating if the user is authenticated.
 */
export const isAuthenticatedUser = async (
	cookieValue: string
): Promise<boolean> => {
	try {
		return !(await isCookieExpired({cookieValue}));
	} catch {
		// Handle error
		return false;
	}
};
