import {Flex, Skeleton, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import React from 'react';
import useDashboardFilterByTimePeriod from '@dashboard/_lib/components/dashboard-filter-by-time-period/hooks/use-dashboard-filter-by-time-period';
import {getDashboardSegmentsDateButtonsSchema} from '@dashboard/_lib/utils/dashboard-filter-by-time-period-schema';
import {InputSchema, KbDropdownByApi, KbInputsRenderer} from '@bloovo/web-core/ui';

const DashboardFilterByTimePeriod: React.FC<{
	isLoading: boolean;
	defaultInputData: IDashboardFilterByTimeDefaultInputData;
	inputKey: string;
}> = ({isLoading, defaultInputData, inputKey}) => {
	const t = useTranslations('dashboard');
	const dashboardSegmentsDateButtonsSchema = getDashboardSegmentsDateButtonsSchema({t, inputKey});
	const {onSegmentChange, dashboardSelectedSegmentInputSchema} = useDashboardFilterByTimePeriod({
		defaultInputData,
		inputKey
	});

	return !isLoading ? (
		<Flex
			wrap="wrap"
			gap="md"
			justify="space-between"
			align="center"
			w="100%"
			direction={{base: 'column', md: 'row'}}
		>
			<KbInputsRenderer
				inputSchema={
					{
						...dashboardSegmentsDateButtonsSchema,
						onClick: onSegmentChange
					} as InputSchema
				}
			/>

			<Flex gap="sm" wrap="wrap" justify="flex-end" align="center" flex={1}>
				{dashboardSelectedSegmentInputSchema
					?.flatMap((field) => (field.children ? field.children : [field]))
					.filter((field) => !field.name.toLowerCase().includes('status'))
					.map((field) => (
						<Box key={field.name} miw="200px">
							<KbInputsRenderer inputSchema={field} />
						</Box>
					))}
				{dashboardSelectedSegmentInputSchema
					?.filter((field) => field.name.toLowerCase().includes('status'))
					.map((field) => (
						<Box key={field.name} miw="220px">
							<KbDropdownByApi schema={field} />
						</Box>
					))}
			</Flex>
		</Flex>
	) : (
		<Flex gap="sm" justify="flex-end">
			<Skeleton w={184} h={37} />
		</Flex>
	);
};

export default DashboardFilterByTimePeriod;
