'use client';

import React from 'react';
import {Center, Flex, Grid, GridCol, Text} from '@mantine/core';
import {IPermissionCategoryGridProps} from '@settings/_lib/models/permissions.interface';
import {PermissionIcon} from './permission-icon';
import classes from './roles.module.css';

export const PermissionCategoryGrid = ({
	permissions,
	activeTab,
	setActiveTab,
	t,
	field
}: IPermissionCategoryGridProps): React.ReactElement => (
	<Grid>
		{permissions.map((category) => {
			const isActive = activeTab === category.key;
			const categoryPermissionIds = category.permissions.map(
				(p) => p._id
			);
			const isAnySelected = categoryPermissionIds.some((id) =>
				field?.value?.includes(id)
			);
			const borderColor =
				isActive || isAnySelected ? 'primary.6' : 'misc.2';

			return (
				<GridCol
					key={category.key}
					span={{base: 12, sm: 6, md: 4, lg: 3}}
				>
					<Flex
						onClick={() => setActiveTab(category.key)}
						className={classes.permissionCategoryGrid}
						bg={isActive ? 'primary.0' : 'white'}
						bdrs="md"
						bd={`1px solid var(--mantine-color-${borderColor.replace(
							'.',
							'-'
						)})`}
						p="md"
						h={90}
						justify="flex-start"
						align="center"
						gap="md"
					>
						<Center
							bg={isActive ? 'white' : 'primary.0'}
							w="40"
							h="40"
							bdrs="md"
						>
							<PermissionIcon icon={category.icon} />
						</Center>
						<Text fz="sm" fw={700} style={{whiteSpace: 'normal'}}>
							{t(category.label)}
						</Text>
					</Flex>
				</GridCol>
			);
		})}
	</Grid>
);
