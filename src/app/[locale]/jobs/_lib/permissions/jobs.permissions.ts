import {
	IAdminUserData,
	IUserLoginData
} from '@users/_lib/models/user-data.interface';
import {
	isSiteEmployer,
	isSiteManager,
	isSuperAdmin
} from '@users/_lib/utils/user-type';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const JOBS_PERMISSIONS = {
	VIEW_JOBS_PAGE_PERMISSIONS: [
		USER_PERMISSIONS.INTERVIEW_SCHEDULE,
		USER_PERMISSIONS.JOB_POST_TAB_VIEW,
		USER_PERMISSIONS.SUPER_ADMIN,
		USER_PERMISSIONS.EMPLOYER_ADMIN
	],
	IS_VIEW_JOBS_PAGE: ({user}: {user: IUserLoginData}): boolean => {
		const {roles: userRoles} = user || {};

		return (
			!isSiteManager({
				user
			}) &&
			(hasRoles({
				userRoles,
				requiredRoles: [
					FIXED_ROLES_KEYS.HIRING_MANAGER.key,
					FIXED_ROLES_KEYS.RECRUITER.key,
					FIXED_ROLES_KEYS.OFFICER.key,
					FIXED_ROLES_KEYS.INTERVIEWER.key
				]
			}) ||
				isSiteEmployer({
					user
				}))
		);
	},
	IS_VIEW_BUDGET_VACANCIES: ({user}: {user: IUserLoginData}): boolean => {
		const {roles: userRoles, permissions} = user || {};

		return (
			isSiteEmployer({
				user
			}) ||
			hasRoles({
				userRoles,
				requiredRoles: [
					FIXED_ROLES_KEYS.HIRING_MANAGER.key,
					FIXED_ROLES_KEYS.RECRUITER.key
				]
			}) ||
			hasPermissions({
				userPermissions: permissions,
				requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST]
			})
		);
	},
	IS_VIEW_SUGGESTED_DATES_REQUESTS: ({
		user,
		websiteSettings
	}: {
		user: IUserLoginData;
		websiteSettings?: IWebsiteSettings;
	}): boolean => {
		const {enable_interviewer_suggested_dates} = websiteSettings || {};
		const {permissions: userPermissions} = user || {};

		return (
			(!!enable_interviewer_suggested_dates &&
				(isSiteEmployer({user}) ||
					hasRoles({
						userRoles: user.roles,
						requiredRoles: [FIXED_ROLES_KEYS.INTERVIEWER.key]
					}))) ||
			isSuperAdmin({userPermissions})
		);
	},
	IS_VIEW_SHARED_PROFILE_PAGE: ({user}: {user: IUserLoginData}): boolean => {
		const {permissions: userPermissions, can_receive_applicant} =
			(user as IAdminUserData) || {};

		return (
			(hasRoles({
				userRoles: user.roles,
				requiredRoles: [FIXED_ROLES_KEYS.HIRING_MANAGER.key]
			}) &&
				can_receive_applicant) ||
			isSuperAdmin({userPermissions}) ||
			isSiteEmployer({user}) ||
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.JOB_POST_TAB_VIEW],
				userPermissions
			})
		);
	},
	IS_VIEW_SHARED_OFFERS_PAGE: ({user}: {user: IUserLoginData}): boolean => {
		const {permissions: userPermissions, roles: userRoles} = user || {};

		return (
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
		);
	}
};
