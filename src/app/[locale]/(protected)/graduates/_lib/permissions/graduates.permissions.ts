import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {isCompany} from '@users/_lib/utils/user-type';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const GRADUATE_SEARCH_PERMISSIONS = {
	canViewGraduateSearchPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {screen_visibility} = websiteSettings || {};

		return {
			isVisible:
				isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.GRADUATES}) &&
				(hasPermissions({
					requiredPermissions: [],
					userPermissions: user?.permissions
				}) ||
					isCompany({userType: user.type}))
		};
	}
};
