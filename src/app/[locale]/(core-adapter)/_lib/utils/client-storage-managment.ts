import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {
	getLocalStorage,
	getSessionStorage,
	removeLocalStorage,
	removeSessionStorage,
	setLocalStorage,
	setSessionStorage
} from '@bloovo/web-core/utils';
import {setCurrentUser, getCurrentUser} from '@users/_lib/utils/users-management';

/**
 * Stores user in either localStorage (if remember=true)
 * or sessionStorage (if remember=false).
 */
export const setUserDataStorage = ({
	user,
	remember
}: {
	user: {user?: IUserFullData; token: string; refresh_token: string};
	remember: boolean;
}): void => {
	if (remember) {
		// Set user data in local storage to sync with angular project
		setLocalStorage({
			name: 'user',
			value: user
		});
	} else {
		setSessionStorage({
			name: 'user',
			value: user
		});
	}
};

export const removeUserDataFromStorage = (): void => {
	removeLocalStorage({name: 'user'});
	removeSessionStorage({name: 'user'});
};

// TODO: use openid library to manage sso data in storage instead of managing it manually like this.
export const removeSsoDataFromStorage = (): void => {
	removeLocalStorage({name: 'access_token'});
	removeSessionStorage({name: 'access_token'});
	removeLocalStorage({name: 'id_token'});
	removeSessionStorage({name: 'id_token'});
	removeLocalStorage({name: 'expires_at'});
	removeSessionStorage({name: 'expires_at'});
	removeLocalStorage({name: 'auth_state_control'});
	removeSessionStorage({name: 'auth_state_control'});
};
/**
 * Checks if user data exists in either localStorage or sessionStorage.
 * @returns true if user data exists in storage, false otherwise.
 */
export const hasUserInStorage = (): boolean => {
	const localUser = getLocalStorage({name: 'user'});
	const sessionUser = getSessionStorage({name: 'user'});

	return !!(localUser || sessionUser);
};

/**
 * Updates user data in both cookie and storage (local or session based on rememberMe).
 *
 * @param newUserData - Partial user data to update
 * @param user - current user data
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

	if (!currentUserCookie) return;

	await setCurrentUser({
		userData: {...currentUserCookie, ...newUserData},
		remember
	});

	setUserDataStorage({
		user: {
			user: {...user, ...newUserData} as IUserFullData,
			token: currentUserCookie.accessToken,
			refresh_token: currentUserCookie.refreshToken
		},
		remember
	});
};
