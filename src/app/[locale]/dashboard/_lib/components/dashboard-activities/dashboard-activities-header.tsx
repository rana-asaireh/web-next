'use client';

import {Flex, Text} from '@mantine/core';
import {ITranslateFunction} from '@/core/models/translation.interface';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {getDashboardSegmentedActivitiesSchema} from '@dashboard/_lib/utils/dashboard-activities-schema';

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
			<JbInputsRenderer
				inputSchema={dashboardSegmentedActivitiesSchema}
			/>
		</Flex>
	);
};

export default DashboardActivitiesHeader;
