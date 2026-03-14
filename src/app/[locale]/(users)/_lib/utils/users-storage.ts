'use client';

import {getUserDataStorage, setUserDataStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {setCurrentUser, getCurrentUser} from './users-management';

/**
 * Updates user data in both cookie and storage (local or session based on rememberMe).
 *
 * @param newUserData - Partial user data to update
 */
export const updateUserDataInStorage = async ({newUserData}: {newUserData: Partial<IUserFullData>}): Promise<void> => {
	const currentUserCookie = await getCurrentUser();
	const remember = !!currentUserCookie?.rememberMe;

	await setCurrentUser({
		userData: {...currentUserCookie, ...newUserData},
		remember
	});
	const currentUserStorage = getUserDataStorage({remember});

	setUserDataStorage({
		user: {
			user: {...currentUserStorage?.user, ...newUserData} as IUserFullData,
			token: currentUserStorage?.token,
			refresh_token: currentUserStorage?.refresh_token
		},
		remember
	});
};
