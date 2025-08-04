export const API_LINKS = {
	LOGIN: '/auth/login',
	PUBLIC_KEY: '/auth/public-key',
	EMPLOYER_SIGN_UP: '/auth/employer/signup',
	COMPLETE_REGISTRATION: '/settings/employers/complete-register?step={step}',
	EDIT_PROFILE: '/settings/employers/update',
	GET_REGISTRATION_VALUE: '/settings/employers/profile',
	FORGET_PASSWORD: '/auth/forget-password',
	CHANGE_PASSWORD: '/auth/change-password',
	SET_PASSWORD: '/settings/users/set-password',
	EMPLOYER_PROFILE: '/settings/employers/profile',
	REFRESH_TOKEN: '/auth/refresh',
	CONFIRM_CANDIDATE: '/settings/users/confirm',
	EMPLOYEE_CONFIRMATION_STATUS: '/settings/users/confirmation-status',
	ACTIVATE_EMPLOYER_ACCOUNT: (employerId: string): string =>
		`/auth/employer/activate?id=${employerId}`,
	JOBSEEKER_SIGNUP: '/settings/users/jobseeker/signup',
	RESEND_PASSWORD:
		'/jobs-management/applications/resend-password-update-email'
};
