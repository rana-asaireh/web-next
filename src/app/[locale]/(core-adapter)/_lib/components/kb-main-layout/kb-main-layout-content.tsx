'use client';

import React from 'react';
import {Card, Container, Grid, GridCol, ScrollArea} from '@mantine/core';
import KbMainNavigationLinks from './kb-main-navigation-links';
import {IKbMainLayoutContentProps} from './models/kb-main-layout.interface';

const KbMainLayoutContent: React.FC<IKbMainLayoutContentProps> = ({
	children,
	navList,
	isMoreThanXXLScreen
}) => {
	return (
		<Container fluid m="0" p="lg">
			{!isMoreThanXXLScreen ? (
				children
			) : (
				// Display the navigation links as a side section inside the container for screens larger than XXL
				<Grid gutter="lg">
					<GridCol span={2.5}>
						<Card bg="white" p="md" h="100%">
							<ScrollArea scrollbarSize={5}>
								<KbMainNavigationLinks navList={navList} />
							</ScrollArea>
						</Card>
					</GridCol>
					<GridCol span={9.5}>{children}</GridCol>
				</Grid>
			)}
		</Container>
	);
};

export default KbMainLayoutContent;
