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
import JbButton from '@core/ui/components/jb-button/jb-button';
import {DASHBOARD_ROUTES} from '@locale/dashboard/_lib/constants/constants';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import JbBarChart from '@core/ui/components/jb-bar-chart/jb-bar-chart';
import {useLocale, useTranslations} from 'next-intl';
import useDashboardVacancyAnalyticsDetails from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details';
import {useRouter, useSearchParams} from 'next/navigation';
import useJbFetch from '@hooks/use-jb-fetch';
import {
	IDashboardVacanciesAnalysis,
	IDashboardVacanciesAnalysisBucket
} from '@locale/dashboard/_lib/models/dashboard-vacacnies-analytics-wrapper.interface';
import {API_LINKS} from '@locale/dashboard/_lib/constants/api';
import JbNoResultWrapper from '@core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import {infoColorsArray, LAYOUT_COLORS} from '@core/ui/theme/constants';
import JbLegend from '@core/ui/components/jb-legend/jb-legend';
import {LANGUAGES} from '@core/models/core.type';
import {DIRECTIONS} from '@core/constants/general';
import {getDirection} from '@core/utils/general';
import DashboardBarChartSkeleton from '@dashboard/_lib/components/dashboard-skeletons/dashboard-bar-chart-skeleton';

const DashboardVacanciesAnalytics = (): ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale() as LANGUAGES;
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
	const {data: yearsOfVacancy, isLoading: isVacancyYearLoading} = useJbFetch<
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

	const {data, isLoading} = useJbFetch<IDashboardVacanciesAnalysis>({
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
	const vacancyAnalysisType = searchParams?.get('vacancyAnalysisType');
	const vacancyAnalysisYear = searchParams?.get('vacancyAnalysisYear');

	useEffect(() => {
		const vacancyAnalysisValueAsString = vacancyAnalysisType as string;
		const vacancyAnalysisYearAsString = vacancyAnalysisYear as string;
		if (
			checkIfFormValuesAreDifferentFromQueryParams({
				vacancyAnalysisType: vacancyAnalysisValueAsString,
				vacancyAnalysisYear: vacancyAnalysisYearAsString,
				watchedFields: watch
			})
		) {
			setValue('vacancyAnalysisType', vacancyAnalysisValueAsString);
			setValue('vacancyAnalysisYear', vacancyAnalysisYearAsString);
		}
	}, [vacancyAnalysisType, vacancyAnalysisYear]);

	const [watchedVacancyAnalysisType, watchedVacancyAnalysisYear] = watch([
		'vacancyAnalysisType',
		'vacancyAnalysisYear'
	]);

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
						<JbButton
							schema={{
								label: t('details'),
								variant: 'default',
								fullWidth: true
							}}
							onClick={() =>
								router.push(
									`${DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS}?${new URLSearchParams(
										{
											...Object.fromEntries(
												searchParams.entries()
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
						></JbButton>
					)}
				</GridCol>
				<GridCol span={{sm: 6, md: 3}} order={{xs: 3, md: 1}}>
					<JbInputsRenderer
						inputSchema={segmentedSchema}
					></JbInputsRenderer>
				</GridCol>
				<GridCol span={{sm: 6, md: 3.3}} order={{xs: 2, md: 2}}>
					{!isVacancyYearLoading && (
						<JbInputsRenderer
							inputSchema={vacancyYearSchema}
						></JbInputsRenderer>
					)}
					{isVacancyYearLoading && <Skeleton w="100%" h={40} />}
				</GridCol>
			</Grid>
			<Divider mx="-md" />

			{!isLoading &&
				(chartData?.length ? (
					<>
						<ScrollArea h={178} type="auto">
							<JbBarChart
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
							></JbBarChart>
						</ScrollArea>
						<Group justify="center">
							{legends?.map(({label, backgroundColor}) => {
								return (
									<JbLegend
										key={label}
										label={label}
										background={backgroundColor}
									/>
								);
							})}
						</Group>
					</>
				) : (
					<JbNoResultWrapper />
				))}

			{isLoading && <DashboardBarChartSkeleton />}
		</Stack>
	);
};

export default DashboardVacanciesAnalytics;
