export const JOBSEEKER_ROUTES = {
	JOBSEEKER_PROFILE: '/job-seeker/profile'
};

export const USERS_DYNAMIC_ROUTES = ['/jobseeker/profile/[jobseekerId]'];

export const ACCOUNT_SETTINGS_ROUTES = {
	ACCOUNT_SETTINGS: '/admin/account-settings',
	CHANGE_PASSWORD: '/admin/account-settings/change-password',
	//TODO: to be updated after refactoring their routes
	CHANGE_PROFILE_PICTURE: '/user-settings/change-profile-picture',
	CHANGE_SECURITY_SETTINGS: '/user-settings/change-security-settings',
	CHANGE_PRIVACY_SETTINGS: '/user-settings/change-privacy-settings',
	INTEGRATION_SETTINGS: '/user-settings/integration-settings',
	UPDATE_EMPLOYER_PROFILE: '/user-settings/update-employer-profile',
	LOGIN_ACTIVITY: '/user-settings/login-activity'
};
