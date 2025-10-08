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
		{permissions.map(({key, permissions, icon, label}) => {
			const isActive = activeTab === key;
			const categoryPermissionIds = permissions.map(
				(permission) => permission._id
			);
			const isAnyPermissionSelected = categoryPermissionIds.some((id) =>
				field?.value?.includes(id)
			);
			const borderColor =
				isActive || isAnyPermissionSelected ? 'primary.6' : 'misc.2';

			const containerBackground = isActive ? 'primary.0' : '#fff';
			const iconBackground = isActive ? '#fff' : 'primary.0';

			return (
				<GridCol key={key} span={{base: 12, sm: 6, md: 4, lg: 3}}>
					<Flex
						onClick={() => setActiveTab(key)}
						className={classes.permissionCategoryGrid}
						bg={containerBackground}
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
						<Center bg={iconBackground} w="40" h="40" bdrs="md">
							<PermissionIcon icon={icon} />
						</Center>
						<Text fz="sm" fw={700}>
							{t(label)}
						</Text>
					</Flex>
				</GridCol>
			);
		})}
	</Grid>
);
