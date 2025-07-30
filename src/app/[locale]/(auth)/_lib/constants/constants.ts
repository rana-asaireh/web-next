import {API_LINKS} from '@auth/_lib/constants/apis';
import {IKbPasswordAcceptanceListItem} from '@bloovo/web-core/inputs';

export const PASSWORD_ACCEPTANCE_LIST: IKbPasswordAcceptanceListItem[] = [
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
	EMPLOYER_REGISTER: '/employer-signup',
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
		'/email-checkpoint/activiation-expired-link',
	ACTIVATE_EMPLOYER_ACCOUNT: '/activate-employer',
	JOBSEEKER_REGISTER: '/jobseeker-signup',
	DOWNLOAD_APP_LINK: '/download-application',
	JOBSEEKER_SIGNUP_COMPLETED_CHECKPOINT: '/email-checkpoint/jobseeker-signup'
};

export const PASSWORD_REGEX_PATTERN: RegExp =
	/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$&+,:;=?@#|'<>.^*()%!-])[A-Za-z\d@$!%*?&$&+,:;=?@#|'<>.^*()%!\s-]{8,}$/;

export const ERROR_EXCEPTION_API_PATHS = [API_LINKS.CONFIRM_CANDIDATE];
