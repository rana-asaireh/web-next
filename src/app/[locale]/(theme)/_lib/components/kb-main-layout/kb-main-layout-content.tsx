'use client';

import React from 'react';
import {Box, Card, Container, Flex} from '@mantine/core';
import KbSubSideNavigationLinks from './kb-sub-side-navigation-links/kb-sub-side-navigation-links';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import {
	HEADER_HEIGHT,
	MAIN_CONTENT_PADDING,
	MAIN_SIDE_NAV_DEFAULT_HEIGHT
} from '@theme/_lib/constants/theme.constant';

const KbMainLayoutContent: React.FC<IKbMainLayoutProps> = ({
	children,
	subItems
}) => {
	return (
		<Container fluid m="0" p="md">
			{subItems?.length ? (
				<Flex gap="md" align="flex-start">
					<Card
						visibleFrom="md"
						p="0"
						miw={276}
						maw={276}
						pos="sticky"
						top={HEADER_HEIGHT + MAIN_CONTENT_PADDING}
						mah={MAIN_SIDE_NAV_DEFAULT_HEIGHT}
					>
						<KbSubSideNavigationLinks navList={subItems} />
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
