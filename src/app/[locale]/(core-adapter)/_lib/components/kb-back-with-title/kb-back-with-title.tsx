import React from 'react';
import {Flex, Text} from '@mantine/core';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

export const KbBackWithTitle = ({
	title,
	withBack,
	route,
	fw = 600
}: {
	withBack?: boolean;
	title: string;
	route?: string;
	fw?: number;
}): React.ReactElement => {
	return (
		<Flex
			w="100%"
			justify="space-between"
			align="center"
			mb={{base: 'sm', sm: 'md'}}
		>
			<Text fw={fw} fz={{base: 'md', sm: '18'}} mb={0}>
				{title}
			</Text>
			{withBack && <KbBack route={route} />}
		</Flex>
	);
};
