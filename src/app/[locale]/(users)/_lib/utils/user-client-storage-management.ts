'use client';

import {
	getLocalStorage,
	getSessionStorage,
	removeLocalStorage,
	removeSessionStorage,
	setLocalStorage,
	setSessionStorage
} from '@bloovo/web-core/utils';
import {STORAGE_KEYS} from '../constants/constants';
import {IUserStorageData} from '../models/user-data.interface';

export const getUserFromStorage = (): IUserStorageData | null => {
	return (getLocalStorage({
		name: STORAGE_KEYS.USER
	}) ||
		getSessionStorage({
			name: STORAGE_KEYS.USER
		})) as IUserStorageData | null;
};

export const setCurrentUserInStorage = ({
	userStorageData,
	rememberMe = false // this only used when login
}: {
	userStorageData: IUserStorageData;
	rememberMe?: boolean;
}): void => {
	if (rememberMe) {
		setLocalStorage({name: STORAGE_KEYS.USER, value: userStorageData});
	} else {
		setSessionStorage({name: STORAGE_KEYS.USER, value: userStorageData});
	}
};

export const removeUserDetailsFromStorages = (): void => {
	const {PERMISSIONS, USER} = STORAGE_KEYS;
	removeLocalStorage({name: PERMISSIONS});
	removeLocalStorage({name: USER});
	removeSessionStorage({name: PERMISSIONS});
	removeSessionStorage({name: USER});
};
