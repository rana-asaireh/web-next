import {Flex, Grid, GridCol, Skeleton} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import React from 'react';
import useDashboardFilterByTimePeriod from '@dashboard/_lib/components/dashboard-filter-by-time-period/hooks/use-dashboard-filter-by-time-period';
import {getDashboardSegmentsDateButtonsSchema} from '@dashboard/_lib/utils/dashboard-filter-by-time-period-schema';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';

const DashboardFilterByTimePeriod: React.FC<{
	isLoading: boolean;
	defaultInputData: IDashboardFilterByTimeDefaultInputData;
	inputKey: string;
}> = ({defaultInputData, isLoading, inputKey}) => {
	const t = useTranslations('dashboard');

	const dashboardSegmentsDateButtonsSchema =
		getDashboardSegmentsDateButtonsSchema({t, inputKey});
	const {onSegmentChange, dashboardSelectedSegmentInputSchema} =
		useDashboardFilterByTimePeriod({
			defaultInputData,
			inputKey
		});

	const renderDatesInputsFields = (fields: InputSchema[]) =>
		fields?.map((field) => (
			<GridCol span="auto" miw="180px" key={field.name}>
				<KbInputsRenderer inputSchema={field} />
			</GridCol>
		));

	return !isLoading ? (
		<Flex
			wrap="wrap-reverse"
			gap="sm"
			justify="flex-end"
			w="100%"
			direction={{base: 'column-reverse', xs: 'row'}}
		>
			{dashboardSelectedSegmentInputSchema?.map((field) => (
				<Grid align="center" key={field.name}>
					{field.children
						? renderDatesInputsFields(field.children)
						: renderDatesInputsFields([field])}
				</Grid>
			))}

			<KbInputsRenderer
				inputSchema={dashboardSegmentsDateButtonsSchema}
				onInputChange={(event) =>
					onSegmentChange({
						inputName: event?.inputName || ''
					})
				}
			/>
		</Flex>
	) : (
		<Flex gap="sm" justify="flex-end">
			<Skeleton w={184} h={36.8} />
		</Flex>
	);
};

export default DashboardFilterByTimePeriod;
