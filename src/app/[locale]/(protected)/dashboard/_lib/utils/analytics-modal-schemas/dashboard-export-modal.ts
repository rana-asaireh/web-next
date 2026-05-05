import {MODAL_SEARCH_URL_KEY} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';
import {
	IDashboardAnalyticsModalSchema,
	IDashboardAnalyticsModalParams,
	IDashboardAnalyticsModalState
} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {UrlSearchParamsInput} from '@dashboard/_lib/models/dashboard.type';

const buildQueryString = (params: Record<string, string | number | boolean | undefined | null>): string =>
	new URLSearchParams(
		Object.entries(params).reduce<Record<string, string>>((acc, [key, value]) => {
			if (value !== undefined && value !== null && value !== '') acc[key] = String(value);

			return acc;
		}, {})
	).toString();

const resolveUrlParams = (searchParams: UrlSearchParamsInput, explicitQueryString?: string): Record<string, string> => {
	const relevantParams = {...Object.fromEntries(searchParams ?? [])};
	delete relevantParams.page;
	delete relevantParams[MODAL_SEARCH_URL_KEY];

	const explicitParams = explicitQueryString
		? Object.fromEntries(new URLSearchParams(explicitQueryString).entries())
		: {};

	return {...relevantParams, ...explicitParams};
};

export const buildModalFetchUrl = (
	schema: IDashboardAnalyticsModalSchema,
	params: IDashboardAnalyticsModalParams,
	state: IDashboardAnalyticsModalState,
	searchParams: UrlSearchParamsInput
): string | null => {
	const endpoint = schema.getEndpoint(params);
	if (!endpoint) return null;

	const modalQueryParams = schema.buildQueryParams(params, state);
	const urlParams = resolveUrlParams(searchParams, params.dashboardQueryString);
	const merged = {...urlParams, ...modalQueryParams};
	const qs = buildQueryString(merged);

	return `${endpoint}?${qs}`;
};

export const buildModalExportUrl = (
	schema: IDashboardAnalyticsModalSchema,
	params: IDashboardAnalyticsModalParams,
	state: IDashboardAnalyticsModalState,
	searchParams: UrlSearchParamsInput
): string | null => {
	if (!schema.export) return null;

	const endpoint = schema.export.getEndpoint(params);
	if (!endpoint) return null;

	const exportParams = {...schema.buildQueryParams(params, state)};
	delete exportParams.page;
	const urlParams = resolveUrlParams(searchParams, params.dashboardQueryString);
	const merged = {...urlParams, ...exportParams};
	const qs = buildQueryString(merged);

	return qs ? `${endpoint}?${qs}` : endpoint;
};
