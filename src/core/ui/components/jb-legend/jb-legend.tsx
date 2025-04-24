import React, {ReactNode} from 'react';
import {Box, Flex, Text} from '@mantine/core';
import classes from './styles/jb-legend.module.css';

const JbLegend = ({
	label,
	background,
	shape = 'square'
}: {
	label: string;
	background: string;
	shape?: 'circle' | 'square';
}): ReactNode => {
	return (
		<Flex gap="xs" align="center">
			<Box className={classes?.[shape]} bg={background} />
			<Text component="span" fz="14px" c="misc.3">
				{label}
			</Text>
		</Flex>
	);
};

export default JbLegend;
