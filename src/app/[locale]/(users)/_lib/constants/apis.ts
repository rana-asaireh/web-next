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
		`/admins?${roleId ? `roles=${roleId}&` : ''}status=${status}`,
	GET_USERS_LIST: '/admins',
	GET_USERS_ROLES: '/roles?sort=fixed:-1',
	GET_ORG_STRUCTURES: '/org-structures/current-user',
	EXPORT_USERS_LIST_TO_EXCEL: '/admins/export',
	CREATE_USER: '/admins',
	UPDATE_USER: ({id}: {id: string}): string => `/admins/${id}`,
	DELETE_RESTORE_USER: ({id, restore}: {id: string; restore: boolean}): string => `/admins/${id}?_restore=${restore}`,
	IS_INTERNAL_CANDIDATE: '/admins/is-internal-candidate',
	IMPORT_USERS: '/admins/bulk-users-update',
	DOWNLOAD_USERS_TEMPLATE: '/admins/bulk-users-template',
	UPDATE_USER_DELEGATION: ({userId}: {userId: string}): string => `/admins/${userId}/delegation`,
	GET_USERS: '/admins'
};

export const ACCOUNT_SETTINGS_APIS = {
	CHANGE_PASSWORD: '/users/change-password',
	UPDATE_PROFILE_PICTURE: '/users/profile-picture',
	GET_LOGIN_ACTIVITY: ({userId, page}: {userId: string; page: number}): string =>
		`/users/${userId}/user-session?page=${page}&sort=created_at:-1`,
	GET_LOGIN_ACTIVITY_REVALIDATE_URL: ({userId}: {userId: string}): string => `/users/${userId}/user-session`,
	LOGOUT_SESSION: ({userId, sessionId}: {userId: string; sessionId: string}): string =>
		`/users/${userId}/logout-user-session?session_id=${sessionId}`,
	LOGOUT_ALL_SESSIONS: ({userId}: {userId: string}): string => `/users/${userId}/logout-user-sessions`,
	ENABLE_MULTI_FACTOR_AUTHENTICATION: '/auth/mfa/enable',
	DISABLE_MULTI_FACTOR_AUTHENTICATION: '/auth/mfa/disable',
	VERIFY_MULTI_FACTOR_AUTHENTICATION: '/auth/mfa/',
	UPDATE_MICROSOFT_AUTH: ({action}: {action: string}): string => `/users/microsoft-auth/${action}`,
	WITHDRAW_CONSENT: '/job-seeker/withdraw',
	DELETE_ACCOUNT: '/job-seeker/account',
	UPDATE_EMPLOYER_PROFILE: ({employerId}: {employerId: string}): string => `/employers/${employerId}`
};
