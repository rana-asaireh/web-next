'use client';

import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {setCurrentUser, getCurrentUser} from './users-management';
import {setUserDataStorage} from '@core-adapter/_lib/utils/client-storage-managment';

/**
 * Updates user data in both cookie and storage (local or session based on rememberMe).
 *
 * @param newUserData - Partial user data to update
 */
export const updateUserDataInStorage = async ({
	newUserData,
	user
}: {
	newUserData: Partial<IUserFullData>;
	user?: IUserFullData;
}): Promise<void> => {
	const currentUserCookie = await getCurrentUser();
	const remember = !!currentUserCookie?.rememberMe;

	await setCurrentUser({
		userData: {...currentUserCookie, ...newUserData},
		remember
	});

	setUserDataStorage({
		user: {
			user: {...user, ...newUserData} as IUserFullData,
			token: currentUserCookie?.accessToken ?? '',
			refresh_token: currentUserCookie?.refreshToken ?? ''
		},
		remember
	});
};
