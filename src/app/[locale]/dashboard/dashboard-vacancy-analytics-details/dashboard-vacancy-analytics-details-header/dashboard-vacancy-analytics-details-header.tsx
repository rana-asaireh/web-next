import {Flex, Skeleton} from '@mantine/core';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/constants';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {getTopSearchPrimaryInputSchema} from '@dashboard/_lib/utils/top-keywords-search-schema';
import {ReactNode} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import useDashboardVacancyAnalyticsDetails from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details';
import {useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {KbInputsRenderer, TopSearchWrapper} from '@bloovo/web-core/ui';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';

const DashboardVacancyAnalyticsDetailsHeader = (): ReactNode => {
	const {getVacancyYearSchema, getSegmentedCountryCitySchema} =
		useDashboardVacancyAnalyticsDetails();
	const t = useTranslations('dashboard');
	const segmentedSchema = getSegmentedCountryCitySchema({t});
	const {data: yearsOfVacancy, isLoading: isVacancyYearLoading} = useKbFetch<
		string[]
	>({
		url: API_LINKS.VACANCIES_YEARS,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const vacancyYearSchema = getVacancyYearSchema({
		options: yearsOfVacancy,
		t
	});
	const searchParams = Object.fromEntries(useSearchParams() ?? []);
	const {vacancyAnalysisType, vacancyAnalysisYear} = searchParams;
	const queryString = new URLSearchParams({
		...(vacancyAnalysisType && {vacancyAnalysisType}),
		...(vacancyAnalysisYear && {vacancyAnalysisYear})
	}).toString();

	const {userLightData} = useCurrentUserContext();
	const dashboardPage = DASHBOARD_ROUTES.DASHBOARD(
		userLightData as IUserLightDataWithPermissions
	);

	const vacanciesAnalyticsDetailsPage =
		DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS(userLightData?.type);

	return (
		<Flex justify="space-between" align="flex-start">
			<KbBack
				title={t('all_vacancies')}
				route={`${dashboardPage}?${queryString}`}
			/>
			<Flex align="flex-start" gap="sm" justify="end" wrap="wrap">
				<KbInputsRenderer
					inputSchema={segmentedSchema}
				></KbInputsRenderer>

				{!isVacancyYearLoading && (
					<KbInputsRenderer
						inputSchema={vacancyYearSchema}
					></KbInputsRenderer>
				)}
				{isVacancyYearLoading && <Skeleton w={200} h={40} />}
				<TopSearchWrapper>
					<Flex justify={{md: 'flex-end'}} gap="sm">
						<KbTopSearchPrimaryInput
							resetConfig={{
								canReset: true,
								redirectionPath: vacanciesAnalyticsDetailsPage
							}}
							schema={getTopSearchPrimaryInputSchema({t: t})}
						/>
					</Flex>
				</TopSearchWrapper>
			</Flex>
		</Flex>
	);
};
export default DashboardVacancyAnalyticsDetailsHeader;
