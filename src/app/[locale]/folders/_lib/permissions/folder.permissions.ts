import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const FOLDERS_PERMISSIONS = {
	canViewFolderPage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.FOLDERS_LIST]
		};
	}
};
