'use client';

import React from 'react';
import {Box, Card, Container, Flex} from '@mantine/core';
import {IKbMainLayoutContentProps} from './models/kb-main-layout.interface';
import KbSubSideNavigationLinks from './kb-sub-side-navigation-links/kb-sub-side-navigation-links';
import KbMainSideNavigationLinks from './kb-main-side-navigation-links/kb-main-side-navigation-links';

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
							<KbMainSideNavigationLinks
								isNavbarOpened={false}
								navList={navList}
								subItems={subItems}
							/>
						</Box>
					)}
					<Card visibleFrom="md" p="0" w="100%" maw={276}>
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
