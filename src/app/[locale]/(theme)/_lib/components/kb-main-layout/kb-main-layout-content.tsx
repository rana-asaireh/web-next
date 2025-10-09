'use client';

import React from 'react';
import {Box, Card, Container, Flex} from '@mantine/core';
import KbSubSideNavigationLinks from './kb-sub-side-navigation-links/kb-sub-side-navigation-links';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import {useContentHeight} from '../dropdown-status-search/hooks/use-content-height';

const KbMainLayoutContent: React.FC<IKbMainLayoutProps> = ({
	children,
	subItems
}) => {
	const {contentRef, contentHeight} = useContentHeight({children});

	return (
		<Container fluid m="0" p="md">
			{subItems?.length ? (
				<Flex align="stretch" gap="md">
					<Card
						visibleFrom="md"
						p="0"
						miw={276}
						maw={276}
						style={{
							height:
								contentHeight === 'auto'
									? 'auto'
									: `${contentHeight + 100}px`,
							overflow: 'hidden'
						}}
					>
						<KbSubSideNavigationLinks navList={subItems} />
					</Card>
					<Box ref={contentRef} w="100%">
						{children}
					</Box>
				</Flex>
			) : (
				children
			)}
		</Container>
	);
};

export default KbMainLayoutContent;
