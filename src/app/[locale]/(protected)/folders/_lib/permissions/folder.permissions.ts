import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const FOLDERS_PERMISSIONS = {
	canViewFoldersPage: ({
		websiteSettings,
		user
	}: {
		websiteSettings?: IWebsiteSettings;
		user?: IUserFullData;
	}): IKbProtectedItem => {
		const {screen_visibility} = websiteSettings || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.FOLDERS_LIST],
			isVisible:
				isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.FOLDERS}) &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.FOLDERS_LIST],
					userPermissions: user?.permissions || []
				})
		};
	},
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
