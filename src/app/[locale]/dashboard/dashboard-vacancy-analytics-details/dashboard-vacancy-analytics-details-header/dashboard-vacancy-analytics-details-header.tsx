import {Flex, Skeleton} from '@mantine/core';
import JbBack from '@core/ui/components/jb-back/jb-back';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/constants';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import TopSearchWrapper from '@core/ui/components/jb-top-shared-bar/top-search-wrapper';
import TopSearchPrimaryInput from '@core/ui/components/jb-top-shared-bar/top-search-primary-input';
import {getTopSearchPrimaryInputSchema} from '@dashboard/_lib/utils/top-keywords-search-schema';
import {ReactNode} from 'react';
import useJbFetch from '@hooks/use-jb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import useDashboardVacancyAnalyticsDetails from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details';
import {useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';

const DashboardVacancyAnalyticsDetailsHeader = (): ReactNode => {
	const {getVacancyYearSchema, getSegmentedCountryCitySchema} =
		useDashboardVacancyAnalyticsDetails();
	const t = useTranslations('dashboard');
	const segmentedSchema = getSegmentedCountryCitySchema({t});
	const {data: yearsOfVacancy, isLoading: isVacancyYearLoading} = useJbFetch<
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
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(
		Array.from(searchParams?.entries())
	)?.toString();

	return (
		<Flex justify="space-between" align="flex-start">
			<JbBack
				title={t('all_vacancies')}
				route={`${DASHBOARD_ROUTES.DASHBOARD}?${queryString}`}
			/>
			<Flex align="flex-start" gap="sm" justify="end">
				<JbInputsRenderer
					inputSchema={segmentedSchema}
				></JbInputsRenderer>

				{!isVacancyYearLoading && (
					<JbInputsRenderer
						inputSchema={vacancyYearSchema}
					></JbInputsRenderer>
				)}
				{isVacancyYearLoading && <Skeleton w={200} h={40} />}
				<TopSearchWrapper>
					<Flex justify={{md: 'flex-end'}} gap="sm">
						<TopSearchPrimaryInput
							resetConfig={{
								canReset: true,
								redirectionPath:
									DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS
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
