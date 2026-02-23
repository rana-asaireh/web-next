'use client';

import {getLocalStorage} from '@bloovo/web-core/utils';
import {setUserDataStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {setCurrentUser, getCurrentUser} from './users-management';

/**
 * Updates user data in both cookie and local storage.
 *
 * @param newUserData - Partial user data to update
 */
export const updateUserDataInStorage = async ({newUserData}: {newUserData: Partial<IUserFullData>}): Promise<void> => {
	//update cookie
	const currentUserCookie = await getCurrentUser();
	await setCurrentUser({
		userData: {...currentUserCookie, ...newUserData},
		remember: !!currentUserCookie?.rememberMe
	});
	// Update local storage
	const currentUserStorage = getLocalStorage({name: 'user'}) as {
		user: IUserFullData;
		token: string;
		refresh_token: string;
	};

	setUserDataStorage({
		user: {
			user: {...currentUserStorage?.user, ...newUserData},
			token: currentUserStorage?.token,
			refresh_token: currentUserStorage?.refresh_token
		},
		remember: !!currentUserCookie?.rememberMe
	});
};
