'use client';

import {Flex, Grid, GridCol} from '@mantine/core';
import {
	getNumberOfJobStatusSchema,
	getSegmentedCountryCitySchema
} from '@dashboard/_lib/utils/dashboard-jobs-by-locations-schema';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {formatNumber} from '@bloovo/web-core/utils';
import {
	KbStatisticCard,
	KbInputsRenderer,
	KbDropdownByApi
} from '@bloovo/web-core/ui';

const DashboardJobsByLocationsFilterBy = ({
	t,
	isFilterByCountry,
	total,
	isLoading
}: {
	t: ITranslateFunction;
	isFilterByCountry: boolean;
	total: number;
	isLoading: boolean;
}): React.ReactNode => {
	const segmentedCountryCitySchema = getSegmentedCountryCitySchema({t});
	const numberOfJobStatusSchema = getNumberOfJobStatusSchema({t});
	const locationType = isFilterByCountry
		? t('no_of_jobs_by_countries')
		: t('no_of_jobs_by_cities');

	return (
		<Flex
			justify="space-between"
			w="100%"
			direction={{base: 'column', sm: 'row'}}
			gap="sm"
		>
			<KbStatisticCard
				value={formatNumber({value: total})}
				label={locationType}
				isLoading={isLoading}
			></KbStatisticCard>
			<Grid justify="flex-end" gutter="sm">
				<GridCol span={{xs: 3, sm: 6}}>
					<KbInputsRenderer
						inputSchema={segmentedCountryCitySchema}
					></KbInputsRenderer>
				</GridCol>
				<GridCol span={{xs: 3, sm: 5}}>
					<KbDropdownByApi
						schema={numberOfJobStatusSchema}
					></KbDropdownByApi>
				</GridCol>
			</Grid>
		</Flex>
	);
};

export default DashboardJobsByLocationsFilterBy;
