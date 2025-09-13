import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {USERS_GUARD} from '@users/_lib/route-guards';
import {ADMIN_DASHBOARD_ROUTES} from '@dashboard/_lib/constants/constants';
import {DASHBOARD_GUARDS} from '@dashboard/_lib/route-guards';
import {JOBS_GUARD} from '@jobs/_lib/route-guards';
import {SEARCH_GUARDS} from '@search/_lib/route-guards';
import {SETTINGS_GUARDS} from '@settings/_lib/route-guards';
import {ROUTES} from './constants/constants';
import {IGuards} from './models/guard.interface';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/constants';

// those are routes that can be accessed without authentication
// also if the user is authenticated and try to access those routes we will redirect them to their default route
export const AUTH_RESTRICTED_ROUTES = [
	ROUTES.LOGIN,
	ROUTES.SIGN_UP,
	ROUTES.FORGET_PASSWORD,
	ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGED,
	ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGE_REQUEST,
	ROUTES.JOBSEEKER_REGISTER,
	ROUTES.EMPLOYEE_ACTIVATION_EXPIRED_LINK_CHECKPOINT,
	ROUTES.RESET_PASSWORD
];

export const DEFAULT_ROUTES = {
	ADMIN: ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD,
	JOBSEEKER: SETTINGS_ROUTES.SECURITY
};

export const JOBS_DYNAMIC_ROUTES = [
	'/jobs/[jobId]/applications',
	'/jobs/[jobId]/suggested-candidates',
	'/jobs/edit-job/[jobId]',
	'/jobs/hiring-process/[jobApplicationId]'
];
export const SETTINGS_DYNAMIC_ROUTES = [
	'/settings/job-templates/edit-job-template/[jobTemplateId]',
	'/settings/offer-letters/edit-offer-letter/[offerLetterId]'
];
export const USERS_DYNAMIC_ROUTES = ['/jobseeker/profile/[jobseekerId]'];

export const PUBLIC_DYNAMIC_ROUTES = [`${PUBLIC_ROUTES.PUBLIC}/[page_slug]`];

//SETUP:: Implement All Your Module routing guard here
export const PROTECTED_ROUTES: IGuards = {
	...JOBS_GUARD,
	...USERS_GUARD,
	...DASHBOARD_GUARDS,
	...SEARCH_GUARDS,
	...SETTINGS_GUARDS
};

export const PROTECTED_MODULE_ROUTES = [
	'/admin',
	'/dashboard',
	'/profile',
	'/settings',
	'/folders',
	'/agency',
	'/jobseeker'
];
