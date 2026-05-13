import {getAdminDefaultPagePath, getAgencyDefaultPagePath} from '@auth/_lib/utils/default-routes';
import {getCompanyDefaultPagePath} from '@auth/_lib/utils/default-routes';
import {getJobSeekerDefaultPagePath} from '@auth/_lib/utils/default-routes';
import {IKbPasswordAcceptanceListItem} from '@bloovo/web-core/inputs';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {SYSTEM_ADMIN_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';

export const LOGIN_COOKIE_EXPIRATION_PERIOD = 60 * 60 * 24 * 30;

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

export const PASSWORD_REGEX_PATTERN: RegExp =
	/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$&+,:;=?@#|'<>.^*()%!-])[A-Za-z\d@$!%*?&$&+,:;=?@#|'<>.^*()%!\s-]{8,}$/;

export const USER_DEFAULT_PAGE_MAP = {
	[USER_TYPE.ADMIN]: ({user, websiteSettings}: {user: IUserFullData; websiteSettings: IWebsiteSettings}): string =>
		getAdminDefaultPagePath({user, websiteSettings}),
	[USER_TYPE.JOBSEEKER]: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): string => getJobSeekerDefaultPagePath({user, websiteSettings}),
	[USER_TYPE.COMPANY]: ({user, websiteSettings}: {user: IUserFullData; websiteSettings: IWebsiteSettings}): string =>
		getCompanyDefaultPagePath({user, websiteSettings}),
	[USER_TYPE.AGENCY]: ({user}: {user: IUserFullData}): string => getAgencyDefaultPagePath({user}),
	[USER_TYPE.SYSTEM]: (): string => SYSTEM_ADMIN_ROUTES.WEBSITE_SETTINGS
};

export const LOGIN_SOURCE = {
	SSO: 'sso'
};
