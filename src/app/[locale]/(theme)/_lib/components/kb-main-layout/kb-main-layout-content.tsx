'use client';

import React from 'react';
import {Box, Card, Container, Flex} from '@mantine/core';
import KbSubSideNavigationLinks from './kb-sub-side-navigation-links/kb-sub-side-navigation-links';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';

const KbMainLayoutContent: React.FC<IKbMainLayoutProps> = ({
	children,
	subItems,
	isLoadingSideNav
}) => {
	return (
		<Container fluid m="0" p="md">
			{subItems?.length ? (
				<Flex gap="md">
					<Card visibleFrom="md" p="0" w="100%" maw={276}>
						<KbSubSideNavigationLinks
							isLoadingSideNav={isLoadingSideNav}
							navList={subItems}
						/>
					</Card>
					<Box w="100%">{children}</Box>
				</Flex>
			) : (
				children
			)}
		</Container>
	);
};

export default KbMainLayoutContent;
