import React, {ReactNode, useEffect} from 'react';
import {Box, Divider, Group, ScrollArea, SimpleGrid, Stack, Text, useDirection} from '@mantine/core';
import {useFormContext} from 'react-hook-form';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {useTranslations} from 'next-intl';
import useDashboardVacancyAnalyticsDetails from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details';
import {useRouter, useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IDashboardVacanciesAnalysis,
	IDashboardVacanciesAnalysisBucket
} from '@dashboard/_lib/models/dashboard-vacacnies-analytics-wrapper.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import DashboardBarChartSkeleton from '@dashboard/_lib/components/dashboard-skeletons/dashboard-bar-chart-skeleton';
import {DIRECTIONS} from '@bloovo/web-core/constants';
import {KbButton, KbInputsRenderer, KbBarChart, KbLegend, KbNoResultWrapper} from '@bloovo/web-core/ui';
import {useCurrentUserContext} from '@/providers/current-user-provider';

const DashboardVacanciesAnalytics = (): ReactNode => {
	const t = useTranslations('dashboard');
	const {watch, setValue} = useFormContext();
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

	const legends = getVacancyAnalysisLegends({t});
	const router = useRouter();

	const {data, isLoading} = useKbFetch<IDashboardVacanciesAnalysis>({
		url: `${API_LINKS.VACANCIES_ANALYSIS}?${dashboardVacancyAnalysisQueryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	const segmentedSchema = getSegmentedCountryCitySchema({t});
	const vacancyYearSchema = getVacancyYearSchema();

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
	const chartData = formatChartData({
		chartsData: chartsDataWithAllCountriesOrCities
	});
	const searchParams = useSearchParams();
	const {dir: direction} = useDirection();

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

	const [watchedVacancyAnalysisType, watchedVacancyAnalysisYear] = watch([
		'vacancyAnalysisType',
		'vacancyAnalysisYear'
	]);
	const {userLightData} = useCurrentUserContext();
	const vacanciesAnalyticsPage = DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS(userLightData?.type);

	return (
		<Stack mb="sm">
			<SimpleGrid cols={1} p="xs" spacing="sm">
				<Text fw="500" c="dark.9">
					{t('vacancy_analysis')}
				</Text>
				<Group gap="sm" wrap="nowrap">
					<Box w={160}>
						<KbInputsRenderer inputSchema={segmentedSchema}></KbInputsRenderer>
					</Box>
					<Box w={130}>
						<KbInputsRenderer inputSchema={vacancyYearSchema}></KbInputsRenderer>
					</Box>
					{!!chartData?.length && !isLoading && (
						<KbButton
							schema={{
								label: t('details'),
								variant: 'default',
								fullWidth: false
							}}
							onClick={() =>
								router.push(
									`${vacanciesAnalyticsPage}?${new URLSearchParams({
										...Object.fromEntries(searchParams?.entries()),
										...{
											vacancyAnalysisType: watchedVacancyAnalysisType,
											vacancyAnalysisYear: watchedVacancyAnalysisYear
										}
									}).toString()}`
								)
							}
						></KbButton>
					)}
				</Group>
			</SimpleGrid>
			<Divider mx="-md" />

			{!isLoading &&
				(chartData?.length ? (
					<>
						<ScrollArea h={178} type="auto" offsetScrollbars scrollbarSize={6}>
							<KbBarChart
								tooltipProps={{
									wrapperStyle: {
										direction,
										right: '0px',
										width: 220
									}
								}}
								data={direction === DIRECTIONS.LTR ? chartData : chartData.reverse()}
								barProps={{radius: [4, 4, 0, 0], barSize: 30}}
								w={chartData?.length * 100 + 20}
								series={[
									{
										name: 'filledVacancies',
										label: t('filled_vacancies'),
										color: 'primary'
									},
									{
										name: 'unFilledVacancies',
										label: t('un_filled_vacancies'),
										color: 'primary.3'
									}
								]}
								dataKey={'countryName'}
								h={160}
								withYAxis={false}
								gridAxis="none"
								xAxisProps={{
									tick: {
										fill: LAYOUT_COLORS.HEADING,
										fontSize: 12
									}
								}}
							></KbBarChart>
						</ScrollArea>
						<Group justify="center" mt="xl">
							{legends?.map(({label, backgroundColor}) => {
								return <KbLegend key={label} label={label} background={backgroundColor} />;
							})}
						</Group>
					</>
				) : (
					<KbNoResultWrapper />
				))}

			{isLoading && <DashboardBarChartSkeleton />}
		</Stack>
	);
};

export default DashboardVacanciesAnalytics;
