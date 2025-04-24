import React from 'react';
import {ThemeIcon, Box} from '@mantine/core';
import {IconExclamationCircle} from '@tabler/icons-react';
import classes from '@core/ui/components/jb-pulse/style/jb-pulse.module.css';

const JbPulse = (): React.ReactNode => {
	return (
		<Box className={classes.pulse} mt="sm" mb="lg">
			<ThemeIcon size="2.5rem" radius="xl" bg="danger.1" c="danger.5">
				<IconExclamationCircle size="1.5rem" />
			</ThemeIcon>
		</Box>
	);
};

export default JbPulse;
