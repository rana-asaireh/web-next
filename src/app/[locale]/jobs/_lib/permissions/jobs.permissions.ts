import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {
	IAdminUserData,
	IUserFullData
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
	canViewJobsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {roles: userRoles} = user || {};

		return {
			requiredPermissions: [
				USER_PERMISSIONS.INTERVIEW_SCHEDULE,
				USER_PERMISSIONS.JOB_POST_TAB_VIEW,
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.EMPLOYER_ADMIN
			],
			isVisible:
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
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {roles: userRoles, permissions} = user || {};

		return {
			isVisible:
				isSiteEmployer({user}) ||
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

		return {
			isVisible:
				!!job_vacancy_approver_cycle_enabled &&
				(isSiteEmployer({user}) ||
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
					}))
		};
	},
	canViewJobsRequisitionsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		return {
			requiredRoles: [
				FIXED_ROLES_KEYS.HIRING_MANAGER.key,
				FIXED_ROLES_KEYS.RECRUITER.key,
				FIXED_ROLES_KEYS.INTERVIEWER.key,
				FIXED_ROLES_KEYS.APPROVER.key
			],
			requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST],
			isVisible: isSiteEmployer({user})
		};
	},
	canViewPublishedJobsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST],
			requiredRoles: [
				FIXED_ROLES_KEYS.RECRUITER.key,
				FIXED_ROLES_KEYS.HIRING_MANAGER.key
			],
			isVisible: isSiteEmployer({user})
		};
	},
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
	},
	canViewSharedProfilesPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions, can_receive_applicant} =
			(user as IAdminUserData) || {};

		return {
			isVisible:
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
		};
	},
	canViewSharedOffersPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions, roles: userRoles} = user || {};

		return {
			isVisible:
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
						requiredPermissions: [
							USER_PERMISSIONS.JOB_POST_TAB_VIEW
						],
						userPermissions
					}))
		};
	},
	canViewSharedApplicantsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			requiredRoles: [
				FIXED_ROLES_KEYS.HIRING_MANAGER.key,
				FIXED_ROLES_KEYS.RECRUITER.key,
				FIXED_ROLES_KEYS.OFFICER.key
			],
			isVisible: isSuperAdmin({userPermissions}) || isSiteEmployer({user})
		};
	},
	// Jobseeker Jobs Menu Items
	canViewJobseekerAllJobsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: !websiteSettings?.hide_jobs_from_candidate_side
	}),
	canViewJobseekerMyJobsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: !websiteSettings?.hide_jobs_from_candidate_side
	}),
	canViewJobseekerReferredCandidatesPage: ({
		user,
		websiteSettings
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: !!(
			websiteSettings?.show_referred_candidates_from_candidate_side &&
			user?.is_internal
		)
	}),
	canViewJobseekerSuggestedJobsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: websiteSettings?.show_job_suggestions
	})
};
