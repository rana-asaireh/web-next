'use client';

import {ReactNode} from 'react';
import {Center, Flex, Stack} from '@mantine/core';
import DashboardVacancyAnalyticsDetailsHeader from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-vacancy-analytics-details/dashboard-vacancy-analytics-details-header';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import useDashboardVacancyAnalyticsDetailsData from '@dashboard/_lib/hooks/use-dashboard-vacancy-analytics-details-data';
import {KbNoResultWrapper} from '@core-adapter/_lib/components/kb-no-result-wrapper/kb-no-result-wrapper';

const DashboardVacancyAnalyticsDetails = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): ReactNode => {
	const {isLoading, head, body, pages, queryString, page} = useDashboardVacancyAnalyticsDetailsData({searchParams});

	return (
		<Stack>
			<DashboardVacancyAnalyticsDetailsHeader />

			{!isLoading && !body?.length ? (
				<Center mih="80vh">
					<KbNoResultWrapper />
				</Center>
			) : (
				<KbTable
					tableRows={body}
					tableHead={head}
					isLoading={isLoading}
					layout="auto"
					verticalSpacing="md"
					horizontalSpacing="md"
					striped
					styles={{
						th: {
							backgroundColor: '#fff',
							fontWeight: 600
						}
					}}
				/>
			)}

			{!!pages && (
				<Flex justify="flex-end" mt="lg">
					<KbPagination page={page} pages={pages} queryString={queryString} />
				</Flex>
			)}
		</Stack>
	);
};

export default DashboardVacancyAnalyticsDetails;
