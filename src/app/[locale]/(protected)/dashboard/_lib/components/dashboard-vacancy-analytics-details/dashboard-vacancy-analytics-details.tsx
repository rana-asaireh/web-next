'use client';

import {memo, ReactNode} from 'react';
import {Box, Flex, Skeleton, Stack} from '@mantine/core';
import DashboardVacancyAnalyticsDetailsHeader from '@dashboard/dashboard-vacancy-analytics-details/dashboard-vacancy-analytics-details-header/dashboard-vacancy-analytics-details-header';
import {KbNoResultWrapper, KbTable} from '@bloovo/web-core/ui';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import useDashboardVacancyAnalyticsDetailsData from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details-data';

const DashboardVacancyAnalyticsDetails = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): ReactNode => {
	const {isLoading, head, body, pages, queryString, page} = useDashboardVacancyAnalyticsDetailsData({searchParams});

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
