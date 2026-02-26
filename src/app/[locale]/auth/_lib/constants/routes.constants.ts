import {IGuards} from '@auth/_lib/models/guard.interface';
import {USERS_GUARD} from '@users/_lib/route-guards';
import {DASHBOARD_GUARDS} from '@dashboard/_lib/route-guards';
import {JOBS_GUARD} from '@jobs/_lib/route-guards';
import {SEARCH_GUARDS} from '@search/_lib/route-guards';
import {SETTINGS_GUARDS} from '@settings/_lib/route-guards';
import {ADMIN_DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {SYSTEM_ADMIN_GUARDS} from '@system-admin/_lib/route-guards';
import {GRADUATE_SEARCH_GUARDS} from '@graduate-search/_lib/route-guards';
import {GRADUATE_SEARCH_ROUTES} from '@graduates/_lib/constants/routes.constants';

export const ROUTES = {
	LANDING_PAGE: '/',
	LOGIN: '/auth/login',
	SIGN_UP: '/auth/signup-type',
	FORGET_PASSWORD: '/auth/forget-password',
	TERMS_AND_CONDITIONS: '/terms-and-conditions',
	PRIVACY: '/privacy',
	EMAIL_CHECKPOINT_PASSWORD_CHANGE_REQUEST: '/email-checkpoint/password-change-request',
	EMAIL_CHECKPOINT_PASSWORD_CHANGED: '/email-checkpoint/password-changed',
	RESET_PASSWORD: '/reset-password',
	EMPLOYEE_ACTIVATION_EXPIRED_LINK_CHECKPOINT: '/email-checkpoint/activiation-expired-link',
	JOBSEEKER_REGISTER: '/jobseeker-signup',
	DOWNLOAD_APP_LINK: '/download-application',
	JOBSEEKER_SIGNUP_COMPLETED_CHECKPOINT: '/email-checkpoint/jobseeker-signup',
	NOT_FOUND: '/404'
};

// those are routes that can be accessed without authentication
// also if the user is authenticated and try to access those routes we will redirect them to their default route
export const AUTH_ROUTES = [
	ROUTES.LOGIN,
	ROUTES.SIGN_UP,
	ROUTES.FORGET_PASSWORD,
	ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGED,
	ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGE_REQUEST,
	ROUTES.JOBSEEKER_REGISTER,
	ROUTES.EMPLOYEE_ACTIVATION_EXPIRED_LINK_CHECKPOINT,
	ROUTES.RESET_PASSWORD
];

export const PROTECTED_ROUTES: IGuards = {
	...JOBS_GUARD,
	...USERS_GUARD,
	...DASHBOARD_GUARDS,
	...SEARCH_GUARDS,
	...SETTINGS_GUARDS,
	...SYSTEM_ADMIN_GUARDS,
	...GRADUATE_SEARCH_GUARDS
};

export const PROTECTED_MODULE_ROUTES = [
	'/admin',
	'/dashboard',
	'/profile',
	'/settings',
	'/folders',
	'/agency',
	'/jobseeker',
	'/jobs',
	'/graduates',
	'/system-admin',
	'/graduate-search'
];

export const DEFAULT_ROUTES = {
	ADMIN: ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD,
	JOBSEEKER: SETTINGS_ROUTES.SECURITY,
	COMPANY: GRADUATE_SEARCH_ROUTES.GRADUATE_SEARCH_LIST
};
