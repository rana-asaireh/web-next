import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IWebsiteSettings} from '../models/website-settings.interface';

export const GRANTED_USERS_PERMISSIONS = {
	canViewGrantedUsersSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_LIST],
		isVisible: !!websiteSettings?.delegation_feature
	}),
	canEditGrantedUsers: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_UPDATE]
	})
};
