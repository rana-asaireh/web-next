'use client';

import React from 'react';
import {Flex, Text, Group} from '@mantine/core';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

export const KbBackWithTitle = ({
	title,
	withBack,
	route,
	withLocale = false,
	children
}: {
	withBack?: boolean;
	title: string;
	route?: string;
	withLocale?: boolean;
	children?: React.ReactNode;
}): React.ReactElement => {
	return (
		<Flex w="100%" justify="space-between" align="center" mb={{base: 'sm', sm: 'md'}}>
			<Text fw={700} fz={{base: 'md', sm: '18'}} mb={0}>
				{title}
			</Text>
			<Group gap="sm">
				{children}
				{withBack && <KbBack route={route} withLocale={withLocale} />}
			</Group>
		</Flex>
	);
};
