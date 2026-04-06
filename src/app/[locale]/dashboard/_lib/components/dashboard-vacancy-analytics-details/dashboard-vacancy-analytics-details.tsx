import React, {memo, ReactNode, useEffect} from 'react';
import {Box, Flex, Skeleton, Stack} from '@mantine/core';
import {useFormContext} from 'react-hook-form';
import DashboardVacancyAnalyticsDetailsHeader from '@dashboard/dashboard-vacancy-analytics-details/dashboard-vacancy-analytics-details-header/dashboard-vacancy-analytics-details-header';
import {useTranslations} from 'next-intl';
import {usePathname, useRouter} from 'next/navigation';
import {IDashboardVacanciesAnalysis} from '@dashboard/_lib/models/dashboard-vacacnies-analytics-wrapper.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import useDashboardVacancyAnalyticsDetails from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details';
import {convertSearchParamsToQueryString, updateQueryString} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {KbNoResultWrapper, KbTable} from '@bloovo/web-core/ui';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';

const DashboardVacancyAnalyticsDetails = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): ReactNode => {
	const queryString = convertSearchParamsToQueryString({searchParams});
	const t = useTranslations('dashboard');
	const router = useRouter();
	const page = Number(searchParams.page) || 1;
	const {
		getAllCountriesOrCitiesInfo,
		getVacancyAnalyticsTableDetailsHead,
		getVacancyAnalyticsDetailsBody,
		getApiQueryParamPage,
		checkIfFormValuesAreDifferentFromQueryParams
	} = useDashboardVacancyAnalyticsDetails();
	const apiPageLimit = '9';

	const methods = useFormContext<{
		vacancyAnalysisType: string;
		vacancyAnalysisYear: string;
	}>();
	const watchedFields = methods.watch();

	const {vacancyAnalysisType, vacancyAnalysisYear} = searchParams || {};
	const vacancyAnalysisTypeAsString = vacancyAnalysisType as string;
	const vacancyAnalysisYearAsString = vacancyAnalysisYear as string;
	const apiSearchParams = {
		...searchParams,
		...watchedFields,
		...(!!searchParams.page && {
			page: getApiQueryParamPage({
				searchParamsPage: page,
				searchParamsVacancyAnalysisType: vacancyAnalysisTypeAsString,
				watchedFieldsVacancyAnalysisType: watchedFields?.vacancyAnalysisType
			})
		})
	};

	useEffect(() => {
		if (
			checkIfFormValuesAreDifferentFromQueryParams({
				vacancyAnalysisType: vacancyAnalysisTypeAsString,
				vacancyAnalysisYear: vacancyAnalysisYearAsString,
				watchedFields
			})
		) {
			methods.reset({
				vacancyAnalysisType: vacancyAnalysisTypeAsString,
				vacancyAnalysisYear: vacancyAnalysisYearAsString
			});
		}
	}, [vacancyAnalysisType, vacancyAnalysisYear]);

	const pathname = usePathname();
	useEffect(() => {
		updateQueryString({
			data: apiSearchParams,
			pathname,
			router,
			scroll: false
		});
	}, [apiSearchParams.page, apiSearchParams.vacancyAnalysisType, apiSearchParams.vacancyAnalysisYear]);

	const queryParams = new URLSearchParams({
		...apiSearchParams,
		limit: apiPageLimit
	}).toString();
	const {data, isLoading} = useKbFetch<IDashboardVacanciesAnalysis>({
		url: `${API_LINKS.VACANCIES_ANALYSIS}?${queryParams}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const pages = Math.ceil(
		((typeof data?.allCitiesOrCountries.total === 'object'
			? data?.allCitiesOrCountries.total?.value
			: data?.allCitiesOrCountries.total) || 0) / Number(apiPageLimit)
	);

	const head = getVacancyAnalyticsTableDetailsHead({t});
	const body = getVacancyAnalyticsDetailsBody({buckets: data?.buckets || data?.docs});

	const countriesOrCitiesInfo = getAllCountriesOrCitiesInfo({
		t,
		allCitiesOrCountries: data?.allCitiesOrCountries,
		page
	});
	if (countriesOrCitiesInfo) body?.unshift(countriesOrCitiesInfo);

	return (
		<Stack>
			<DashboardVacancyAnalyticsDetailsHeader />
			{!isLoading && <KbTable tableRows={body} tableHead={head}></KbTable>}
			{!isLoading && !body?.length && (
				<Box h={500}>
					<KbNoResultWrapper />
				</Box>
			)}
			{isLoading && <Skeleton w={'100%'} h={500} />}

			{!!pages && (
				<Flex justify="flex-end" mt="lg">
					<KbPagination page={page} pages={pages} queryString={queryString} />
				</Flex>
			)}
		</Stack>
	);
};

export default memo(DashboardVacancyAnalyticsDetails);
