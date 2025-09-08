'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import {IKbPrimaryListLayoutHeaderProps} from './models/kb-primary-list-layout.interface';

const KbPrimaryListLayoutHeader = ({
	headerRightChildren,
	filterSchemaProps,
	searchParamsUrl
}: IKbPrimaryListLayoutHeaderProps): React.ReactNode => {
	return (
		<Flex
			gap="xs"
			align={{md: 'start'}}
			direction={{base: 'column', md: 'row'}}
			justify={'space-between'}
		>
			<Flex gap="md" align="start" w="100%">
				<Box w={{base: '100%', md: 'auto'}}>
					<KbTopSearchPrimaryInput />
				</Box>
				{filterSchemaProps && (
					<Box mb="sm" p="0" m="0">
						<KbDrawerFilterWrapper
							{...filterSchemaProps}
							searchParamsUrl={searchParamsUrl}
						/>
					</Box>
				)}
			</Flex>

			{headerRightChildren && (
				<Box w={{base: '100%', md: 'auto'}}>
					<Flex
						align="start"
						justify={{base: 'flex-start', md: 'flex-end'}}
						mb="sm"
						gap="sm"
						w="100%"
					>
						{headerRightChildren}
					</Flex>
				</Box>
			)}
		</Flex>
	);
};

export default KbPrimaryListLayoutHeader;
