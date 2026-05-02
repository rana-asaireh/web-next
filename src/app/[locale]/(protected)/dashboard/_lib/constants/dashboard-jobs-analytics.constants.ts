import {STAGES_ORDER} from '@jobs/_lib/constants/constants';
import {IJobDetailStat} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {CardColor} from '@dashboard/_lib/models/dashboard-job-post-search.type';
import {
	IconBrandLinkedin,
	IconBrandFacebook,
	IconBrandX,
	IconBrandWhatsapp,
	IconMail,
	IconWorld,
	IconBuilding,
	IconProps
} from '@tabler/icons-react';
import {ComponentType} from 'react';
import {ISectionAndLabelColor} from '@dashboard/_lib/models/dashboard-progress-with-legend.interface';

export const ANALYTICS_MODAL_DEFAULT_PAGE = 1;
export const ANALYTICS_MODAL_DEFAULT_SORT = 'desc';
export const MODAL_SEARCH_FIELD = 'modalSearch';
export const ANALYTICS_MODAL_TABLE_LOADING_ROWS = 6;
export const ANALYTICS_MODAL_SORT_OPTIONS = [
	{value: 'asc', iconKey: 'asc'},
	{value: 'desc', iconKey: 'desc'}
];

/** URL search-param key used by KbTopSearchPrimaryInput inside the analytics modal.
 *  Must be excluded from buildModalFetchUrl's URL-param merge so it never leaks to the API. */
export const MODAL_SEARCH_URL_KEY = 'analyticsSearch';

export const STAGE_ORDER_SUCCESSFUL = STAGES_ORDER.SUCCESSFUL;
export const STAGE_ORDER_UNSUCCESSFUL = STAGES_ORDER.UNSUCCESSFUL;

export const DASHBOARD_JOB_STATUS = {
	PUBLISHED: 'published',
	SUCCESSFUL: 'successful',
	REQUESTED: 'requested',
	HOLD: 'hold',
	CANCELED: 'canceled',
	TRANSFER: 'transfer',
	SOURCING: 'sourcing',
	BALANCE: 'balance',
	PUBLISHED_ACTIVE: 'published-active',
	REFERRED_CANDIDATES: 'referred-candidates',
	EXPIRED: 'expired'
};

export const DASHBOARD_JOB_SECTIONS = {
	JOB_VACANCY_STATS: 'job_vacancy_stats'
};

export const PROCESS_STAGES_ORDER = [
	'avg_interview',
	'avg_assessment',
	'avg_checklist_with_upload',
	'avg_offer_cycle',
	'avg_profile_approval',
	'avg_reviewed',
	'avg_successful',
	'avg_unsuccessful',
	'avg_inviews'
];

export const DEFAULT_JOB_DETAILS_STATS: IJobDetailStat[] = [
	{key: 'total-requested', is_hidden: false},
	{key: 'total-successful', is_hidden: false},
	{key: 'total-published', is_hidden: false},
	{key: 'total-on-balance', is_hidden: false},
	{key: 'total-on-hold', is_hidden: false},
	{key: 'total-cancelled', is_hidden: false},
	{key: 'total-transfer', is_hidden: false},
	{key: 'total-sourcing', is_hidden: false},
	{key: 'total-open-vacancies', is_hidden: false},
	{key: 'total-referred', is_hidden: false}
];

export const JOB_LIST_CARD_THEME: Record<
	CardColor,
	{cardBg: string; accent: string; badgeBg: string; badgeDayText: string}
> = {
	blue: {
		cardBg: 'var(--mantine-color-primary-1)',
		accent: 'var(--mantine-color-misc-5)',
		badgeBg: 'var(--mantine-color-primary-0)',
		badgeDayText: 'var(--mantine-color-dark-8)'
	},
	yellow: {
		cardBg: 'var(--mantine-color-warning-9)',
		accent: 'var(--mantine-color-misc-5)',
		badgeBg: 'var(--mantine-color-warning-1)',
		badgeDayText: 'var(--mantine-color-dark-8)'
	},
	red: {
		cardBg: 'var(--mantine-color-red-0)',
		accent: 'var(--mantine-color-misc-5)',
		badgeBg: 'var(--mantine-color-red-2)',
		badgeDayText: 'var(--mantine-color-red-8)'
	}
};

export const JOB_SOURCES_CONFIG: Record<
	string,
	{
		icon: ComponentType<IconProps>;
		color: string;
	}
> = {
	facebook: {icon: IconBrandFacebook, color: '#1877F2'},
	twitter: {icon: IconBrandX, color: '#000000'},
	whatsapp: {icon: IconBrandWhatsapp, color: '#25D366'},
	linkedin: {icon: IconBrandLinkedin, color: '#0077b5'},
	email: {icon: IconMail, color: '#868e96'},
	gulf: {icon: IconWorld, color: '#00AEEF'},
	'gulf.com': {icon: IconWorld, color: '#00AEEF'},
	default: {icon: IconBuilding, color: '#868e96'}
};

export const DEFAULT_JOB_SOURCES = [
	{source: 'facebook', ...JOB_SOURCES_CONFIG.facebook},
	{source: 'twitter', ...JOB_SOURCES_CONFIG.twitter},
	{source: 'whatsapp', ...JOB_SOURCES_CONFIG.whatsapp},
	{source: 'linkedin', ...JOB_SOURCES_CONFIG.linkedin},
	{source: 'email', ...JOB_SOURCES_CONFIG.email}
];

export const PROCESS_LOG_DOCUMENT_COMMENT_KEYS = new Set([
	'uploaded_document',
	'document_upload',
	'document_approved',
	'document_rejected',
	'document_received',
	'offer_shared'
]);

export const DASHBOARD_FILTER_DATE_PARAMS_TO_FORMAT = ['posted_from', 'posted_to', 'from', 'to'];

export const DASHBOARD_PROGRESS_COLORS: ISectionAndLabelColor = {
	0: {
		sectionColor: 'color-mix(in srgb, var(--mantine-color-primary-filled), #0000 80%)',
		labelColor: '#000'
	},
	1: {
		sectionColor: 'color-mix(in srgb, var(--mantine-color-primary-filled), #0000 70%)',
		labelColor: '#000'
	},
	2: {
		sectionColor: 'color-mix(in srgb, var(--mantine-color-primary-filled), #0000 60%)',
		labelColor: '#000'
	},
	3: {
		sectionColor: 'color-mix(in srgb, var(--mantine-color-primary-filled), #0000 50%)',
		labelColor: '#000'
	}
};
