import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isSiteEmployer, isSiteManager} from '@users/_lib/utils/user-type';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';

export const JOBS_PERMISSIONS = {
	canViewJobsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {roles: userRoles} = user || {};
		const {screen_visibility} = websiteSettings || {};
		const isJobsVisible = isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.JOB});
		const requiredPermissions = [
			USER_PERMISSIONS.INTERVIEW_SCHEDULE,
			USER_PERMISSIONS.JOB_POST_TAB_VIEW,
			USER_PERMISSIONS.SUPER_ADMIN,
			USER_PERMISSIONS.EMPLOYER_ADMIN
		];

		return {
			isVisible:
				isJobsVisible &&
				hasPermissions({
					userPermissions: user.permissions,
					requiredPermissions
				}) &&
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
					isSiteEmployer({user}))
		};
	},
	canViewBudgetVacanciesPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {roles: userRoles, permissions} = user || {};
		const {screen_visibility} = websiteSettings || {};
		const isJobsVisible = isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.JOB_SCREEN});

		return {
			isVisible:
				isJobsVisible &&
				(isSiteEmployer({user}) ||
					hasRoles({
						userRoles,
						requiredRoles: [FIXED_ROLES_KEYS.HIRING_MANAGER.key, FIXED_ROLES_KEYS.RECRUITER.key]
					}) ||
					hasPermissions({
						userPermissions: permissions,
						requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST]
					}))
		};
	},
	canViewBudgetVacancyApprovalPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {job_vacancy_approver_cycle_enabled} = websiteSettings || {};
		const {roles: userRoles, permissions} = user || {};
		const {screen_visibility} = websiteSettings || {};
		const isJobsVisible = isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.JOB_SCREEN});

		return {
			isVisible:
				isJobsVisible &&
				!!job_vacancy_approver_cycle_enabled &&
				(isSiteEmployer({user}) ||
					hasRoles({
						userRoles,
						requiredRoles: [FIXED_ROLES_KEYS.HIRING_MANAGER.key, FIXED_ROLES_KEYS.RECRUITER.key]
					}) ||
					hasPermissions({
						userPermissions: permissions,
						requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST]
					}))
		};
	},
	canViewJobsRequisitionsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {screen_visibility} = websiteSettings || {};
		const {permissions: userPermissions, roles: userRoles} = user || {};
		const isJobsVisible = isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.JOB_SCREEN});

		return {
			isVisible:
				isJobsVisible &&
				isSiteEmployer({user}) &&
				hasPermissions({
					userPermissions,
					requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST]
				}) &&
				hasRoles({
					userRoles,
					requiredRoles: [
						FIXED_ROLES_KEYS.HIRING_MANAGER.key,
						FIXED_ROLES_KEYS.RECRUITER.key,
						FIXED_ROLES_KEYS.INTERVIEWER.key,
						FIXED_ROLES_KEYS.APPROVER.key
					]
				})
		};
	},
	canViewPublishedJobsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {screen_visibility} = websiteSettings || {};
		const {permissions: userPermissions, roles: userRoles} = user || {};
		const isJobsVisible = isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.JOB_SCREEN});

		return {
			isVisible:
				isJobsVisible &&
				isSiteEmployer({user}) &&
				hasPermissions({
					userPermissions,
					requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST]
				}) &&
				hasRoles({
					userRoles,
					requiredRoles: [FIXED_ROLES_KEYS.RECRUITER.key, FIXED_ROLES_KEYS.HIRING_MANAGER.key]
				})
		};
	}
};
