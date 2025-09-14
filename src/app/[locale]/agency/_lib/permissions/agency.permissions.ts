import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const AGENCY_PERMISSIONS = {
	IS_VIEW_AGENCY_PAGE: ({
		user,
		websiteSettings
	}: {
		user: IUserLoginData;
		websiteSettings?: IWebsiteSettings;
	}): boolean => {
		const {permissions} = user || {};

		return (
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.AGENCY_LIST],
				userPermissions: permissions
			}) && !websiteSettings?.multi_employer_enabled
		);
	}
};
