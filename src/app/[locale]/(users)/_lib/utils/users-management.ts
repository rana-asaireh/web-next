'use server';

import {getCookie, setCookie} from '@core-adapter/_lib/utils/storage-managment';
import {LOGIN_COOKIE_EXPIRATION_PERIOD} from '@users/_lib/constants/constants';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {ILocalizedCompanyInfoInterface} from '@users/_lib/models/employer-profile.interface';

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
	fullName,
	translations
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
	translations?: ILocalizedCompanyInfoInterface;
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
		fullName,
		translations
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
			fullName,
			translations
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
			fullName,
			translations
		};
	} catch {
		return undefined;
	}
}
