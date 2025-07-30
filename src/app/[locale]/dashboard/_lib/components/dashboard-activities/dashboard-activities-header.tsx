'use client';

import {Flex, Text} from '@mantine/core';
import {getDashboardSegmentedActivitiesSchema} from '@dashboard/_lib/utils/dashboard-activities-schema';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbInputsRenderer} from '@bloovo/web-core/ui';

const DashboardActivitiesHeader = ({
	t
}: {
	t: ITranslateFunction;
}): React.ReactNode => {
	const dashboardSegmentedActivitiesSchema =
		getDashboardSegmentedActivitiesSchema({t});

	return (
		<Flex
			align={{md: 'center'}}
			justify="space-between"
			w="100%"
			direction={{base: 'column', md: 'row'}}
			gap="sm"
		>
			<Text fw={500}>{t('activities')}</Text>
			<KbInputsRenderer
				inputSchema={dashboardSegmentedActivitiesSchema}
			/>
		</Flex>
	);
};

export default DashboardActivitiesHeader;
