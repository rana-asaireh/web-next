import {useEffect} from 'react';
import {useFormContext} from 'react-hook-form';
import {usePathname, useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardVacanciesAnalysis,
	IUseDashboardVacancyAnalyticsDetailsData
} from '@dashboard/_lib/models/dashboard-vacancies-analytics-wrapper.interface';
import {convertSearchParamsToQueryString, updateQueryString} from '@bloovo/web-core/utils';
import useDashboardVacancyAnalyticsDetails from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details';
import {VACANCY_ANALYTICS_DETAILS_PAGE_LIMIT} from '@dashboard/_lib/constants/constants';

const useDashboardVacancyAnalyticsDetailsData = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): IUseDashboardVacancyAnalyticsDetailsData => {
	const t = useTranslations('dashboard');
	const router = useRouter();
	const pathname = usePathname();
	const queryString = convertSearchParamsToQueryString({searchParams});
	const page = Number(searchParams.page) || 1;

	const {
		getAllCountriesOrCitiesInfo,
		getVacancyAnalyticsTableDetailsHead,
		getVacancyAnalyticsDetailsBody,
		getApiQueryParamPage,
		checkIfFormValuesAreDifferentFromQueryParams
	} = useDashboardVacancyAnalyticsDetails();

	const methods = useFormContext<{vacancy_analysis_type: string; vacancy_analysis_year: string}>();
	const watchedFields = methods.watch();

	const {vacancy_analysis_type, vacancy_analysis_year} = searchParams || {};
	const vacancy_analysis_type_as_string = vacancy_analysis_type as string;
	const vacancy_analysis_year_as_string = vacancy_analysis_year as string;

	const apiSearchParams = {
		...searchParams,
		...watchedFields,
		...(!!searchParams.page && {
			page: getApiQueryParamPage({
				searchParamsPage: page,
				searchParams_vacancy_analysis_type: vacancy_analysis_type_as_string,
				watchedFields_vacancy_analysis_type: watchedFields?.vacancy_analysis_type
			})
		})
	};

	useEffect(() => {
		if (
			checkIfFormValuesAreDifferentFromQueryParams({
				vacancy_analysis_type: vacancy_analysis_type_as_string,
				vacancy_analysis_year: vacancy_analysis_year_as_string,
				watchedFields
			})
		) {
			methods.reset({
				vacancy_analysis_type: vacancy_analysis_type_as_string,
				vacancy_analysis_year: vacancy_analysis_year_as_string
			});
		}
	}, [vacancy_analysis_type, vacancy_analysis_year]);

	useEffect(() => {
		updateQueryString({
			data: apiSearchParams,
			pathname,
			router,
			scroll: false
		});
	}, [apiSearchParams.page, apiSearchParams.vacancy_analysis_type, apiSearchParams.vacancy_analysis_year]);

	const queryParams = new URLSearchParams({
		...apiSearchParams,
		limit: VACANCY_ANALYTICS_DETAILS_PAGE_LIMIT
	}).toString();

	const {data, isLoading} = useKbFetch<IDashboardVacanciesAnalysis>({
		url: `${API_LINKS.VACANCIES_ANALYSIS}?${queryParams}`,
		swrOptions: {revalidateOnMount: true}
	});

	const pages = Math.ceil(
		((typeof data?.allCitiesOrCountries?.total === 'object'
			? data?.allCitiesOrCountries?.total?.value
			: data?.allCitiesOrCountries?.total) || 0) / Number(VACANCY_ANALYTICS_DETAILS_PAGE_LIMIT)
	);

	const head = getVacancyAnalyticsTableDetailsHead({t});
	const body = getVacancyAnalyticsDetailsBody({buckets: data?.buckets || data?.docs});

	const countriesOrCitiesInfo = getAllCountriesOrCitiesInfo({
		t,
		allCitiesOrCountries: data?.allCitiesOrCountries,
		page
	});
	if (countriesOrCitiesInfo) body?.unshift(countriesOrCitiesInfo);

	return {isLoading, head, body, pages, queryString, page};
};

export default useDashboardVacancyAnalyticsDetailsData;
