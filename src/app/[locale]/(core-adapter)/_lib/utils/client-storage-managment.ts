import {IUserStorageValue} from '@users/_lib/models/user-data.interface';
import {
	getLocalStorage,
	getSessionStorage,
	removeLocalStorage,
	removeSessionStorage,
	setLocalStorage,
	setSessionStorage
} from '@bloovo/web-core/utils';

/**
 * Gets user data from localStorage (if remember=true) or sessionStorage (if remember=false).
 */
export const getUserDataStorage = ({remember}: {remember: boolean}): IUserStorageValue =>
	(remember ? getLocalStorage : getSessionStorage)({name: 'user'}) as IUserStorageValue;

/**
 * Stores user in either localStorage (if remember=true)
 * or sessionStorage (if remember=false).
 */
export const setUserDataStorage = ({user, remember}: {user: IUserStorageValue; remember: boolean}): void => {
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

/**
 * Checks if user data exists in either localStorage or sessionStorage.
 * @returns true if user data exists in storage, false otherwise.
 */
export const hasUserInStorage = (): boolean => {
	const localUser = getLocalStorage({name: 'user'});
	const sessionUser = getSessionStorage({name: 'user'});

	return !!(localUser || sessionUser);
};
