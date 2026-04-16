import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {FieldValues} from 'react-hook-form';
import {getCurrentYear} from '@core-adapter/_lib/utils/general';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const removeNullableFields = ({fields}: {fields: FieldValues}): Record<string, unknown> =>
	Object.fromEntries(Object.entries(fields).filter(([_key, value]) => value != null && value !== ''));

export const getDashboardDefaultValues = (): IDashboardFormData => {
	const currentYear = getCurrentYear();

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
