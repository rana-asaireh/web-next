export const ROLES_PERMISSIONS_APIS = {
	GET_ROLES: '',
	GET_GENERAL_PERMISSIONS: '',
	GET_LOGGED_USER_ROLES_PERMISSIONS: ''
};

export const EMPLOYEES_APIS = {
	CREATE_EMPLOYEE: '',
	EDIT_EMPLOYEE: '',
	DELETE_RESTORE_EMPLOYEE: '',
	GET_EMPLOYEES_LIST: '',
	GET_EMPLOYEE_DETAILS: '',
	EXPORT_EMPLOYEES_LIST: '',
	RESEND_EMPLOYEE_ACTIVATION: ''
};

export const PUBLIC_API_LINKS = {
	SHARED_PROFILE_SETTINGS: ''
};

export const CURRENT_USER_APIS = {
	ME: '/me',
	CURRENT_USER_COOKIE_DATA: '/next-api/cookie?cookieName=CURRENT_USER',
	SWITCH_USER: '/users/switch',
	DELEGATE_USER: '/admins/switch',
	LOGOUT_USER_SESSION: ({userId}: {userId: string}): string => `/users/${userId}/logout-user-session`
};

export const USERS_GROUP_APIS = {
	CREATE_USERS_GROUP: '/admin-groups',
	GET_USERS_GROUP: ({queryString}: {queryString?: string}): string =>
		`/admin-groups${queryString ? `?${queryString}` : ''}`,
	UPDATE_USERS_GROUP: ({userId}: {userId?: string}): string => `/admin-groups/${userId}`,
	DELETE_USERS_GROUP: ({userId, isRestore = false}: {userId: string; isRestore?: boolean}): string =>
		`/admin-groups/${userId}?_restore=${isRestore}`
};

export const USER_ROLES_APIS = {
	GET_INTERVIEWER_ROLE: '/roles?fixed=true&name=interviewer'
};

export const ADMIN_USERS_APIS = {
	GET_USERS_BY_ROLE: ({roleId, status = 'active'}: {roleId?: string; status?: string}): string =>
		`/admins?${roleId ? `roles=${roleId}&` : ''}status=${status}`
};

export const JOB_TEMPLATES_APIS = {
	GET_JOB_TEMPLATES_LIST: '/job-templates',
	DELETE_JOB_TEMPLATES_LIST: ({
		jobTemplateId: jobTemplateId,
		isRestore
	}: {
		jobTemplateId: string;
		isRestore?: boolean;
	}): string => `/job-templates/${jobTemplateId}?_restore=${isRestore}`,
	GET_ORGANIZATIONS_LIST: '/org-structures/current-user?populate=false',
	GET_JOB_TEMPLATES_ORG_TEMPLATE: ({orgStructureId}: {orgStructureId: string}): string =>
		`/job-templates/bulk-job-template-download?org_structure=${orgStructureId}`,
	GET_FILE_BLOB: ({file_key}: {file_key: string}): string => `/files?fileKey=${file_key}`
};
