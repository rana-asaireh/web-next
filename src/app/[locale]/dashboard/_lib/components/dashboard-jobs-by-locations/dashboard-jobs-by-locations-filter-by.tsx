'use client';

import {Flex, Grid, GridCol} from '@mantine/core';
import JbStatisticCard from '@core/ui/components/jb-statistic-card/jb-statistic-card';
import {formatNumber} from '@/core/utils/general';
import {ITranslateFunction} from '@/core/models/translation.interface';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import JbDropdownByApi from '@/core/ui/components/jb-dropdown-by-api/jb-dropdown-by-api';
import {
	getNumberOfJobStatusSchema,
	getSegmentedCountryCitySchema
} from '@dashboard/_lib/utils/dashboard-jobs-by-locations-schema';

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
			<JbStatisticCard
				value={formatNumber({value: total})}
				label={locationType}
				isLoading={isLoading}
			></JbStatisticCard>
			<Grid justify="flex-end" gutter="sm">
				<GridCol span={{xs: 3, sm: 6}}>
					<JbInputsRenderer
						inputSchema={segmentedCountryCitySchema}
					></JbInputsRenderer>
				</GridCol>
				<GridCol span={{xs: 3, sm: 5}}>
					<JbDropdownByApi
						schema={numberOfJobStatusSchema}
					></JbDropdownByApi>
				</GridCol>
			</Grid>
		</Flex>
	);
};

export default DashboardJobsByLocationsFilterBy;
