import {findFirstAccessibleRoute} from '@auth/_lib/utils/accessible-routes';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';
import {ADMIN_JOBS_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {JOBS_INTERVIEWS_PERMISSIONS} from '@jobs/_lib/permissions/jobs.interviews.permissions';
import {JOBS_ONBOARDING_PERMISSIONS} from '@jobs/_lib/permissions/jobs.onboarding.permissions';
import {JOBS_PERMISSIONS} from '@jobs/_lib/permissions/jobs.permissions';
import {GRADUATES_ROUTES} from '@graduates/_lib/constants/routes.constants';
import {GRADUATE_SEARCH_PERMISSIONS} from '@graduates/_lib/permissions/graduates.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {mainSideNavLinkAdminUser} from '@theme/_lib/components/kb-main-layout/utils/main-side-nav-links';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {IJobseekerUserData, IUserFullData} from '@users/_lib/models/user-data.interface';
import {getUserRoleKeys} from '@users/_lib/utils/user-permissions';
import {USER_DEFAULT_PAGE_MAP} from '@auth/_lib/constants/constants';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';

export const getAdminFixedRoleDefaultPage = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings: IWebsiteSettings;
}): string | undefined => {
	const roleKeys = new Set(getUserRoleKeys({userRoles: user.roles}));
	const context = {user, websiteSettings};

	// Keep your specific role checks for clarity
	const isRecruiter = roleKeys.has(FIXED_ROLES_KEYS.RECRUITER.key);
	const isOfficer = roleKeys.has(FIXED_ROLES_KEYS.OFFICER.key);
	const isInterviewer = roleKeys.has(FIXED_ROLES_KEYS.INTERVIEWER.key);
	const isBusinessPartner = roleKeys.has(FIXED_ROLES_KEYS.BUSINESS_PARTNER.key);
	const isHiringManager = roleKeys.has(FIXED_ROLES_KEYS.HIRING_MANAGER.key);
	const isHiringManagerWithoutRecruiter = isHiringManager && !isRecruiter;

	/**
	 * Rules are defined in order of priority.
	 * The first rule where 'condition' is true and 'isVisible' is true will be returned.
	 */
	const routeRules = [
		{
			condition: isHiringManagerWithoutRecruiter,
			check: () => JOBS_ONBOARDING_PERMISSIONS.canViewSharedProfilesPage(context),
			route: ADMIN_JOBS_ROUTES.SHARED_PROFILES
		},
		{
			condition: isHiringManagerWithoutRecruiter,
			check: () => JOBS_PERMISSIONS.canViewJobsRequisitionsPage(context),
			route: ADMIN_JOBS_ROUTES.JOBS_REQUISITIONS
		},
		{
			condition: isRecruiter,
			check: () => JOBS_PERMISSIONS.canViewBudgetVacanciesPage(context),
			route: ADMIN_JOBS_ROUTES.BUDGET_VACANCIES
		},
		{
			condition: isOfficer,
			check: () => JOBS_ONBOARDING_PERMISSIONS.canViewSharedApplicantsPage(context),
			route: ADMIN_JOBS_ROUTES.SHARED_APPLICANTS_PENDING
		},
		{
			condition: isInterviewer,
			check: () => JOBS_INTERVIEWS_PERMISSIONS.canViewUpcomingInterviewsPage(context),
			route: ADMIN_JOBS_ROUTES.INTERVIEWS_UPCOMING
		},
		{
			condition: isBusinessPartner,
			check: () => JOBS_PERMISSIONS.canViewPublishedJobsPage(context),
			route: ADMIN_JOBS_ROUTES.PUBLISHED_JOBS
		}
	];

	// Find the first matching rule and return its route
	const match = routeRules.find((rule) => rule.condition && rule.check().isVisible);

	return match?.route;
};

export const getAdminDefaultPagePath = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings: IWebsiteSettings;
}): string => {
	if (DASHBOARD_PERMISSIONS.canViewDashboardPage(user, websiteSettings).isVisible) {
		return DASHBOARD_ROUTES.DASHBOARD(user);
	}

	const fixedRolePath = getAdminFixedRoleDefaultPage({user, websiteSettings});
	if (fixedRolePath) {
		return fixedRolePath;
	}

	return (
		findFirstAccessibleRoute(mainSideNavLinkAdminUser({t: () => '', user, websiteSettings}), user) ??
		ANGULAR_ROUTES.ADMIN_NO_PERMISSION
	);
};

export const getJobSeekerDefaultPagePath = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): string => {
	const jobSeeker = user as IJobseekerUserData;
	//TODO: we will use guard when refactor jobseeker pages
	if (!jobSeeker.confirmation_date) {
		return JOBSEEKER_ROUTES.CONSENT_CONFIRMATION;
	}
	if (jobSeeker.completed) {
		if (
			isScreenVisible({
				key: SCREEN_KEYS.MY_PROFILE,
				screenVisibility: websiteSettings?.screen_visibility
			})
		) {
			return JOBSEEKER_ROUTES.PROFILE;
		}

		if (websiteSettings?.hide_jobs_from_candidate_side) {
			return JOBSEEKER_ROUTES.MY_JOBS;
		} else {
			return JOBSEEKER_ROUTES.ALL_JOBS;
		}
	}
	if (jobSeeker.registration_form) {
		return jobSeeker.registration_form.dynamic_registration_form
			? JOBSEEKER_ROUTES.DYNAMIC_REGISTRATION
			: JOBSEEKER_ROUTES.COMPLETE_REGISTRATION;
	}

	return JOBSEEKER_ROUTES.REGISTRATION_FORMS_LIST;
};

export const getCompanyDefaultPagePath = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings: IWebsiteSettings;
}): string => {
	if (
		GRADUATE_SEARCH_PERMISSIONS.canViewGraduateSearchPage({
			user,
			websiteSettings
		}).isVisible
	) {
		return GRADUATES_ROUTES.LIST;
	}

	return '';
};

export const getAgencyDefaultPagePath = ({user}: {user: IUserFullData}): string => {
	if (!AGENCY_PERMISSIONS.canViewAgencyDetails({user}).isVisible) {
		return '';
	}

	return AGENCY_ROUTES.AGENCY_SHARED_JOBS(user._id);
};

export const getUserDefaultPage = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings: IWebsiteSettings;
}): string => {
	return USER_DEFAULT_PAGE_MAP[user.type as keyof typeof USER_DEFAULT_PAGE_MAP]({user, websiteSettings});
};
