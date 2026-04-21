import {formatNumber} from '@bloovo/web-core/utils';
import {KbStatisticCard} from '@bloovo/web-core/ui';
import {Box} from '@mantine/core';
import {IDashboardJobsByLocationsFilterByProps} from '@dashboard/_lib/models/dashboard-jobs-by-locations.interface';

const DashboardJobsByLocationsFilterBy = ({
	t,
	total,
	isLoading
}: IDashboardJobsByLocationsFilterByProps): React.ReactNode => {
	return (
		<Box>
			<KbStatisticCard
				value={formatNumber({value: total})}
				label={t('no_of_jobs_by_countries')}
				isLoading={isLoading}
				bgInfoCard="primary.1"
				valueColor="dark.9"
			></KbStatisticCard>
		</Box>
	);
};

export default DashboardJobsByLocationsFilterBy;
