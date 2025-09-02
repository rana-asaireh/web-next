import {USER_PERMISSIONS} from '@/app/[locale]/(users)/_lib/constants/user-permissions.constant';

export const DICTIONARY_PERMISSIONS = {
	DICTIONARY_LIST: (): string[] => {
		return [USER_PERMISSIONS.DICTIONARY_LIST];
	},
	DICTIONARY_CREATE: (): string[] => {
		return [USER_PERMISSIONS.DICTIONARY_CREATE];
	},
	DICTIONARY_UPDATE: (): string[] => {
		return [USER_PERMISSIONS.DICTIONARY_UPDATE];
	},
	DICTIONARY_DELETE: (): string[] => {
		return [USER_PERMISSIONS.DICTIONARY_DELETE];
	},
	DICTIONARY_SYNC: (): string[] => {
		return [USER_PERMISSIONS.DICTIONARY_SYNC];
	}
};
