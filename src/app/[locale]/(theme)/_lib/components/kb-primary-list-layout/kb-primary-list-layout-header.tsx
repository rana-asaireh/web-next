'use client';

import React from 'react';
import {Box, Flex, Stack} from '@mantine/core';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import {IKbPrimaryListLayoutHeaderProps} from './models/kb-primary-list-layout.interface';

const KbPrimaryListLayoutHeader = ({
	headerSecondaryChildren,
	filterSchemaProps,
	searchParamsUrl,
	searchResetConfig,
	searchCustomConfigs,
	subHeaderChildren,
	updateOnSubmit,
	showResetButton
}: IKbPrimaryListLayoutHeaderProps): React.ReactNode => {
	return (
		<Stack>
			<Flex
				gap={{base: 'xs', lg: 'md'}}
				align={{md: 'start'}}
				direction={{base: 'column', md: 'row'}}
				justify={'space-between'}
				wrap={{base: 'wrap', lg: 'nowrap'}}
			>
				<Flex align="start" w={{base: '100%', lg: 'auto'}} gap="sm" wrap="nowrap" miw="0" flex="1 1 auto">
					<Box w={{base: '100%'}} maw={{lg: '500px'}} flex="1 1 auto">
						<KbTopSearchPrimaryInput
							resetConfig={{canReset: true, ...searchResetConfig}}
							customConfigs={searchCustomConfigs}
						/>
					</Box>
					{filterSchemaProps && (
						<Box mb="sm" p="0" m="0">
							<KbDrawerFilterWrapper
								{...filterSchemaProps}
								searchParamsUrl={searchParamsUrl}
								updateOnSubmit={updateOnSubmit}
								showResetButton={showResetButton}
							/>
						</Box>
					)}
				</Flex>

				{headerSecondaryChildren && (
					<Box w={{base: '100%', md: 'auto'}}>
						<Flex align="start" justify={{base: 'flex-start', md: 'flex-end'}} mb="sm" gap="sm" w="100%">
							{headerSecondaryChildren}
						</Flex>
					</Box>
				)}
			</Flex>
			{subHeaderChildren}
		</Stack>
	);
};

export default KbPrimaryListLayoutHeader;
