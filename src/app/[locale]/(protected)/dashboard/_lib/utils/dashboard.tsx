import type {IconProps} from '@tabler/icons-react';
import type {TablerIcon} from '@core-adapter/_lib/model/tabler-icon.type';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {FieldValues} from 'react-hook-form';
import {ITranslateFunction} from '@bloovo/web-core/models';
import dayjs from 'dayjs';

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

	// If the title already contains spaces, it's likely already translated/formatted.
	// We return it as-is (with first letter capitalized) to avoid triggering "missing message" warnings in next-intl.
	if (rawTitle.includes(' ')) {
		return rawTitle.charAt(0).toUpperCase() + rawTitle.slice(1);
	}

	const key = rawTitle.toLowerCase();
	const translated = t(key);

	// next-intl returns the key (or namespace.key) if the translation is missing.
	// We check for both exact matches and namespaced paths (e.g., "dashboard.applied").
	const isMissing = translated === key || (translated.includes('.') && translated.split('.').pop() === key);

	if (isMissing) {
		return rawTitle.charAt(0).toUpperCase() + rawTitle.slice(1);
	}

	return translated;
};

export const iconWithColor = (IconComponent: TablerIcon, color: string): TablerIcon =>
	((props: IconProps) => <IconComponent {...props} color={color} />) as unknown as TablerIcon;
