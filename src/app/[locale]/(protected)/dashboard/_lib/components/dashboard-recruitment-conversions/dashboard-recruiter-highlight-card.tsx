'use client';

import {Box, Text} from '@mantine/core';
import {DashboardRecruiterHighlightCardProps} from '@dashboard/_lib/models/dashboard-recruitment-conversions.interface';

const DashboardRecruiterHighlightCard = ({name, label, bg}: DashboardRecruiterHighlightCardProps): React.ReactNode => (
	<Box
		px="lg"
		py="xl"
		bg={bg}
		style={{borderRadius: 12, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}
	>
		<Text fw={700} size="xl" c="dark.9" lh={1.2}>
			{name}
		</Text>
		<Text size="sm" c="misc.5" mt={4}>
			{label}
		</Text>
	</Box>
);

export default DashboardRecruiterHighlightCard;
