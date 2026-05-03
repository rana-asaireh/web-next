import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IOrgStructure, IPublicJobSource} from '@jobs/_lib/models/public-job-search.interface';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import dayjs from 'dayjs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';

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

	return field === 'monthly_salary_range' && settings.hide_salary_scale;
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
			(city) =>
				getFieldTranslation({field: city, locale: upperLocale, translationKey: 'job_post'}) || city.job_post
		) || [];
	const cityStr = cityList.length ? cityList.join(commaTranslation) : '';
	const country =
		getFieldTranslation({field: extra?.job_country, locale: upperLocale, translationKey: 'job_post'}) ||
		extra?.job_country?.job_post ||
		'';

	return [cityStr, country].filter(Boolean).join(commaTranslation);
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

	let daysAgoText = t('today');

	if (publishedDate) {
		const now = dayjs();
		const published = dayjs(publishedDate);
		const totalMinutes = now.diff(published, 'minute');
		const totalHours = now.diff(published, 'hour');
		const totalDays = now.startOf('day').diff(published.startOf('day'), 'day');

		if (totalMinutes < 1) {
			daysAgoText = t('today');
		} else if (totalHours < 1) {
			// Less than 1 hour → show minutes only
			daysAgoText = t('minutes_ago', {count: totalMinutes});
		} else if (totalDays < 1) {
			// Less than 1 full day → show hours and remaining minutes
			const remainingMinutes = totalMinutes - totalHours * 60;
			if (remainingMinutes > 0) {
				daysAgoText = t('hours_and_minutes_ago', {hours: totalHours, minutes: remainingMinutes});
			} else {
				daysAgoText = t('hours_ago', {count: totalHours});
			}
		} else {
			// 1 or more days
			daysAgoText = t('days_ago', {count: totalDays});
		}
	}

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
 * Validates if a salary value is a valid number.
 */
const isValidSalary = (val: number | string | undefined | null): boolean => {
	if (val === undefined || val === null) return false;
	const num = typeof val === 'string' ? parseFloat(val) : (val as number);

	return !isNaN(num) && num !== 0;
};

/**
 * Gets the monthly salary range from the job source.
 */
export const getMonthlySalaryRange = ({source}: {source: IPublicJobSource}): string => {
	const extra = source.extra_details;
	const from = extra?.expected_monthly_salary_from;
	const to = extra?.expected_monthly_salary_to;

	if (isValidSalary(from) && isValidSalary(to)) {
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

	if (isValidSalary(from) && isValidSalary(to)) {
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
