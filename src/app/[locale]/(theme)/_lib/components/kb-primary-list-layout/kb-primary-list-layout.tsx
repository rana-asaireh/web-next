'use client';

import React from 'react';
import {IKbPrimaryListLayoutProps} from './models/kb-primary-list-layout.interface';
import {Box, Flex} from '@mantine/core';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {useSearchParams} from 'next/navigation';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';

const KbPrimaryListLayout: React.FC<IKbPrimaryListLayoutProps> = ({
	headerRightChildren,
	children,
	filterSchemaProps
}) => {
	const searchParamsUrl = Object.fromEntries(useSearchParams()?.entries());

	return (
		<>
			<Flex
				gap={{base: 'md', sm: 'none'}}
				align={{sm: 'center'}}
				direction={{base: 'column', sm: 'row'}}
				justify="space-between"
				wrap={'wrap'}
			>
				<Flex gap="md">
					<KbTopSearchPrimaryInput />
					{filterSchemaProps && (
						<Box mb="sm">
							<KbDrawerFilterWrapper
								{...filterSchemaProps}
								searchParamsUrl={searchParamsUrl}
							/>
						</Box>
					)}
				</Flex>
				{headerRightChildren && (
					<Flex align="center" mb="sm" gap="sm">
						{headerRightChildren}
					</Flex>
				)}
			</Flex>
			{children}
		</>
	);
};

export default KbPrimaryListLayout;
