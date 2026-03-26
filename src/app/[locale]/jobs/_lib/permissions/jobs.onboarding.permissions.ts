import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IAdminUserData, IUserFullData} from '@users/_lib/models/user-data.interface';
import {isSiteEmployer, isSuperAdmin} from '@users/_lib/utils/user-type';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';

export const JOBS_ONBOARDING_PERMISSIONS = {
	canViewSharedProfilesPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions, can_receive_applicant} = (user as IAdminUserData) || {};
		const {screen_visibility} = websiteSettings || {};
		const isPageVisible = isScreenVisible({
			screenVisibility: screen_visibility,
			key: SCREEN_KEYS.SHARED_PROFILE_SCREEN
		});

		return {
			isVisible:
				isPageVisible &&
				((hasRoles({
					userRoles: user.roles,
					requiredRoles: [FIXED_ROLES_KEYS.HIRING_MANAGER.key]
				}) &&
					can_receive_applicant) ||
					isSuperAdmin({userPermissions}) ||
					isSiteEmployer({user}) ||
					hasPermissions({
						requiredPermissions: [USER_PERMISSIONS.JOB_POST_TAB_VIEW],
						userPermissions
					}))
		};
	},
	canViewSharedApplicantsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};
		const {screen_visibility} = websiteSettings || {};
		const isPageVisible = isScreenVisible({
			screenVisibility: screen_visibility,
			key: SCREEN_KEYS.SHARED_APPLICANTS_SCREEN
		});

		return {
			isVisible:
				isPageVisible &&
				(isSuperAdmin({userPermissions}) ||
					isSiteEmployer({user}) ||
					hasRoles({
						userRoles: user.roles,
						requiredRoles: [
							FIXED_ROLES_KEYS.HIRING_MANAGER.key,
							FIXED_ROLES_KEYS.RECRUITER.key,
							FIXED_ROLES_KEYS.OFFICER.key
						]
					}))
		};
	}
};
