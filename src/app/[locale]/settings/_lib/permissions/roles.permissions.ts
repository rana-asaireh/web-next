import {USER_PERMISSIONS} from '@/app/[locale]/(users)/_lib/constants/user-permissions.constant';

export const ROLES_PERMISSIONS = {
	ROLES_LIST: (): string[] => {
		return [USER_PERMISSIONS.SUPER_ADMIN, USER_PERMISSIONS.ROLES_LIST];
	},
	ROLES_CREATE: (): string[] => {
		return [USER_PERMISSIONS.SUPER_ADMIN, USER_PERMISSIONS.ROLES_CREATE];
	},
	ROLES_UPDATE: (): string[] => {
		return [USER_PERMISSIONS.SUPER_ADMIN, USER_PERMISSIONS.ROLES_UPDATE];
	},
	ROLES_DELETE: (): string[] => {
		return [USER_PERMISSIONS.SUPER_ADMIN, USER_PERMISSIONS.ROLES_DELETE];
	}
};
