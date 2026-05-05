import {useTranslations, useLocale} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {TranslationDetails} from '@bloovo/web-core/ui';
import {IPublicJobHit, IUsePublicJobCardResult} from '../models/public-job-search.interface';
import {
	getMonthlySalaryRange,
	getConvertedMonthlySalaryRange,
	canDisplayMonthlySalaryRange,
	isPublicJobFieldHidden,
	getJobLocationText,
	getJobDates,
	getPublicJobLogoUrl
} from '../utils/public-job/public-job-card';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {decodeHtmlEntities} from '@core-adapter/_lib/utils/general';

export const usePublicJobCard = ({job}: {job: IPublicJobHit}): IUsePublicJobCardResult => {
	const t = useTranslations('public_jobs');
	const locale = useLocale() as LanguagesAbbreviations;
	const upperLocale = locale.toUpperCase();
	const {settings: websiteSettings} = useWebsiteSettings();
	const {is_all_share_options_off = false} = websiteSettings || {};

	const {userLightData} = useCurrentUserContext();
	const isAuthenticated = !!userLightData?.accessToken;
	const source = job._source;
	const jobId = job._id;
	const {basic_details, extra_details} = source;
	const {title: basicTitle, org_structure} = basic_details || {};
	const {is_applied: extraIsApplied, salary_currency, currency, converted_currency} = extra_details || {};

	const title =
		getFieldTranslation({
			field: source,
			locale: upperLocale,
			translationKey: 'title' as keyof TranslationDetails
		}) || basicTitle;
	const company = getFieldTranslation({field: org_structure, locale: upperLocale}) || org_structure?.name;
	const logoSrc = getPublicJobLogoUrl({source, upperLocale});

	const commaTranslation = t('comma_v4') || ', ';
	// Location
	const locationText = getJobLocationText({source, upperLocale, commaTranslation});

	// Dates
	const {daysAgoText, postedOnText, closeDateText} = getJobDates({source, t});

	// Actions
	const isApplied = job.is_applied || extraIsApplied || source.is_applied;
	const isAllShareOptionsOff = is_all_share_options_off;

	// Salary Calculation
	const isSalaryHiddenBySettings = isPublicJobFieldHidden({settings: websiteSettings, field: 'monthly_salary_range'});
	const monthlySalaryRange = getMonthlySalaryRange({source});
	const convertedMonthlySalaryRange = getConvertedMonthlySalaryRange({source});
	const decodedCurrencyAbbreviation = decodeHtmlEntities({
		str: salary_currency?.abbreviation || currency?.abbreviation || ''
	});
	const convertedCurrency = decodeHtmlEntities({str: converted_currency || ''});

	const canDisplaySalary = canDisplayMonthlySalaryRange({
		source,
		monthlySalaryRange,
		convertedMonthlySalaryRange,
		isSalaryHiddenBySettings
	});

	return {
		t,
		isAuthenticated,
		jobId,
		title,
		company,
		logoSrc,
		locationText,
		daysAgoText,
		postedOnText,
		closeDateText,
		isApplied,
		isAllShareOptionsOff,
		monthlySalaryRange,
		convertedMonthlySalaryRange,
		canDisplayMonthlySalaryRange: canDisplaySalary,
		decodedCurrencyAbbreviation,
		convertedCurrency
	};
};
