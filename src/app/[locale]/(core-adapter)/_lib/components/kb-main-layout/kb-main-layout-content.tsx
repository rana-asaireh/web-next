'use client';

import React from 'react';
import {Box, Card, Container, Flex} from '@mantine/core';
import {IKbMainLayoutContentProps} from './models/kb-main-layout.interface';
import KbSubNavigationLinks from './kb-sub-navigation-links/kb-sub-navigation-links';
import KbMainNavigationLinks from './kb-main-navigation-links/kb-main-navigation-links';

const KbMainLayoutContent: React.FC<IKbMainLayoutContentProps> = ({
	children,
	subItems,
	navList,
	isMoreThanXXLScreen
}) => {
	return (
		<Container fluid m="0" p="md">
			{subItems?.length ? (
				<Flex gap="md">
					{isMoreThanXXLScreen && (
						<Box bg="white" p="0" m="0">
							<KbMainNavigationLinks
								isNavbarOpened={false}
								navList={navList}
								subItems={subItems}
							/>
						</Box>
					)}
					<Card visibleFrom="md" p="0" w="100%" maw={276}>
						<KbSubNavigationLinks navList={subItems} />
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
