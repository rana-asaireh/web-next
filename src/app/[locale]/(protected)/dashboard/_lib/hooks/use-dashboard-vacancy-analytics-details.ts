import {IDashboardVacancyDetails} from '@dashboard/_lib/models/dashboard-vacancies-analytics-wrapper.interface';
import {useFormContext} from 'react-hook-form';
import {
	getSegmentedCountryCitySchema,
	getVacancyYearSchema,
	formatVacancyChartData,
	getVacancyAnalysisLegends,
	getVacancyAnalyticsTableDetailsHead,
	getAllCountriesOrCitiesInfo,
	getVacancyAnalyticsDetailsBody,
	getFormattedAllCountriesOrCities,
	resolveVacancyAnalyticsPageNumber,
	checkIfFormValuesAreDifferentFromQueryParams
} from '@dashboard/_lib/utils/dashboard-vacancy-analytics-details';
import {useSearchParams} from 'next/navigation';
import {excludeKeysFormSearchParams} from '@bloovo/web-core/utils';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';
import {useWatch} from 'react-hook-form';
import {useLocale} from 'next-intl';

const useDashboardVacancyDetails = (): IDashboardVacancyDetails => {
	const {control} = useFormContext() || {};
	const locale = useLocale().toUpperCase();
	const searchParams = useSearchParams();

	const vacancy_analysis_type = useWatch({
		control,
		name: 'vacancy_analysis_type'
	}) as string;
	const vacancy_analysis_year = useWatch({
		control,
		name: 'vacancy_analysis_year'
	}) as string;

	const searchParamsExcluded = excludeKeysFormSearchParams({
		searchParams,
		excludedKeys: [
			'timeFrame',
			'dateFrom',
			'dateTo',
			'yearly',
			'vacancy_analysis_type',
			'vacancy_analysis_year',
			'page'
		]
	});

	const queryParamsObj: Record<string, string> = {
		...searchParamsExcluded,
		vacancy_analysis_type: vacancy_analysis_type,
		...(vacancy_analysis_year && {vacancy_analysis_year})
	};

	const dashboardVacancyAnalysisQueryString = formatDashboardDateParams(
		new URLSearchParams(queryParamsObj)
	).toString();

	return {
		dashboardVacancyAnalysisQueryString,
		getSegmentedCountryCitySchema,
		getVacancyYearSchema,
		formatChartData: (args) => formatVacancyChartData({...args, locale}),
		getVacancyAnalysisLegends,
		getVacancyAnalyticsTableDetailsHead: (args) =>
			getVacancyAnalyticsTableDetailsHead({...args, vacancy_analysis_type}),
		getAllCountriesOrCitiesInfo: (args) => getAllCountriesOrCitiesInfo({...args, vacancy_analysis_type}),
		getVacancyAnalyticsDetailsBody: (args) => getVacancyAnalyticsDetailsBody({...args, locale}),
		getFormattedAllCountriesOrCities,
		resolveVacancyAnalyticsPageNumber: (args) =>
			resolveVacancyAnalyticsPageNumber({
				...args,
				searchParams_vacancy_analysis_type: searchParams?.get('vacancy_analysis_type') || '',
				watchedFields_vacancy_analysis_type: vacancy_analysis_type
			}),
		checkIfFormValuesAreDifferentFromQueryParams: (args) =>
			checkIfFormValuesAreDifferentFromQueryParams({
				...args,
				vacancy_analysis_type: searchParams?.get('vacancy_analysis_type') || '',
				vacancy_analysis_year: searchParams?.get('vacancy_analysis_year') || ''
			})
	};
};

export default useDashboardVacancyDetails;
