import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isSiteEmployer} from '@users/_lib/utils/user-type';

export const BRANDING_THEME_PERMISSIONS = {
	canViewBrandingThemePage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => ({
		isVisible:
			!isSiteEmployer({user}) &&
			hasPermissions({
				userPermissions: user.permissions,
				requiredPermissions: [
					USER_PERMISSIONS.THEME_SETTINGS_LIST,
					USER_PERMISSIONS.SUPER_ADMIN
				]
			})
	}),
	canUpdateBrandingThemeForm: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.THEME_SETTINGS_UPDATE,
			USER_PERMISSIONS.SUPER_ADMIN
		]
	})
};
