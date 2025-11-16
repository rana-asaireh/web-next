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
	LOGOUT_USER_SESSION: ({userId}: {userId: string}): string =>
		`/users/${userId}/logout-user-session`
};

export const USERS_SETTINGS_LINKS = {
	GET_USERS_LIST: '/admins',
	GET_USERS_ROLES_FOR_FILTER: '/roles?sort=fixed:-1',
	GET_ORG_STRUCTURES_FOR_FILTER: '/org-structures/current-user',
	EXPORT_USERS_LIST_TO_EXCEL: '/admins/export',
	CREATE_USER: '/admins',
	UPDATE_USER: ({id}: {id: string}): string => `/admins/${id}`,
	DELETE_RESTORE_USER: ({
		id,
		restore
	}: {
		id: string;
		restore: boolean;
	}): string => `/admins/${id}?_restore=${restore}`,
	IS_INTERNAL_CANDIDATE: '/admins/is-internal-candidate',
	IMPORT_USERS: '/admins/bulk-users-update',
	DOWNLOAD_USERS_TEMPLATE: '/admins/bulk-users-template'
};
