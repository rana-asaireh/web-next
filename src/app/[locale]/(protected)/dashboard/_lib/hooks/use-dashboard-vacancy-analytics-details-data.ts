import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardVacanciesAnalysis,
	IUseDashboardVacancyAnalyticsDetailsData
} from '@dashboard/_lib/models/dashboard-vacancies-analytics-wrapper.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import useDashboardVacancyAnalyticsDetails from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details';
import {VACANCY_ANALYTICS_DETAILS_PAGE_LIMIT} from '@dashboard/_lib/constants/constants';

const useDashboardVacancyAnalyticsDetailsData = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): IUseDashboardVacancyAnalyticsDetailsData => {
	const t = useTranslations('dashboard');
	const {getAllCountriesOrCitiesInfo, getVacancyAnalyticsTableDetailsHead, getVacancyAnalyticsDetailsBody} =
		useDashboardVacancyAnalyticsDetails();

	// Ensure `page` exists safely defaulting to 1 for API structure compliance
	const page = Number(searchParams.page) || 1;
	const paramsObj = {...searchParams, page: String(page)};
	const queryString = convertSearchParamsToQueryString({searchParams: paramsObj});

	const {data, isLoading} = useKbFetch<IDashboardVacanciesAnalysis>({
		url: `${API_LINKS.VACANCIES_ANALYSIS}${queryString}`,
		swrOptions: {revalidateOnMount: true}
	});

	const apiTotal =
		(typeof data?.allCitiesOrCountries?.total === 'object'
			? data?.allCitiesOrCountries?.total?.value
			: data?.allCitiesOrCountries?.total) ||
		data?.totalDocs ||
		data?.total;

	const pages =
		data?.pages ??
		Math.ceil((apiTotal ?? (Array.isArray(data) ? data.length : 0)) / Number(VACANCY_ANALYTICS_DETAILS_PAGE_LIMIT));

	const head = getVacancyAnalyticsTableDetailsHead({t});
	const body = getVacancyAnalyticsDetailsBody({
		buckets: Array.isArray(data) ? data : data?.buckets || data?.docs
	});

	const countriesOrCitiesInfo = getAllCountriesOrCitiesInfo({
		t,
		allCitiesOrCountries: data?.allCitiesOrCountries
	});
	if (countriesOrCitiesInfo) body?.unshift(countriesOrCitiesInfo);

	return {isLoading, head, body, pages, queryString, page};
};

export default useDashboardVacancyAnalyticsDetailsData;
