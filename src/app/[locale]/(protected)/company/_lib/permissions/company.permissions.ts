import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const COMPANIES_PERMISSIONS = {
	canViewCompaniesList: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				isScreenVisible({key: SCREEN_KEYS.COMPANIES, screenVisibility: websiteSettings?.screen_visibility}) &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.COMPANIES_LIST],
					userPermissions
				})
		};
	},
	canCreateCompany: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COMPANIES_CREATE]
		};
	},
	canUpdateCompany: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COMPANIES_UPDATE]
		};
	},
	canDeleteCompany: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COMPANIES_DELETE]
		};
	}
};
