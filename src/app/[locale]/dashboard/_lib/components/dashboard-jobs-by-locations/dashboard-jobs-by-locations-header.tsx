'use client';

import {Flex, Text} from '@mantine/core';
import DashboardFilterByTimePeriod from '@dashboard/_lib/components/dashboard-filter-by-time-period/dashboard-filter-by-time-period';
import {useDashboardJobsByLocations} from './hooks/use-dashboard-jobs-by-locations';
import {DashboardFilterByTimePeriodInputKeyType} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

const DashboardJobsByLocationsHeader = ({
	t,
	isLoading
}: {
	t: ITranslateFunction;
	isLoading: boolean;
}): React.ReactNode => {
	const {jobsByLocationsHeaderInputData} = useDashboardJobsByLocations();

	return (
		<Flex
			align="start"
			justify="space-between"
			direction={{base: 'column', md: 'row'}}
			gap="sm"
		>
			<Text fw={500} w="100px" mt="sm">
				{t('no_of_jobs_title')}
			</Text>
			<DashboardFilterByTimePeriod
				isLoading={isLoading}
				defaultInputData={jobsByLocationsHeaderInputData || {}}
				inputKey={DashboardFilterByTimePeriodInputKeyType.Location}
			/>
		</Flex>
	);
};

export default DashboardJobsByLocationsHeader;
