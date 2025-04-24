import {isAllowedToAccessEmployerProfile} from '@users/employer/profile/_guards/guard';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {ROUTES} from '@auth/_lib/constants/constants';
import {isAllowedToAccessEmployerEditProfile} from '@users/employer/edit-profile/_guards/guard';
import {isAllowedToAccessEmployerRegistration} from '@auth/employer-registration/_guards/guard';
import {JOBS_ROUTES, PUBLIC_JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {
	EMPLOYEES_SETTINGS_ROUTES,
	JOB_TEMPLATE_SETTINGS_ROUTES,
	LOOKUPS,
	OFFER_SETTINGS_ROUTES,
	SETTINGS_ROUTES
} from '@settings/_lib/constants/constants';
import {isAllowedToAccessEmployerJobsList} from '@jobs/list/_guards/guard';
import {isAllowedToAccessCandidateSearch} from '@/app/[locale]/search/candidate/_guards/guard';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';
import {isAllowedToAccessEmployerAddJob} from '@jobs/add-job/_guards/guards';
import {isAllowedToAccessCandidateSearchList} from '@search/candidate-search-list/_guards/guard';
import {isAllowedToAccessJobApplicationHiringProcess} from '@jobs/hiring-process/[application-id]/_guards/guard';
import {isAllowedToAccessEmployerRegistrationSuccessfullyCompleted} from '@emails/email-checkpoint/employer-registration-completed/_guards/guard';
import {isAllowedToAccessApplications} from '@jobs/[jobId]/applications/_guards/guard';
import {isAllowedToAccessEmployerProfileShowProfile} from '@users/jobseeker/profile/[jobseekerId]/_guards/guard';
import {isAllowedToAccessEmployerSuggestedCandidates} from '@jobs/[jobId]/suggested-candidates/_guards/guard';
import {isAllowedToAccessPasswordAndSecurity} from '@settings/security/_guards/gaurd';
import {isAllowedToAccessDashboard} from '@locale/dashboard/_guards/guards';
import {DASHBOARD_ROUTES} from '@locale/dashboard/_lib/constants/constants';
import {isAllowedToAccessJobTemplatesSettings} from '@settings/job-templates/list/_guards/gaurd';
import {isAllowedToAccessNewJobTemplateSettings} from '@settings/job-templates/add-job-template/_guards/gaurd';
import {isAllowedToAccessEditJobTemplateSettings} from '@settings/job-templates/edit-job-template/[jobTemplateId]/_guards/guards';
import {isAllowedToAccessTopKeywordsSearch} from '@locale/dashboard/top-keywords-search/guards/guard';
import {isAllowedToAccessLocationsSettings} from '@settings/locations/list/_guards/gaurd';
import {isAllowedToAccessDashboardVacanciesDetails} from '@locale/dashboard/dashboard-vacancy-analytics-details/guards/guards';
import {isAllowedToAccessEditOfferLettersSettings} from '@settings/offer-letters/edit-offer-letter/[offerLetterId]/_guards/gaurd';
import {isAllowedToAccessOfferLettersSettings} from '@settings/offer-letters/list/_guards/gaurd';
import {isAllowedToAccessAddOfferLettersSettings} from '@settings/offer-letters/add-offer-letter/_guards/gaurd';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {isAllowedToAccessAdminDictionary} from '@settings/dictionary/_guards/_guard';
import {isAllowedToAccessEmployerEditJob} from '@jobs/edit-job/[jobId]/_guards/guards';
import {isAllowedToAccessAddNewEmployee} from '@settings/employees/add-employee/_guards/guard';
import {isAllowedToAccessEmployeesSettings} from '@settings/employees/_guards/gaurd';
import {isAllowedToAccessEditEmployee} from '@settings/employees/edit-employee/[employeeId]/_guards/guard';
import {ADMIN_ROUTES} from '@users/_lib/constants/constants';
import {isAllowedToAccessAdminJobsList} from '@jobs/admin-list/_guards/guard';
import {isAllowedToAccessEmployersList} from '@users/employer/_guards/guard';

// outer pages
export const OUTER_PAGES = [
	ROUTES.LOGIN,
	ROUTES.SIGN_UP,
	ROUTES.FORGET_PASSWORD,
	ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGED,
	ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGE_REQUEST,
	ROUTES.EMPLOYER_REGISTER,
	ROUTES.EMPLOYER_SIGNUP_COMPLETED_CHECKPOINT,
	ROUTES.EMPLOYEE_ACTIVATION_EXPIRED_LINK_CHECKPOINT,
	ROUTES.RESET_PASSWORD
];

export const EMPLOYER_DEFAULT_ROUTE = DASHBOARD_ROUTES.DASHBOARD;
export const ADMIN_DEFAULT_ROUTE = ADMIN_ROUTES.ADMIN_EMPLOYERS;

export const PUBLIC_PAGES = [
	PUBLIC_JOBS_ROUTES.ALL_PUBLIC_JOBS,
	PUBLIC_ROUTES.ALL_PARTNERS,
	PUBLIC_ROUTES.PUBLIC,
	PUBLIC_ROUTES.JOBSEEKER
];
export const ALLOWED_PUBLIC_PAGES_PAGES_ROUTES = {
	[PUBLIC_JOBS_ROUTES.ALL_PUBLIC_JOBS]: true,
	[PUBLIC_ROUTES.ALL_PARTNERS]: true,
	[`${PUBLIC_ROUTES.PUBLIC}/[page_slug]`]: true
};

export const ALLOWED_OUTER_PAGES_ROUTES = {
	[ROUTES.LOGIN]: true,
	[ROUTES.SIGN_UP]: true,
	[ROUTES.FORGET_PASSWORD]: true,
	[ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGED]: true,
	[ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGE_REQUEST]: true,
	[ROUTES.EMPLOYER_REGISTER]: true,
	[ROUTES.RESET_PASSWORD]: true,
	[ROUTES.EMPLOYER_SIGNUP_COMPLETED_CHECKPOINT]: true,
	[ROUTES.EMPLOYEE_ACTIVATION_EXPIRED_LINK_CHECKPOINT]: true,
	'/': true
};

export const ALLOWED_ERRORS_ROUTES = {
	'/404': true
};

export const ALLOWED_EMPLOYER_ROUTES: {
	[key: string]: boolean | ((user: IUserLoginData) => boolean);
} = {
	'/jobs/[jobId]/applications': (user: IUserLoginData) =>
		isAllowedToAccessApplications({user}),
	'/jobs/hiring-process/[jobApplicationId]': (user: IUserLoginData) =>
		isAllowedToAccessJobApplicationHiringProcess({user}),
	[ROUTES.EMPLOYER_PROFILE]: (user: IUserLoginData) =>
		isAllowedToAccessEmployerProfile({user}),
	[ROUTES.EMPLOYER_EDIT_PROFILE]: (user: IUserLoginData) =>
		isAllowedToAccessEmployerEditProfile({user}),
	[ROUTES.EMPLOYER_COMPLETE_REGISTRATION]: (user: IUserLoginData) =>
		isAllowedToAccessEmployerRegistration({user}),
	[JOBS_ROUTES.JOBS_LIST()]: (user: IUserLoginData) =>
		isAllowedToAccessEmployerJobsList({user}),
	'/jobs/[jobId]/suggested-candidates': (user: IUserLoginData) =>
		isAllowedToAccessEmployerSuggestedCandidates({user}),
	[CANDIDATE_ROUTES.CANDIDATE_SEARCH]: (user: IUserLoginData) =>
		isAllowedToAccessCandidateSearch({user}),
	[JOBS_ROUTES.ADD_JOB]: (user: IUserLoginData) =>
		isAllowedToAccessEmployerAddJob({user}),
	[CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST]: (user: IUserLoginData) =>
		isAllowedToAccessCandidateSearchList({user}),
	'/jobseeker/profile/[jobseekerId]': (user: IUserLoginData) =>
		isAllowedToAccessEmployerProfileShowProfile({user}),
	[SETTINGS_ROUTES.SECURITY]: (user: IUserLoginData) =>
		isAllowedToAccessPasswordAndSecurity({user}),
	[ROUTES.EMPLOYER_COMPLETE_REGISTRATION_CHECKPOINT]: (
		user: IUserLoginData
	) => isAllowedToAccessEmployerRegistrationSuccessfullyCompleted({user}),
	'/jobs/edit-job/[jobId]': (user: IUserLoginData) =>
		isAllowedToAccessEmployerEditJob({user}),
	// [SETTINGS_ROUTES.NOTIFICATION_SETTINGS]: (user: IUserLoginData) =>
	// 	isAllowedToAccessNotificationSettings({user}),
	[EMPLOYEES_SETTINGS_ROUTES.EMPLOYEES]: (user: IUserLoginData) =>
		isAllowedToAccessEmployeesSettings({user}),
	[DASHBOARD_ROUTES.DASHBOARD]: (user: IUserLoginData) =>
		isAllowedToAccessDashboard({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES]: (user: IUserLoginData) =>
		isAllowedToAccessJobTemplatesSettings({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.EDIT_JOB_TEMPLATE]: (user: IUserLoginData) =>
		isAllowedToAccessEditJobTemplateSettings({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.ADD_JOB_TEMPLATE]: (user: IUserLoginData) =>
		isAllowedToAccessNewJobTemplateSettings({user}),
	[EMPLOYEES_SETTINGS_ROUTES.NEW_EMPLOYEE]: (user: IUserLoginData) =>
		isAllowedToAccessAddNewEmployee({user}),
	[DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH]: (user: IUserLoginData) =>
		isAllowedToAccessTopKeywordsSearch({user}),
	'/settings/employees/edit-employee/[employeeId]': (user: IUserLoginData) =>
		isAllowedToAccessEditEmployee({user}),
	[LOOKUPS.LOCATIONS]: (user: IUserLoginData) =>
		isAllowedToAccessLocationsSettings({user}),
	[DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS]: (user) =>
		isAllowedToAccessDashboardVacanciesDetails({user}),
	'/settings/offer-letters/edit-offer-letter/[offerLetterId]': (
		user: IUserLoginData
	) => isAllowedToAccessEditOfferLettersSettings({user}),
	[OFFER_SETTINGS_ROUTES.OFFER_LETTERS]: (user: IUserLoginData) =>
		isAllowedToAccessOfferLettersSettings({user}),
	[OFFER_SETTINGS_ROUTES.ADD_OFFER_LETTER]: (user: IUserLoginData) =>
		isAllowedToAccessAddOfferLettersSettings({user})
};

export const EMPLOYER_DYNAMIC_ROUTES = [
	'/jobs/[jobId]/applications',
	'/jobs/[jobId]/suggested-candidates',
	'/jobs/edit-job/[jobId]',
	'/jobseeker/profile/[jobseekerId]',
	'/jobs/hiring-process/[jobApplicationId]',
	'/settings/employees/edit-employee/[employeeId]',
	'/settings/job-templates/edit-job-template/[jobTemplateId]',
	'/settings/offer-letters/edit-offer-letter/[offerLetterId]',
	'/employer/[employerId]'
];

export const PUBLIC_DYNAMIC_ROUTES = [`${PUBLIC_ROUTES.PUBLIC}/[page_slug]`];

export const ALLOWED_ADMIN_ROUTES: {
	[key: string]: boolean | ((user: IUserLoginData) => boolean);
} = {
	[ADMIN_ROUTES.DICTIONARY_SETTINGS]: (user: IUserLoginData) =>
		isAllowedToAccessAdminDictionary({user}),
	[ADMIN_ROUTES.ADMIN_JOBS]: (user: IUserLoginData) =>
		isAllowedToAccessAdminJobsList({user}),
	[ADMIN_ROUTES.ADMIN_EMPLOYERS]: (user: IUserLoginData) =>
		isAllowedToAccessEmployersList({user}),
	[ADMIN_ROUTES.EMPLOYERS_PROFILE]: (user: IUserLoginData) =>
		isAllowedToAccessEmployerProfile({user})
};

export const ALLOWED_ROUTES: {
	[key: string]: boolean | ((user: IUserLoginData) => boolean);
} = {
	...ALLOWED_EMPLOYER_ROUTES,
	...ALLOWED_ADMIN_ROUTES,
	...ALLOWED_OUTER_PAGES_ROUTES,
	...ALLOWED_ERRORS_ROUTES,
	...ALLOWED_PUBLIC_PAGES_PAGES_ROUTES
};
