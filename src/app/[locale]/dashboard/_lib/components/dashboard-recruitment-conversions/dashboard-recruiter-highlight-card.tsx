'use client';

import {Box, Text} from '@mantine/core';
import {DashboardRecruiterHighlightCardProps} from '@dashboard/_lib/models/dashboard-recruitment-conversions.interface';

const DashboardRecruiterHighlightCard = ({
	name,
	label,
	bg,
	textColor
}: DashboardRecruiterHighlightCardProps): React.ReactNode => (
	<Box
		px="lg"
		py="xl"
		bg={bg}
		style={{borderRadius: 12, minHeight: 100, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}
	>
		<Text fw={700} size="xl" c={textColor} lh={1.2}>
			{name}
		</Text>
		<Text size="sm" c={textColor} mt={4}>
			{label}
		</Text>
	</Box>
);

export default DashboardRecruiterHighlightCard;
