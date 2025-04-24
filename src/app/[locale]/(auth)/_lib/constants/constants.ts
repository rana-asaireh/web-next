import {IJbPasswordAcceptanceListItem} from '@/core/ui/components/jb-inputs/jb-password/models/jb-password.interface';

export const PASSWORD_ACCEPTANCE_LIST: IJbPasswordAcceptanceListItem[] = [
	{regex: /.{8,}/, label: 'at_least_8_length'},
	{regex: /[0-9]/, label: 'include_number'},
	{regex: /[a-z]/, label: 'include_lowercase_letter'},
	{regex: /[A-Z]/, label: 'include_uppercase_letter'},
	{regex: /[$&+,:;=?@#|'<>.^*()%!-]/, label: 'include_special_symbol'}
];

export const PASSWORD_ACCEPTANCE_STRENGTH_COLORS = {
	SUCCESS: 'success.6',
	ERROR: 'danger.5',
	WARNING: 'warning.3'
};

export const PASSWORD_LENGTH_STRENGTH_NUMBERS = {
	WEEK_STRENGTH: 5,
	MIDDLE_STRENGTH: 50,
	FULL_STRENGTH: 100
};

export const ROUTES = {
	LANDING_PAGE: '/',
	LOGIN: '/login',
	SIGN_UP: '/signup-type',
	FORGET_PASSWORD: '/forget-password',
	TERMS_AND_CONDITIONS: '/public/terms',
	PRIVACY: '/public/privacy-policy',
	EMPLOYER_REGISTER: '/signup',
	EMPLOYER_PROFILE: '/employer/profile',
	EMAIL_CHECKPOINT_PASSWORD_CHANGE_REQUEST:
		'/email-checkpoint/password-change-request',
	EMAIL_CHECKPOINT_PASSWORD_CHANGED: '/email-checkpoint/password-changed',
	EMPLOYER_COMPLETE_REGISTRATION: '/employer-registration',
	EMPLOYER_EDIT_PROFILE: '/employer/edit-profile',
	EMPLOYER_COMPLETE_REGISTRATION_CHECKPOINT:
		'/email-checkpoint/employer-registration-completed',
	RESET_PASSWORD: '/reset-password',
	EMPLOYER_SIGNUP_COMPLETED_CHECKPOINT: '/email-checkpoint/signup-completed',
	EMPLOYEE_ACTIVATION_EXPIRED_LINK_CHECKPOINT:
		'/email-checkpoint/activiation-expired-link'
};

export const PASSWORD_REGEX_PATTERN: RegExp =
	/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$&+,:;=?@#|'<>.^*()%!-])[A-Za-z\d@$!%*?&$&+,:;=?@#|'<>.^*()%!\s-]{8,}$/;
