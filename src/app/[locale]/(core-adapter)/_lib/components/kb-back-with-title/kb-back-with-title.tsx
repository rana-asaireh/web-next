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
		<Flex
			w="100%"
			justify="space-between"
			align={{base: 'flex-start', sm: 'center'}}
			mb={{base: 'sm', sm: 'md'}}
			direction={{base: 'column', sm: 'row'}}
		>
			<Text fw={700} fz={{base: 'md', sm: '18'}} mb={0}>
				{title}
			</Text>
			<Group gap="sm" justify="space-between" w={{base: '100%', sm: 'auto'}}>
				{children}
				{withBack && <KbBack route={route} withLocale={withLocale} />}
			</Group>
		</Flex>
	);
};
