import React from 'react';
import {Flex, Typography} from '@mantine/core';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

export const KbBackWithTitle = ({
	title,
	withBack,
	route
}: {
	withBack?: boolean;
	title: string;
	route?: string;
}): React.ReactElement => {
	return (
		<Flex w="100%" justify="space-between" mb="md">
			<Typography fw={600} fz="lg">
				{title}
			</Typography>
			{withBack && <KbBack route={route} />}
		</Flex>
	);
};
