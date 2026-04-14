import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isSiteEmployer, isSiteManager, isSuperAdmin} from '@users/_lib/utils/user-type';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';

export const JOBS_OFFERS_PERMISSIONS = {
	canViewSharedOffersPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions, roles: userRoles} = user || {};
		const {screen_visibility} = websiteSettings || {};
		const isPageVisible = isScreenVisible({
			screenVisibility: screen_visibility,
			key: SCREEN_KEYS.SHARED_OFFERS_SCREEN
		});

		return {
			isVisible:
				isPageVisible &&
				!isSiteManager({user}) &&
				(hasRoles({
					userRoles,
					requiredRoles: [
						FIXED_ROLES_KEYS.HIRING_MANAGER.key,
						FIXED_ROLES_KEYS.RECRUITER.key,
						FIXED_ROLES_KEYS.OFFICER.key,
						FIXED_ROLES_KEYS.INTERVIEWER.key
					]
				}) ||
					isSuperAdmin({userPermissions}) ||
					isSiteEmployer({user}) ||
					hasPermissions({
						requiredPermissions: [USER_PERMISSIONS.JOB_POST_TAB_VIEW],
						userPermissions
					}))
		};
	}
};
