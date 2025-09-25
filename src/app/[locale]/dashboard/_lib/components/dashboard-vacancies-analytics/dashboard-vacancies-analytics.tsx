import React, {ReactNode, useEffect} from 'react';
import {
	Direction,
	Divider,
	Grid,
	GridCol,
	Group,
	ScrollArea,
	Skeleton,
	Stack,
	Text
} from '@mantine/core';
import {useFormContext} from 'react-hook-form';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {useLocale, useTranslations} from 'next-intl';
import useDashboardVacancyAnalyticsDetails from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details';
import {useRouter, useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IDashboardVacanciesAnalysis,
	IDashboardVacanciesAnalysisBucket
} from '@dashboard/_lib/models/dashboard-vacacnies-analytics-wrapper.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {infoColorsArray, LAYOUT_COLORS} from '@bloovo/web-core/theme';
import DashboardBarChartSkeleton from '@dashboard/_lib/components/dashboard-skeletons/dashboard-bar-chart-skeleton';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {DIRECTIONS} from '@bloovo/web-core/constants';
import {
	KbButton,
	KbInputsRenderer,
	KbBarChart,
	KbLegend,
	KbNoResultWrapper
} from '@bloovo/web-core/ui';
import {getDirection} from '@bloovo/web-core/utils';
import {useCurrentUserContext} from '@/providers/current-user-provider';

const DashboardVacanciesAnalytics = (): ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale() as LANGUAGES_ABBREVIATION;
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
	const {data: yearsOfVacancy, isLoading: isVacancyYearLoading} = useKbFetch<
		string[]
	>({
		url: API_LINKS.VACANCIES_YEARS,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	const segmentedSchema = getSegmentedCountryCitySchema({t});
	const vacancyYearSchema = getVacancyYearSchema({
		options: yearsOfVacancy,
		t
	});

	const {data, isLoading} = useKbFetch<IDashboardVacanciesAnalysis>({
		url: `${API_LINKS.VACANCIES_ANALYSIS}?${dashboardVacancyAnalysisQueryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const allCitiesOrCountriesInfo = getAllCountriesOrCitiesInfo({
		allCitiesOrCountries: data?.allCitiesOrCountries,
		page: 1,
		t
	});
	const formattedAllCountriesOrCities = getFormattedAllCountriesOrCities(
		allCitiesOrCountriesInfo
	);
	const chartsDataWithAllCountriesOrCities = (
		allCitiesOrCountriesInfo
			? [formattedAllCountriesOrCities, ...(data?.buckets || [])]
			: data?.buckets
	) as IDashboardVacanciesAnalysisBucket[];
	const chartData = formatChartData({
		chartsData: data?.allCitiesOrCountries?.total?.value
			? chartsDataWithAllCountriesOrCities
			: []
	});
	const searchParams = useSearchParams();
	const direction = getDirection({locale}) as Direction;
	const vacancyAnalysisType = searchParams?.get(
		'vacancyAnalysisType'
	) as string;
	const vacancyAnalysisYear = searchParams?.get(
		'vacancyAnalysisYear'
	) as string;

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
	const vacanciesAnalyticsPage = DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS(
		userLightData?.type
	);

	return (
		<Stack mb="sm">
			<Grid
				type="container"
				breakpoints={{
					xs: '300px',
					sm: '350px',
					md: '500px',
					lg: '600px',
					xl: '700px'
				}}
			>
				<GridCol span={{xs: 'content', sm: 6, md: 'content'}} mr="auto">
					<Text fw="bold" size="md" c={LAYOUT_COLORS.HEADING}>
						{t('vacancies_analytics')}
					</Text>
				</GridCol>

				<GridCol span={{xs: 6, md: 2.4}} order={{xs: 1, md: 3}}>
					{isLoading && <Skeleton h={40} w="100%"></Skeleton>}
					{!!chartData?.length && !isLoading && (
						<KbButton
							schema={{
								label: t('details'),
								variant: 'default',
								fullWidth: true
							}}
							onClick={() =>
								router.push(
									`${vacanciesAnalyticsPage}?${new URLSearchParams(
										{
											...Object.fromEntries(
												searchParams?.entries()
											),
											...{
												vacancyAnalysisType:
													watchedVacancyAnalysisType,
												vacancyAnalysisYear:
													watchedVacancyAnalysisYear
											}
										}
									).toString()}`
								)
							}
						></KbButton>
					)}
				</GridCol>
				<GridCol span={{sm: 6, md: 3}} order={{xs: 3, md: 1}}>
					<KbInputsRenderer
						inputSchema={segmentedSchema}
					></KbInputsRenderer>
				</GridCol>
				<GridCol span={{sm: 6, md: 3.3}} order={{xs: 2, md: 2}}>
					{!isVacancyYearLoading && (
						<KbInputsRenderer
							inputSchema={vacancyYearSchema}
						></KbInputsRenderer>
					)}
					{isVacancyYearLoading && <Skeleton w="100%" h={40} />}
				</GridCol>
			</Grid>
			<Divider mx="-md" />

			{!isLoading &&
				(chartData?.length ? (
					<>
						<ScrollArea h={178} type="auto">
							<KbBarChart
								tooltipProps={{
									wrapperStyle: {
										direction,
										right: '0px',
										width: 220
									}
								}}
								data={
									direction === DIRECTIONS.LTR
										? chartData
										: chartData.reverse()
								}
								barProps={{radius: [4, 4, 0, 0]}}
								w={chartData?.length * 100 + 20}
								series={[
									{
										name: 'filledVacancies',
										label: t('filled_vacancies'),
										color: infoColorsArray[5]
									},
									{
										name: 'unFilledVacancies',
										label: t('un_filled_vacancies'),
										color: infoColorsArray[1]
									}
								]}
								dataKey={'countryName'}
								h={160}
								withYAxis={false}
							></KbBarChart>
						</ScrollArea>
						<Group justify="center">
							{legends?.map(({label, backgroundColor}) => {
								return (
									<KbLegend
										key={label}
										label={label}
										background={backgroundColor}
									/>
								);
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
