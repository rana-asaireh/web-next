import {useTranslations, useLocale} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {IPublicJobHit, IUsePublicJobCardResult} from '../models/public-job-search.interface';
import {
	getOrgStructureUnitsName,
	getMonthlySalaryRange,
	getConvertedMonthlySalaryRange,
	canDisplayMonthlySalaryRange,
	isPublicJobFieldHidden,
	getJobLocationText,
	getJobDates,
	getPublicJobLogoUrl,
	decodeHtmlEntities
} from '../utils/public-job-card';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const usePublicJobCard = ({job}: {job: IPublicJobHit}): IUsePublicJobCardResult => {
	const t = useTranslations('public_jobs');
	const locale = useLocale() as LanguagesAbbreviations;
	const upperLocale = locale.toUpperCase();
	const {settings: websiteSettings} = useWebsiteSettings();
	const {
		show_org_structure_unit = true,
		matching_score_enabled = true,
		is_all_share_options_off = false,
		show_referred_candidates_from_candidate_side
	} = websiteSettings || {};

	const {userLightData, userFullData} = useCurrentUser();
	const isAuthenticated = !!userLightData?.accessToken;
	const source = job._source;
	const jobId = job._id;
	const {basic_details, extra_details} = source;
	const {title: basicTitle, org_structure} = basic_details || {};
	const {
		is_applied: extraIsApplied,
		score: extraScore,
		salary_currency,
		currency,
		converted_currency
	} = extra_details || {};

	const title = getFieldTranslation({field: source, locale: upperLocale, translationKey: 'job_title'}) || basicTitle;
	const company = getFieldTranslation({field: org_structure, locale: upperLocale}) || org_structure?.name;
	const logoSrc = getPublicJobLogoUrl({source, upperLocale});

	// Org structure units
	const isOrgStructureUnitsVisible = show_org_structure_unit;
	const commaTranslation = t('comma_v4') || ', ';
	const orgStructureUnitsName = isOrgStructureUnitsVisible
		? getOrgStructureUnitsName({source, upperLocale, commaTranslation})
		: '';

	// Location
	const locationText = getJobLocationText({source, upperLocale, commaTranslation});

	// Dates
	const {daysAgoText, postedOnText, closeDateText} = getJobDates({source, t});

	// Actions & Scores
	const isApplied = job.is_applied || extraIsApplied || source.is_applied;
	const score = job.score ?? extraScore ?? source.score;
	const isMatchingScoreEnabled = matching_score_enabled;
	const showScore = isMatchingScoreEnabled && score != null;
	const isAllShareOptionsOff = is_all_share_options_off;

	// Refer Candidate
	const shouldShowReferCandidateButton = !!(
		show_referred_candidates_from_candidate_side && userFullData?.is_internal
	);

	// Salary Calculation
	const isSalaryHiddenBySettings = isPublicJobFieldHidden({settings: websiteSettings, field: 'monthly_salary_range'});
	const monthlySalaryRange = getMonthlySalaryRange({source});
	const convertedMonthlySalaryRange = getConvertedMonthlySalaryRange({source});
	const decodedCurrencyAbbreviation = decodeHtmlEntities(
		salary_currency?.abbreviation || currency?.abbreviation || ''
	);
	const convertedCurrency = converted_currency || '';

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
		score,
		showScore,
		isAllShareOptionsOff,
		shouldShowReferCandidateButton,
		monthlySalaryRange,
		convertedMonthlySalaryRange,
		canDisplayMonthlySalaryRange: canDisplaySalary,
		decodedCurrencyAbbreviation,
		convertedCurrency,
		orgStructureUnitsName
	};
};
