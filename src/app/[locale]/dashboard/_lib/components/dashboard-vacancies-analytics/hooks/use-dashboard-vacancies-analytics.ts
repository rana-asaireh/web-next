import {useEffect} from 'react';
import {useFormContext} from 'react-hook-form';
import {useDirection} from '@mantine/core';
import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardVacanciesAnalysis,
	IDashboardVacanciesAnalysisBucket,
	IUseDashboardVacanciesAnalytics
} from '@dashboard/_lib/models/dashboard-vacacnies-analytics-wrapper.interface';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {DIRECTIONS} from '@bloovo/web-core/constants';
import useDashboardVacancyAnalyticsDetails from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details';

const useDashboardVacanciesAnalytics = (): IUseDashboardVacanciesAnalytics => {
	const t = useTranslations('dashboard');
	const {watch, setValue} = useFormContext();
	const searchParams = useSearchParams();
	const {dir: direction} = useDirection();
	const {userLightData} = useCurrentUserContext();

	const {
		getVacancyYearSchema,
		formatChartData,
		getSegmentedCountryCitySchema,
		getVacancyAnalysisLegends,
		getAllCountriesOrCitiesInfo,
		getFormattedAllCountriesOrCities,
		checkIfFormValuesAreDifferentFromQueryParams,
		dashboardVacancyAnalysisQueryString
	} = useDashboardVacancyAnalyticsDetails();

	const {data, isLoading} = useKbFetch<IDashboardVacanciesAnalysis>({
		url: `${API_LINKS.VACANCIES_ANALYSIS}?${dashboardVacancyAnalysisQueryString}`,
		swrOptions: {revalidateOnMount: true}
	});

	const vacancyAnalysisType = searchParams?.get('vacancyAnalysisType') as string;
	const vacancyAnalysisYear = searchParams?.get('vacancyAnalysisYear') as string;

	useEffect(() => {
		if (
			checkIfFormValuesAreDifferentFromQueryParams({
				vacancyAnalysisType,
				vacancyAnalysisYear,
				watchedFields: watch
			})
		) {
			setValue('vacancyAnalysisType', vacancyAnalysisType);
			setValue('vacancyAnalysisYear', vacancyAnalysisYear);
		}
	}, [vacancyAnalysisType, vacancyAnalysisYear]);

	const allCitiesOrCountriesInfo = getAllCountriesOrCitiesInfo({
		allCitiesOrCountries: data?.allCitiesOrCountries,
		page: 1,
		t
	});
	const formattedAllCountriesOrCities = getFormattedAllCountriesOrCities(allCitiesOrCountriesInfo);
	const buckets =
		(
			data?.total_vacancies_by_country_city as {
				total_vacancies_by_country_city?: IDashboardVacanciesAnalysisBucket[];
			}
		)?.total_vacancies_by_country_city ||
		(data?.total_vacancies_by_country_city as IDashboardVacanciesAnalysisBucket[]) ||
		data?.buckets ||
		data?.docs;
	const chartsDataWithAllCountriesOrCities = (
		allCitiesOrCountriesInfo ? [formattedAllCountriesOrCities, ...(buckets || [])] : buckets
	) as IDashboardVacanciesAnalysisBucket[];

	const rawChartData = formatChartData({chartsData: chartsDataWithAllCountriesOrCities});
	const chartData = direction === DIRECTIONS.LTR ? rawChartData : rawChartData?.reverse();

	const [watchedVacancyAnalysisType, watchedVacancyAnalysisYear] = watch([
		'vacancyAnalysisType',
		'vacancyAnalysisYear'
	]);

	return {
		isLoading,
		direction,
		legends: getVacancyAnalysisLegends({t}),
		chartData,
		segmentedSchema: getSegmentedCountryCitySchema({t}),
		vacancyYearSchema: getVacancyYearSchema(),
		searchParams,
		watchedVacancyAnalysisType,
		watchedVacancyAnalysisYear,
		vacanciesAnalyticsPage: DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS(userLightData?.type)
	};
};

export default useDashboardVacanciesAnalytics;
