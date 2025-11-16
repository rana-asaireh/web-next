import {Center, useMantineTheme} from '@mantine/core';
import {IconWorld} from '@tabler/icons-react';
import {Paper} from '@mantine/core';

const VisaIconPaper = (): React.ReactNode => {
	const theme = useMantineTheme();

	return (
		<Paper
			w={{base: 60, sm: 115}}
			h={{base: 60, sm: 125}}
			bg="primary.1"
			radius="md"
		>
			<Center h="100%" w="100%">
				<IconWorld size={48} color={theme.colors.primary[5]} />
			</Center>
		</Paper>
	);
};

export default VisaIconPaper;
