import {Flex, Skeleton, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import useDashboardFilterApplication from '@dashboard/_lib/components/dashboard-filter-application/hooks/use-dashboard-filter-application';
import {getDashboardSegmentsApplicationSchema} from '@dashboard/_lib/utils/dashboard-filter-application-schema';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';

const DashboardFilterApplication: React.FC<{
	isLoading: boolean;
	defaultInputData: IDashboardFilterByTimeDefaultInputData;
}> = ({isLoading, defaultInputData}) => {
	const t = useTranslations('dashboard');
	const dashboardSegmentsSchema = getDashboardSegmentsApplicationSchema({t});
	const {onSegmentChange, dashboardSelectedSegmentInputSchema} = useDashboardFilterApplication({
		defaultInputData
	});

	return !isLoading ? (
		<Flex
			wrap="wrap"
			gap="md"
			align="center"
			justify={{md: 'flex-end'}}
			w="100%"
			direction={{base: 'column', md: 'row'}}
		>
			<KbInputsRenderer
				inputSchema={
					{
						...dashboardSegmentsSchema,
						onClick: onSegmentChange
					} as InputSchema
				}
			/>

			<>
				{dashboardSelectedSegmentInputSchema
					?.flatMap((field) => (field.children ? field.children : [field]))
					.map((field) => {
						return (
							<Box key={field.name} w={160}>
								<KbInputsRenderer inputSchema={field} />
							</Box>
						);
					})}
			</>
		</Flex>
	) : (
		<Flex gap="sm" justify="flex-end">
			<Skeleton w={184} h={37} />
		</Flex>
	);
};

export default DashboardFilterApplication;
