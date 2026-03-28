import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IPublicJobSource, IOrgStructureUnit, IOrgStructure} from '../models/public-job-search.interface';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import dayjs from 'dayjs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';

/**
 * Decodes HTML entities in a string.
 */
export const decodeHtmlEntities = (str: string): string => {
	if (typeof window === 'undefined') return str; // Fallback for SSR
	const parser = new DOMParser();
	const doc = parser.parseFromString(`<!doctype html><body>${str}`, 'text/html');

	return doc.body.textContent || '';
};

/**
 * Checks if a specific field in the public job card should be hidden based on website settings.
 */
export const isPublicJobFieldHidden = ({
	settings,
	field
}: {
	settings: IWebsiteSettings | undefined;
	field: string;
}): boolean => {
	if (!settings) return false;

	if (settings.hidden_fields?.includes(field)) {
		return true;
	}

	if (field === 'monthly_salary_range' && settings.hide_salary_scale) {
		return true;
	}

	return false;
};

/**
 * Formats the names of organization structure units for display.
 */
export const getOrgStructureUnitsName = ({
	source,
	upperLocale,
	commaTranslation
}: {
	source: IPublicJobSource;
	upperLocale: string;
	commaTranslation: string;
}): string => {
	const hiddenUnits = new Set(source.hidden_fields?.org_structure_units || []);

	const orgStructureUnits =
		source.basic_details?.org_structure_units
			?.filter((unit: IOrgStructureUnit) => !hiddenUnits.has(unit._id))
			?.map((unit: IOrgStructureUnit) =>
				(getFieldTranslation({field: unit, locale: upperLocale, translationKey: 'name'}) || unit.name)?.trim()
			)
			.filter(Boolean) || [];

	return orgStructureUnits.join(commaTranslation);
};

/**
 * Gets the location text for the job.
 */
export const getJobLocationText = ({
	source,
	upperLocale,
	commaTranslation
}: {
	source: IPublicJobSource;
	upperLocale: string;
	commaTranslation: string;
}): string => {
	const extra = source.extra_details;
	const cityList =
		extra?.job_city?.map(
			(c) => getFieldTranslation({field: c, locale: upperLocale, translationKey: 'job_post'}) || c.job_post
		) || [];
	const cityStr = cityList.length ? cityList.join(commaTranslation) : '';
	const country =
		getFieldTranslation({field: extra?.job_country, locale: upperLocale, translationKey: 'job_post'}) ||
		extra?.job_country?.job_post ||
		'';

	return [cityStr, country].filter(Boolean).join(', ');
};

/**
 * Gets formatted dates for the job card.
 */
export const getJobDates = ({
	source,
	t
}: {
	source: IPublicJobSource;
	t: ITranslateFunction;
}): {daysAgoText: string; postedOnText: string | null; closeDateText: string | null} => {
	const extra = source.extra_details;
	const publishedDate = source.publishing_date || extra?.publishedDate || extra?.publishing_date;
	const expiryDate = extra?.expiry_date;

	const daysAgo = publishedDate ? dayjs().startOf('day').diff(dayjs(publishedDate).startOf('day'), 'day') : 0;
	const daysAgoText = daysAgo === 0 ? t('today') : t('days_ago', {days: daysAgo});

	const postedOnText = publishedDate ? dayjs(publishedDate).format('DD MMMM, YYYY') : null;
	const closeDateText = expiryDate ? dayjs(expiryDate).format('DD MMMM, YYYY') : null;

	return {daysAgoText, postedOnText, closeDateText};
};

/**
 * Gets the logo URL for the job.
 */
export const getPublicJobLogoUrl = ({
	source,
	upperLocale
}: {
	source: IPublicJobSource;
	upperLocale: string;
}): string | undefined => {
	const logoId =
		getFieldTranslation<IOrgStructure['logo']>({
			field: source.basic_details?.org_structure?.logo,
			locale: upperLocale
		}) || source.basic_details?.org_structure?.logo?.logo;

	return typeof logoId === 'string' && logoId.trim().length > 0
		? getStreamableFileUrl({
				id: logoId,
				fileApiConfig: FILE_API_CONFIG,
				isServerSide: true
			})
		: undefined;
};

/**
 * Gets the monthly salary range from the job source.
 */
export const getMonthlySalaryRange = ({source}: {source: IPublicJobSource}): string => {
	const extra = source.extra_details;
	const from = extra?.expected_monthly_salary_from;
	const to = extra?.expected_monthly_salary_to;

	if (from && to) {
		return `${from} - ${to}`;
	}

	return '';
};

/**
 * Gets the converted monthly salary range from the job source.
 */
export const getConvertedMonthlySalaryRange = ({source}: {source: IPublicJobSource}): string => {
	const extra = source.extra_details;
	const from = extra?.converted_expected_monthly_salary_from;
	const to = extra?.converted_expected_monthly_salary_to;

	if (from && to) {
		return `${from} - ${to}`;
	}

	return '';
};

/**
 * Determines if the monthly salary range should be displayed.
 */
export const canDisplayMonthlySalaryRange = ({
	source,
	monthlySalaryRange,
	convertedMonthlySalaryRange,
	isSalaryHiddenBySettings = false
}: {
	source: IPublicJobSource;
	monthlySalaryRange: string;
	convertedMonthlySalaryRange: string;
	isSalaryHiddenBySettings?: boolean;
}): boolean => {
	const isVisibleByAdmin = !source.hidden_fields?.monthly_salary_range;

	return !!(isVisibleByAdmin && !isSalaryHiddenBySettings && (monthlySalaryRange || convertedMonthlySalaryRange));
};
