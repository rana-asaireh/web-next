import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isSiteEmployer, isSuperAdmin} from '@users/_lib/utils/user-type';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasRoles} from '@users/_lib/utils/user-permissions';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const JOBS_INTERVIEWS_PERMISSIONS = {
	canViewInterviewsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.INTERVIEW_SCHEDULE],
			requiredRoles: [FIXED_ROLES_KEYS.INTERVIEWER.key],
			isVisible: isSiteEmployer({user})
		};
	},
	canViewUpcomingInterviewsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST],
			requiredRoles: [
				FIXED_ROLES_KEYS.RECRUITER.key,
				FIXED_ROLES_KEYS.HIRING_MANAGER.key,
				FIXED_ROLES_KEYS.INTERVIEWER.key
			],
			isVisible: isSiteEmployer({user})
		};
	},
	canViewScheduledInterviewsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST],
			requiredRoles: [
				FIXED_ROLES_KEYS.RECRUITER.key,
				FIXED_ROLES_KEYS.HIRING_MANAGER.key,
				FIXED_ROLES_KEYS.INTERVIEWER.key
			],
			isVisible: isSiteEmployer({user})
		};
	},
	canViewSuggestedDatesRequestsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {enable_interviewer_suggested_dates} = websiteSettings || {};
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				(!!enable_interviewer_suggested_dates &&
					(isSiteEmployer({user}) ||
						hasRoles({
							userRoles: user.roles,
							requiredRoles: [FIXED_ROLES_KEYS.INTERVIEWER.key]
						}))) ||
				isSuperAdmin({userPermissions})
		};
	},
	canViewPendingInterviewSchedulingPage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.INTERVIEW_SCHEDULE]
		};
	},
	canViewCompletedInterviewsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		return {
			requiredRoles: [
				FIXED_ROLES_KEYS.INTERVIEWER.key,
				FIXED_ROLES_KEYS.HIRING_MANAGER.key,
				FIXED_ROLES_KEYS.RECRUITER.key
			],
			requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST],
			isVisible: isSiteEmployer({user})
		};
	}
};
