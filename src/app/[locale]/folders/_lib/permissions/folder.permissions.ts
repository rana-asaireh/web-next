import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const FOLDERS_PERMISSIONS = {
	canViewFoldersPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.FOLDERS_LIST]
	}),
	canCreateFolder: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.FOLDERS_CREATE]
	}),
	canUpdateFolder: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.FOLDERS_UPDATE]
	}),
	canDeleteFolder: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.FOLDERS_DELETE]
	})
};
