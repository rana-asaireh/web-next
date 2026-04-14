import {IGuards} from '@auth/_lib/models/guard.interface';
import {USERS_GUARD} from '@users/_lib/route-guards';
import {DASHBOARD_GUARDS} from '@dashboard/_lib/route-guards';
import {JOBS_GUARDS} from '@jobs/_lib/route-guards';
import {SEARCH_GUARDS} from '@search/_lib/route-guards';
import {SETTINGS_GUARDS} from '@settings/_lib/route-guards';
import {FOLDERS_GUARDS} from '@folders/_lib/route-guards';
import {ADMIN_DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {FILES_GUARDS} from '@files/_lib/route-guards';
import {AGENCY_GUARDS} from '@agency/_lib/route-guards';
import {SYSTEM_ADMIN_GUARDS} from '@system-admin/_lib/route-guards';
import {GRADUATES_GUARDS} from '@graduates/_lib/route-guards';
import {GRADUATES_ROUTES} from '@graduates/_lib/constants/routes.constants';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/routes.constants';

export const ROUTES = {
	LANDING_PAGE: '/',
	LOGIN: '/auth', //TODO:: to add the new login page route after refactor login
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
	...JOBS_GUARDS,
	...USERS_GUARD,
	...DASHBOARD_GUARDS,
	...SEARCH_GUARDS,
	...SETTINGS_GUARDS,
	...SYSTEM_ADMIN_GUARDS,
	...GRADUATES_GUARDS,
	...FOLDERS_GUARDS,
	...AGENCY_GUARDS,
	...SYSTEM_ADMIN_GUARDS
};

/**
 * Routes that are publicly accessible only when specific conditions are met (e.g., certain query params are present).
 * **Behavior:**
 * - If the user is **unauthenticated** and the guard passes (e.g., required query params exist), the route is accessible.
 * - If the user is **authenticated**, the guard is evaluated normally — access is granted only if conditions are met.
 * - If the guard **fails**, the user is redirected to the login page (unauthenticated) or the 404 page (authenticated).
 */
export const PUBLIC_RESTRICTED_ROUTES: IGuards = {
	...FILES_GUARDS
};
export const PUBLIC_RESTRICTED_MODULE_ROUTES = ['/files'];

export const PUBLIC_MODULE_ROUTES = [PUBLIC_ROUTES.JOBS];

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
	'/system-admin'
];

export const DEFAULT_ROUTES = {
	ADMIN: ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD,
	JOBSEEKER: SETTINGS_ROUTES.SECURITY,
	COMPANY: GRADUATES_ROUTES.LIST
};
