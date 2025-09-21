'use client';

import React from 'react';
import {Box, Center, Flex, Grid, Text} from '@mantine/core';
import {IPermissionCategory} from '@settings/_lib/models/permissions.interface';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {PermissionIcon} from './permission-icon';

interface IPermissionCategoryGridProps {
	permissions: IPermissionCategory[];
	activeTab: string;
	setActiveTab: (key: string) => void;
	t: (key: string) => string;
}

export const PermissionCategoryGrid = ({
	permissions,
	activeTab,
	setActiveTab,
	t
}: IPermissionCategoryGridProps): React.ReactElement => (
	<Grid>
		{permissions.map((category) => {
			const isActive = activeTab === category.key;

			return (
				<Grid.Col
					key={category.key}
					span={{base: 12, sm: 6, md: 4, lg: 3}}
				>
					<Box
						onClick={() => setActiveTab(category.key)}
						style={{cursor: 'pointer'}}
					>
						<KbListPrimaryCard
							schema={{
								withBorder: true,
								radius: 'md',
								p: 'md',
								bg: isActive ? 'primary.1' : 'white',
								h: 90
							}}
						>
							<Flex
								justify="flex-start"
								align="center"
								gap="md"
								h="100%"
							>
								<Center
									bg={isActive ? 'white' : 'primary.1'}
									w="40"
									h="40"
									bdrs="md"
								>
									<PermissionIcon icon={category.icon} />
								</Center>
								<Text
									fz="sm"
									fw={700}
									style={{whiteSpace: 'normal'}}
								>
									{t(category.label)}
								</Text>
							</Flex>
						</KbListPrimaryCard>
					</Box>
				</Grid.Col>
			);
		})}
	</Grid>
);
