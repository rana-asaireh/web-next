import {ADMIN_DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {USERS_GUARD} from '@users/_lib/route-guards';
import {DASHBOARD_GUARDS} from '@dashboard/_lib/route-guards';
import {JOBS_GUARD} from '@jobs/_lib/route-guards';
import {SEARCH_GUARDS} from '@search/_lib/route-guards';
import {SETTINGS_GUARDS} from '@settings/_lib/route-guards';
import {IGuards} from './models/guard.interface';
import {
	ASSESSMENT_BUILDER_ROUTES,
	DYNAMIC_DOCUMENTS_ROUTES,
	JOB_VACANCY_REQUISITION_ROUTES,
	INVIEWS_SETTINGS_ROUTES,
	SETTINGS_ROUTES,
	VISA_MANAGEMENT_SETTINGS_ROUTES,
	JOB_EXTRA_FIELDS_ROUTES,
	QUESTION_BUILDER_ROUTES,
	INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES,
	INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES,
	OFFER_SETTINGS_ROUTES
} from '@settings/_lib/constants/routes.constants';
import {ROUTES} from './constants/routes.constants';
import {LOOKUPS_VALUES_ROUTES} from '@settings/_lib/constants/lookups.routes.contstants';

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
	'/settings/offer-letters/edit-offer-letter/[offerLetterId]',
	'/settings/roles/update/[id]',
	'/settings/roles/view/[id]',
	DYNAMIC_DOCUMENTS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE,
	LOOKUPS_VALUES_ROUTES.LOOKUPS_DYNAMIC_ROUTE,
	VISA_MANAGEMENT_SETTINGS_ROUTES.UPDATE_VISA,
	JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION_APPROVERS,
	JOB_EXTRA_FIELDS_ROUTES.UPDATE_JOB_EXTRA_FIELDS,
	INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.UPDATE,
	JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION_APPROVERS,
	QUESTION_BUILDER_ROUTES.EDIT_QUESTION_BUILDER,
	INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.UPDATE_INTERVIEW_EXTRA_FIELDS,
	INVIEWS_SETTINGS_ROUTES.EDIT_INVIEWS_TARGET_PROFILE,
	OFFER_SETTINGS_ROUTES.ROUTING_DOCS_UPDATE,
	SETTINGS_ROUTES.USER_ROLES_VIEW,
	OFFER_SETTINGS_ROUTES.OFFER_LETTERS_UPDATE,
	JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION_APPROVERS,
	ASSESSMENT_BUILDER_ROUTES.UPDATE
];
export const USERS_DYNAMIC_ROUTES = ['/jobseeker/profile/[jobseekerId]'];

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
