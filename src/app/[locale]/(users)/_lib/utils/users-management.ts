'use server';

import {ITranslations} from '@bloovo/web-core/ui';
import {getCookie, setCookie} from '@core-adapter/_lib/utils/storage-managment';
import {LOGIN_COOKIE_EXPIRATION_PERIOD} from '@users/_lib/constants/constants';
import {IRole, IUserLoginData} from '@users/_lib/models/user-data.interface';
import {FieldValues} from 'react-hook-form';

/**
 * Sets the access and refresh tokens along with user details in a single cookie.
 *
 * @param userData - IUserLoginData.
 * @param remember - Flag to set long-term cookie.
 */
export async function setCurrentUser({
	userData,
	remember = false
}: {
	userData: Partial<IUserLoginData>;
	remember: boolean;
}): Promise<void> {
	const userDetails: string = JSON.stringify(
		await generateUserDataWithoutPermissions({user: userData})
	);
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

export const generateUserDataWithoutPermissions = async ({
	user
}: {
	user: Partial<IUserLoginData>;
}): Promise<FieldValues> => {
	//removed permission from user data
	const clonedUser = {...user};
	if (clonedUser?.roles?.length) {
		clonedUser.roles = (clonedUser?.roles as IRole[]).map((role: IRole) => {
			return {
				name: role?.name,
				translations: role?.translations ?? {}
			};
		}) as {name: string; translations: ITranslations}[];
	}

	return clonedUser;
};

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
		const userData = JSON.parse(userDetails) as IUserLoginData;

		return userData;
	} catch {
		return undefined;
	}
}
