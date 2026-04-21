import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {FieldValues} from 'react-hook-form';
import {ITranslateFunction} from '@bloovo/web-core/models';
import dayjs from 'dayjs';
import {DASHBOARD_FILTER_DATE_PARAMS_TO_FORMAT} from '../constants/dashboard-jobs-analytics.constants';

export const formatDashboardDateParams = (params: URLSearchParams): URLSearchParams => {
	const result = new URLSearchParams(params);
	DASHBOARD_FILTER_DATE_PARAMS_TO_FORMAT.forEach((key) => {
		const value = result.get(key);
		if (value) {
			const formatted = dayjs(value).format('YYYY-MM-DD');
			if (formatted !== 'Invalid Date') result.set(key, formatted);
		}
	});

	return result;
};

export const normalizeDashboardLocationStatusToStringArray = (value: string | string[] | undefined): string[] =>
	Array.isArray(value) ? value : value ? [value] : [];

export const removeNullableFields = ({fields}: {fields: FieldValues}): Record<string, unknown> =>
	Object.fromEntries(Object.entries(fields).filter(([_key, value]) => value != null && value !== ''));

export const getDashboardDefaultValues = (): IDashboardFormData => {
	const currentYear = String(dayjs().year());

	return {
		vacancy_analysis_type: 'country',
		vacancy_analysis_year: currentYear,
		timeFrameApplication: 'all',
		timeFrameLocation: 'yearly',
		yearly: currentYear,
		quarterly: currentYear,
		yearlyApplication: currentYear,
		yearlyLocation: currentYear,
		locationType: 'country',
		posted_date: [null, null],
		country: [],
		city: []
	};
};

export const resolveDashboardTitle = ({t, rawTitle}: {t: ITranslateFunction; rawTitle?: string}): string => {
	if (!rawTitle) return '';

	// If the title already contains spaces or uppercase letters, it's likely already translated/formatted.
	// We return it as-is (with first letter capitalized) to avoid triggering "missing message" warnings in next-intl.
	if (rawTitle.includes(' ') || /[A-Z]/.test(rawTitle)) {
		return rawTitle.charAt(0).toUpperCase() + rawTitle.slice(1);
	}

	const key = rawTitle.toLowerCase();
	const translated = t(key);

	if (translated === key) {
		return rawTitle.charAt(0).toUpperCase() + rawTitle.slice(1);
	}

	return translated;
};
