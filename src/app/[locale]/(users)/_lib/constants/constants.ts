export const LOGIN_COOKIE_EXPIRATION_PERIOD = 60 * 60 * 24 * 30;

export const ACCOUNT_ADMIN = 'account-admin';
export const JOB_TEMPLATES_ROUTES = {
	JOB_TEMPLATES: '/admin/job-templates',
	JOB_TEMPLATES_CREATE: '/admin/job-templates/create',
	JOB_TEMPLATES_UPDATE: ({jobTemplateId}: {jobTemplateId: string}): string => `/admin/job-templates/${jobTemplateId}`
};
