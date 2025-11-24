import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const GRANTED_USERS_PERMISSIONS = {
	canViewGrantedUsersSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_LIST]
	}),
	canEditGrantedUsers: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_UPDATE]
	})
};
