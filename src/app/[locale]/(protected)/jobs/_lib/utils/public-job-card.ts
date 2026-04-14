import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IOrgStructure, IPublicJobSource, ISocialOption} from '../models/public-job-search.interface';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import dayjs from 'dayjs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {ISocialMediaSettings} from '@settings/_lib/models/website-settings.interface';
import {SOCIAL_BUTTONS_URL, APPLICATIONS_SOURCE} from '../constants/public-jobs.constants';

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

export const getSocialOptions = (socialMediaSettings: ISocialMediaSettings): ISocialOption[] => {
	const {FACEBOOK, TWITTER, LINKEDIN, WHATSAPP} = APPLICATIONS_SOURCE;
	const {show_facebook_icon, show_twitter_icon, show_linkedIn_icon, show_whatsapp_icon} = socialMediaSettings;

	return [
		{
			id: FACEBOOK,
			icon: 'facebook',
			color: '#1877F2',
			href: SOCIAL_BUTTONS_URL.FACEBOOK,
			visible: !!show_facebook_icon
		},
		{
			id: TWITTER,
			icon: 'x',
			color: '#000000',
			href: SOCIAL_BUTTONS_URL.TWITTER,
			visible: !!show_twitter_icon
		},
		{
			id: LINKEDIN,
			icon: 'linkedin',
			color: '#0A66C2',
			href: SOCIAL_BUTTONS_URL.LINKEDIN,
			visible: !!show_linkedIn_icon
		},
		{
			id: WHATSAPP,
			icon: 'whatsapp',
			color: '#25D366',
			href: SOCIAL_BUTTONS_URL.WHATSAPP,
			visible: !!show_whatsapp_icon
		}
	].filter((opt) => opt.visible);
};
