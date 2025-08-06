export const ROLES_PERMISSIONS_APIS = {
	GET_ROLES: '/settings/roles',
	GET_GENERAL_PERMISSIONS: '/settings/permissions',
	GET_LOGGED_USER_ROLES_PERMISSIONS: '/settings/employees/roles'
};

export const EMPLOYEES_APIS = {
	CREATE_EMPLOYEE: '/settings/employees',
	EDIT_EMPLOYEE: '/settings/employees/{id}',
	DELETE_RESTORE_EMPLOYEE: '/settings/employees/{id}',
	GET_EMPLOYEES_LIST: '/settings/employees',
	GET_EMPLOYEE_DETAILS: '/settings/employees/{id}',
	EXPORT_EMPLOYEES_LIST: '/settings/employees/export',
	RESEND_EMPLOYEE_ACTIVATION: '/settings/employees/resend-invitation/{id}'
};

export const PUBLIC_API_LINKS = {
	SHARED_PROFILE_SETTINGS: '/settings/jobseeker/share-profile-settings'
};
