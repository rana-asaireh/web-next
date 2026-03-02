import {ReactNode} from 'react';
import {Stack, Text, Title} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const CompanyInfoItem = ({label, value}: {label: string; value: ReactNode}): ReactNode => (
	<Stack gap="0">
		<Title order={6} fz="md" fw={500} c={LAYOUT_COLORS.BLACK}>
			{label}
		</Title>
		<Text c="gray.7">{value}</Text>
	</Stack>
);

export default CompanyInfoItem;
