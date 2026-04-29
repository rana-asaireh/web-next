import {useFormContext} from 'react-hook-form';
import {useDirection} from '@mantine/core';
import {useSearchParams, useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardVacanciesAnalysis,
	IDashboardVacanciesAnalysisBucket,
	IUseDashboardVacanciesAnalytics
} from '@dashboard/_lib/models/dashboard-vacancies-analytics-wrapper.interface';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {DIRECTIONS} from '@bloovo/web-core/constants';
import useDashboardVacancyAnalyticsDetails from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details';
import {useDashboardJobDetails} from '@dashboard/_lib/hooks/dashboard-job-details/use-dashboard-job-details';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

const useDashboardVacanciesAnalytics = (): IUseDashboardVacanciesAnalytics => {
	const t = useTranslations('dashboard');
	const {watch, getValues} = useFormContext();
	const searchParams = useSearchParams();
	const router = useRouter();
	const {dir: direction} = useDirection();
	const {userLightData} = useCurrentUserContext();

	const {
		getVacancyYearSchema,
		formatChartData,
		getSegmentedCountryCitySchema,
		getVacancyAnalysisLegends,
		getAllCountriesOrCitiesInfo,
		getFormattedAllCountriesOrCities,
		dashboardVacancyAnalysisQueryString
	} = useDashboardVacancyAnalyticsDetails();

	const {data, isLoading} = useKbFetch<IDashboardVacanciesAnalysis>({
		url: `${API_LINKS.VACANCIES_ANALYSIS}?${dashboardVacancyAnalysisQueryString}`,
		swrOptions: {revalidateOnMount: true}
	});

	const {yearsDropdown: jobPostYearsDropdown} = useDashboardJobDetails();

	const allCitiesOrCountriesInfo = getAllCountriesOrCitiesInfo({
		allCitiesOrCountries: data?.allCitiesOrCountries,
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

	watch(['vacancy_analysis_type', 'vacancy_analysis_year']);

	const vacanciesAnalyticsPage = getRouteWithLocale({
		route: DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS(userLightData?.type)
	});

	const handleNavigateToDetails = () => {
		const formValues = getValues();
		const params = new URLSearchParams(Object.fromEntries(searchParams?.entries() ?? []));
		const type = formValues.vacancy_analysis_type;
		const year = formValues.vacancy_analysis_year;

		if (type) {
			params.set('vacancy_analysis_type', type);
		}
		if (year) {
			params.set('vacancy_analysis_year', year);
		}
		router.push(`${vacanciesAnalyticsPage}?${params.toString()}`);
	};

	return {
		isLoading,
		direction,
		legends: getVacancyAnalysisLegends({t}),
		chartData,
		segmentedSchema: getSegmentedCountryCitySchema({t}),
		vacancyYearSchema: getVacancyYearSchema(data?.years_dropdown ?? jobPostYearsDropdown),
		vacanciesAnalyticsPage,
		handleNavigateToDetails
	};
};

export default useDashboardVacanciesAnalytics;
