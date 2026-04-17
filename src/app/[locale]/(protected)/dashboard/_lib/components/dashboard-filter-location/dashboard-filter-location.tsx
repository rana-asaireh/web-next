import {Flex, Skeleton, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import useDashboardFilterLocation from '@dashboard/_lib/components/dashboard-filter-location/hooks/use-dashboard-filter-location';
import {getDashboardSegmentsLocationSchema} from '@dashboard/_lib/utils/dashboard-filter-location-schema';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {IDashboardFilterLocationProps} from '@dashboard/_lib/models/dashboard-filter-location.interface';

const DashboardFilterLocation: React.FC<IDashboardFilterLocationProps> = ({isLoading, defaultInputData}) => {
	const t = useTranslations('dashboard');
	const dashboardSegmentsSchema = getDashboardSegmentsLocationSchema({t});
	const {onSegmentChange, dashboardSelectedSegmentInputSchema} = useDashboardFilterLocation({
		defaultInputData
	});

	return !isLoading ? (
		<Flex wrap="wrap" gap="md" align="center" w="100%" direction={{base: 'column', md: 'row'}}>
			<KbInputsRenderer
				inputSchema={
					{
						...dashboardSegmentsSchema,
						onClick: onSegmentChange
					} as InputSchema
				}
			/>

			<Flex gap="sm" wrap="wrap" justify="flex-end" align="center">
				{dashboardSelectedSegmentInputSchema
					?.flatMap((field) => (field.children ? field.children : [field]))
					.map((field) => {
						const isStatus = field.name.toLowerCase().includes('status');

						return (
							<Box key={field.name} w={isStatus ? '220px' : '150px'}>
								<KbInputsRenderer inputSchema={field} />
							</Box>
						);
					})}
			</Flex>
		</Flex>
	) : (
		<Flex gap="sm" justify="flex-end">
			<Skeleton w={184} h={37} />
		</Flex>
	);
};

export default DashboardFilterLocation;
