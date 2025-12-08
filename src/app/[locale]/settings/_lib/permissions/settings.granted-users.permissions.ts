import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IWebsiteSettings} from '../models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const GRANTED_USERS_PERMISSIONS = {
	canViewGrantedUsersSettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions} = user || {};
		const {delegation_feature} = websiteSettings || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.ADMINS_LIST],
					userPermissions: permissions || []
				}) && !!delegation_feature
		};
	},
	canEditGrantedUsers: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ADMINS_UPDATE]
	})
};
