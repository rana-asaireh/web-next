import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {SCREEN_KEYS} from '@settings/_lib/constants/screen-visibility';
import {isScreenVisible} from '@settings/_lib/utils/screen-visibility';

export const AGENCY_PERMISSIONS = {
	canViewAgencyPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions} = user || {};
		const {screen_visibility} = websiteSettings || {};

		return {
			isVisible:
				!isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.AGENCIES}) &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.AGENCY_LIST],
					userPermissions: permissions
				}) &&
				!websiteSettings?.multi_employer_enabled
		};
	}
};
