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
import {IRole, IUserStorageData} from '../models/user-data.interface';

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
	if (isRememberMeActive() || rememberMe) {
		setLocalStorage({name: STORAGE_KEYS.USER, value: userStorageData});
	} else {
		setSessionStorage({name: STORAGE_KEYS.USER, value: userStorageData});
	}
};

export const isRememberMeActive = (): boolean => {
	//if user not saved in local storage thats mean its in session storage
	return !!getLocalStorage({name: STORAGE_KEYS.USER});
};

export const getUserRolesFromStorage = (): IRole[] => {
	return getUserFromStorage()?.user?.roles || [];
};

export const removeUserDetailsFromStorages = (): void => {
	const {PERMISSIONS, USER} = STORAGE_KEYS;
	if (isRememberMeActive()) {
		removeLocalStorage({name: PERMISSIONS});
		removeLocalStorage({name: USER});
	} else {
		removeSessionStorage({name: PERMISSIONS});
		removeSessionStorage({name: USER});
	}
};
