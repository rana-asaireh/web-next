import {EMAIL_GUARD} from '@emails/_lib/route-guards';
import {PUBLIC_ROUTES} from '../../(public)/_lib/constants/constant';
import {USERS_GUARD} from '@users/_lib/route-guards';
import {
	ADMIN_DASHBOARD_ROUTES,
	DASHBOARD_ROUTES
} from '@dashboard/_lib/constants/constants';
import {DASHBOARD_GUARDS} from '@dashboard/_lib/route-guards';
import {PUBLIC_JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {JOBS_GUARD} from '@jobs/_lib/route-guards';
import {SEARCH_GUARDS} from '@search/_lib/route-guards';
import {SETTINGS_GUARDS} from '@settings/_lib/route-guards';
import {ROUTES} from './constants/constants';
import {IGuards} from './models/guard.interface';
import {AUTH_GUARD} from './route-guards';
import {SETTINGS_ROUTES} from '../../settings/_lib/constants/constants';

// outer pages
export const OUTER_PAGES = [
	ROUTES.LOGIN,
	ROUTES.SIGN_UP,
	ROUTES.FORGET_PASSWORD,
	ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGED,
	ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGE_REQUEST,
	ROUTES.EMPLOYER_REGISTER,
	ROUTES.JOBSEEKER_REGISTER,
	ROUTES.EMPLOYER_SIGNUP_COMPLETED_CHECKPOINT,
	ROUTES.EMPLOYEE_ACTIVATION_EXPIRED_LINK_CHECKPOINT,
	ROUTES.RESET_PASSWORD
];
export const EMPLOYER_DEFAULT_ROUTE = DASHBOARD_ROUTES.DASHBOARD();
export const ADMIN_DEFAULT_ROUTE = ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD;
export const JOBSEEKER_DEFAULT_ROUTE = SETTINGS_ROUTES.SECURITY;

export const PUBLIC_PAGES = [
	PUBLIC_JOBS_ROUTES.ALL_PUBLIC_JOBS,
	PUBLIC_ROUTES.ALL_PARTNERS,
	PUBLIC_ROUTES.PUBLIC,
	PUBLIC_ROUTES.JOBSEEKER,
	PUBLIC_ROUTES.SHARED_PROFILE
];
export const EMAILS_PAGES = [
	ROUTES.EMPLOYER_COMPLETE_REGISTRATION_CHECKPOINT,
	ROUTES.ACTIVATE_EMPLOYER_ACCOUNT
];
export const ALLOWED_PUBLIC_PAGES_PAGES_ROUTES = {
	[PUBLIC_JOBS_ROUTES.ALL_PUBLIC_JOBS]: true,
	[PUBLIC_ROUTES.ALL_PARTNERS]: true,
	[`${PUBLIC_ROUTES.PUBLIC}/[page_slug]`]: true,
	[PUBLIC_ROUTES.SHARED_PROFILE]: true
};

export const ALLOWED_OUTER_PAGES_ROUTES = {
	[ROUTES.LOGIN]: true,
	[ROUTES.SIGN_UP]: true,
	[ROUTES.FORGET_PASSWORD]: true,
	[ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGED]: true,
	[ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGE_REQUEST]: true,
	[ROUTES.EMPLOYER_REGISTER]: true,
	[ROUTES.JOBSEEKER_REGISTER]: true,
	[ROUTES.RESET_PASSWORD]: true,
	[ROUTES.EMPLOYER_SIGNUP_COMPLETED_CHECKPOINT]: true,
	[ROUTES.EMPLOYEE_ACTIVATION_EXPIRED_LINK_CHECKPOINT]: true,
	[ROUTES.JOBSEEKER_REGISTER]: true,
	[ROUTES.JOBSEEKER_SIGNUP_COMPLETED_CHECKPOINT]: true,
	'/': true
};

export const ALLOWED_ERRORS_ROUTES = {
	'/404': true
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

export const PUBLIC_DYNAMIC_ROUTES = [
	`${PUBLIC_ROUTES.PUBLIC}/[page_slug]`,
	PUBLIC_ROUTES.SHARED_PROFILE
];

//SETUP:: Implement All Your Module routing guard here
export const ALLOWED_ROUTES: IGuards = {
	...ALLOWED_OUTER_PAGES_ROUTES,
	...ALLOWED_ERRORS_ROUTES,
	...ALLOWED_PUBLIC_PAGES_PAGES_ROUTES,
	...AUTH_GUARD,
	...EMAIL_GUARD,
	...JOBS_GUARD,
	...USERS_GUARD,
	...DASHBOARD_GUARDS,
	...SEARCH_GUARDS,
	...SETTINGS_GUARDS
};
