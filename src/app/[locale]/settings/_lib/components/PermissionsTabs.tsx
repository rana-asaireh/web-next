'use client';

import React, {useState} from 'react';
import {Box, Checkbox, Grid, Paper, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ControllerRenderProps} from 'react-hook-form';
import {
	IPermission,
	IPermissionCategory
} from '@settings/_lib/models/permissions.interface';
import {PermissionCategoryGrid} from './PermissionCategoryGrid';

interface IPermissionsTabsProps {
	field: ControllerRenderProps<Record<string, string[]>, 'permissions'>;
	permissions: IPermissionCategory[];
	groupedPermissions: Record<string, Record<string, IPermission[]>>;
}

export const PermissionsTabs = ({
	field,
	permissions,
	groupedPermissions
}: IPermissionsTabsProps): React.ReactElement => {
	const t = useTranslations('user_roles_settings');
	const [activeTab, setActiveTab] = useState(
		permissions.length > 0 ? permissions[0].key : ''
	);

	return (
		<Checkbox.Group {...field}>
			<PermissionCategoryGrid
				permissions={permissions}
				activeTab={activeTab}
				setActiveTab={setActiveTab}
				t={t}
			/>

			<Box mt="lg">
				{permissions.map((category) => (
					<Box
						key={category.key}
						style={{
							display:
								activeTab === category.key ? 'block' : 'none'
						}}
					>
						<Stack gap="md">
							{Object.entries(
								groupedPermissions[category.key] || {}
							).map(([groupName, perms]) => (
								<Paper withBorder p="md" key={groupName}>
									<Box mb="sm">
										<Text fw={500}>{t(groupName)}</Text>
									</Box>
									<Grid>
										{perms.map((permission) => (
											<Grid.Col
												span={{base: 12, sm: 6, md: 4}}
												key={permission._id}
											>
												<Checkbox
													value={permission._id}
													label={t(permission.name)}
												/>
											</Grid.Col>
										))}
									</Grid>
								</Paper>
							))}
						</Stack>
					</Box>
				))}
			</Box>
		</Checkbox.Group>
	);
};
