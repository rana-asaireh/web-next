import React from 'react';
import {MantineSize, Stack} from '@mantine/core';

const AuthCardHeader: React.FC<{
	title?: React.ReactNode;
	subtitle?: React.ReactNode;
	gap?: MantineSize;
}> = ({title, subtitle, gap}) => {
	return (
		<Stack gap={gap} align="center">
			{title}
			{subtitle}
		</Stack>
	);
};

export default AuthCardHeader;
