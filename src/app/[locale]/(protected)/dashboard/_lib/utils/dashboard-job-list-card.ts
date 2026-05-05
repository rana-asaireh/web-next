import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {JOB_LIST_CARD_THEME} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';
import {IJobPostHit} from '@dashboard/_lib/models/dashboard-job-post-search.interface';
import {CardColor} from '@dashboard/_lib/models/dashboard.type';
import {ITranslateFunction} from '@bloovo/web-core/models';

export interface IDashboardJobListCardView {
	title: string;
	jobLocation: string;
	createdOn: string;
	expiryDay: string;
	expiryMonthYear: string;
	cardBg: string;
	accent: string;
	badgeBg: string;
	badgeDayText: string;
}

export const getDashboardJobListCardView = ({
	job,
	color,
	locale,
	t
}: {
	job: IJobPostHit;
	color: CardColor;
	locale: string;
	t: ITranslateFunction;
}): IDashboardJobListCardView => {
	const lang = locale.toUpperCase() as LanguagesAbbreviations;
	const {basic_details, extra_details, created_at, translations} = job._source;
	const {job_city, job_country, expiry_date} = extra_details ?? {};
	const [firstCity] = job_city ?? [];

	const title = translations?.[lang]?.title || basic_details?.title || '';
	const cityName = getFieldTranslation({field: firstCity, translationKey: 'job_post', locale}) || '';
	const countryName = getFieldTranslation({field: job_country, translationKey: 'job_post', locale}) || '';
	const jobLocation = [cityName, countryName].filter(Boolean).join(t('comma'));
	const createdOn = formatDate({dateString: created_at, locale: lang});

	const expiryDateObj = expiry_date ? new Date(expiry_date) : null;
	const expiryDay = expiryDateObj ? expiryDateObj.toLocaleDateString(locale, {day: 'numeric'}) : '';
	const expiryMonthYear = expiryDateObj
		? `${expiryDateObj.toLocaleDateString(locale, {month: 'short'})}, ${expiryDateObj.toLocaleDateString(locale, {year: 'numeric'})}`
		: '';

	const {cardBg, accent, badgeBg, badgeDayText} = JOB_LIST_CARD_THEME[color];

	return {title, jobLocation, createdOn, expiryDay, expiryMonthYear, cardBg, accent, badgeBg, badgeDayText};
};
