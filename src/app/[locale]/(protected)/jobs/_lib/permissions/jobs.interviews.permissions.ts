import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isSiteEmployer, isSuperAdmin} from '@users/_lib/utils/user-type';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';

export const JOBS_INTERVIEWS_PERMISSIONS = {
	canViewInterviewsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions, roles: userRoles} = user || {};
		const {screen_visibility} = websiteSettings || {};
		const isInterviewsVisible = isScreenVisible({
			screenVisibility: screen_visibility,
			key: SCREEN_KEYS.INTERVIEWS_SCREEN
		});

		return {
			isVisible:
				isInterviewsVisible &&
				(hasRoles({userRoles, requiredRoles: [FIXED_ROLES_KEYS.INTERVIEWER.key]}) ||
					isSiteEmployer({user}) ||
					hasPermissions({
						userPermissions,
						requiredPermissions: [USER_PERMISSIONS.INTERVIEW_SCHEDULE]
					}) ||
					(!!websiteSettings?.allow_hiring_managers_group_as_interviewers &&
						hasRoles({userRoles: user.roles, requiredRoles: [FIXED_ROLES_KEYS.HIRING_MANAGER.key]})))
		};
	},
	canViewUpcomingInterviewsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions, roles: userRoles} = user || {};
		const {screen_visibility} = websiteSettings || {};
		const isInterviewsVisible = isScreenVisible({
			screenVisibility: screen_visibility,
			key: SCREEN_KEYS.INTERVIEWS_SCREEN
		});

		return {
			isVisible:
				isInterviewsVisible &&
				(isSiteEmployer({user}) ||
					hasRoles({
						userRoles,
						requiredRoles: [
							FIXED_ROLES_KEYS.RECRUITER.key,
							FIXED_ROLES_KEYS.HIRING_MANAGER.key,
							FIXED_ROLES_KEYS.INTERVIEWER.key
						]
					}) ||
					hasPermissions({
						userPermissions,
						requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST]
					}))
		};
	},
	canViewScheduledInterviewsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions, roles: userRoles} = user || {};
		const {screen_visibility} = websiteSettings || {};
		const isInterviewsVisible = isScreenVisible({
			screenVisibility: screen_visibility,
			key: SCREEN_KEYS.INTERVIEWS_SCREEN
		});

		return {
			isVisible:
				isInterviewsVisible &&
				(isSiteEmployer({user}) ||
					hasRoles({
						userRoles,
						requiredRoles: [
							FIXED_ROLES_KEYS.RECRUITER.key,
							FIXED_ROLES_KEYS.HIRING_MANAGER.key,
							FIXED_ROLES_KEYS.INTERVIEWER.key
						]
					}) ||
					hasPermissions({
						userPermissions,
						requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST]
					}))
		};
	},
	canViewSuggestedDatesRequestsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};
		const {screen_visibility, allow_hiring_managers_group_as_interviewers, enable_interviewer_suggested_dates} =
			websiteSettings || {};
		const isInterviewsVisible = isScreenVisible({
			screenVisibility: screen_visibility,
			key: SCREEN_KEYS.INTERVIEWS_SCREEN
		});

		return {
			isVisible:
				isInterviewsVisible &&
				((!!enable_interviewer_suggested_dates &&
					(isSiteEmployer({user}) ||
						hasRoles({
							userRoles: user.roles,
							requiredRoles: [FIXED_ROLES_KEYS.INTERVIEWER.key]
						}))) ||
					isSuperAdmin({userPermissions}) ||
					(!!allow_hiring_managers_group_as_interviewers &&
						hasRoles({userRoles: user.roles, requiredRoles: [FIXED_ROLES_KEYS.HIRING_MANAGER.key]})))
		};
	},
	canViewPendingInterviewSchedulingPage: ({
		user,
		websiteSettings
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions = []} = user || {};
		const {screen_visibility} = websiteSettings || {};
		const isInterviewsVisible = isScreenVisible({
			screenVisibility: screen_visibility,
			key: SCREEN_KEYS.INTERVIEWS_SCREEN
		});

		return {
			isVisible:
				isInterviewsVisible &&
				hasPermissions({
					userPermissions,
					requiredPermissions: [USER_PERMISSIONS.INTERVIEW_SCHEDULE]
				})
		};
	},
	canViewCompletedInterviewsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions, roles: userRoles} = user || {};
		const {screen_visibility} = websiteSettings || {};
		const isInterviewsVisible = isScreenVisible({
			screenVisibility: screen_visibility,
			key: SCREEN_KEYS.INTERVIEWS_SCREEN
		});

		return {
			isVisible:
				isInterviewsVisible &&
				(isSiteEmployer({user}) ||
					hasRoles({
						userRoles,
						requiredRoles: [
							FIXED_ROLES_KEYS.INTERVIEWER.key,
							FIXED_ROLES_KEYS.HIRING_MANAGER.key,
							FIXED_ROLES_KEYS.RECRUITER.key
						]
					}) ||
					hasPermissions({
						userPermissions,
						requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST]
					}))
		};
	}
};
