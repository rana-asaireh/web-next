import {STAGE_ORDER} from '@dashboard/_lib/constants/dashboard-funnel-analytics.constants';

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

export const STAGE_ORDER_SUCCESSFUL = STAGE_ORDER.SUCCESSFUL;
export const STAGE_ORDER_UNSUCCESSFUL = STAGE_ORDER.UNSUCCESSFUL;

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
