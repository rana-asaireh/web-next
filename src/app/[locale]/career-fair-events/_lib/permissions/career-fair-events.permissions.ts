import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isEmployerUser} from '@users/_lib/utils/user-type';

export const CAREER_FAIR_EVENTS_PERMISSIONS = {
	IS_VIEW_CAREER_FAIR_EVENTS_PAGE: ({
		user,
		websiteSettings
	}: {
		user: IUserLoginData;
		websiteSettings?: IWebsiteSettings;
	}): boolean => {
		const {permissions} = user || {};

		return !!(
			(!isEmployerUser({user}) &&
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.CAREER_FAIR_EVENTS_LIST
					],
					userPermissions: permissions
				})) ||
			(isEmployerUser({user}) &&
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.CAREER_FAIR_FEATURE_ENABLED
					],
					userPermissions: permissions
				}) &&
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.CAREER_FAIR_EVENTS_LIST
					],
					userPermissions: permissions
				}) &&
				websiteSettings?.career_fair_enabled)
		);
	}
};
