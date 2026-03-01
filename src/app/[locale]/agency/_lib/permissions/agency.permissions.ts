import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions, hasSuperAdminPermission} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const AGENCY_PERMISSIONS = {
	canViewAgencyPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions} = user || {};

		return {
			isVisible:
				!websiteSettings?.multi_employer_enabled &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.AGENCY_LIST],
					userPermissions: permissions
				})
		};
	},

	canCreateAgency: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.AGENCY_CREATE]
		};
	},
	canUpdateAgency: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.AGENCY_UPDATE]
		};
	},
	canDeleteRestoreAgency: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.AGENCY_DELETE]
		};
	},
	canViewAgencyDetails: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions, type} = user || {};

		return {
			isVisible: hasSuperAdminPermission({userPermissions}) || type === 'Agency'
		};
	}
};
