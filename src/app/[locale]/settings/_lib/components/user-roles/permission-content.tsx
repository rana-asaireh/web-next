'use client';

import React from 'react';
import {Box, Checkbox, Divider, Flex, Stack} from '@mantine/core';
import {KbCheckbox} from '@bloovo/web-core/inputs';
import {IPermissionContentProps} from '@settings/_lib/models/permissions.interface';
import {usePermissionContent} from '@settings/_lib/hooks/user-roles/use-permission-content';
import classes from './roles.module.css';

export const PermissionContent = ({
	permissions,
	activeTab,
	getGroupedPermissions,
	field,
	handleCheckboxChange,
	t
}: IPermissionContentProps): React.ReactElement => {
	const {getGroupsForCategory} = usePermissionContent({
		getGroupedPermissions,
		selectedPermissions: field.value || [],
		onChangeSelected: field.onChange
	});

	return (
		<Box mt="lg">
			{permissions.map(({key}) => (
				<Box
					key={key}
					className={
						activeTab === key
							? classes.permissionTabContentActive
							: classes.permissionTabContent
					}
				>
					<Stack gap="md">
						{getGroupsForCategory(key).map((group) => (
							<Box key={group.groupName}>
								<Flex
									bg="primary.0"
									p="md"
									bdrs="md"
									mb="md"
									h="49.5"
									align="center"
									justify="space-between"
								>
									<Checkbox
										label={t(group.groupName)}
										checked={group.isAllSelected}
										onChange={group.onToggleGroup}
									/>
								</Flex>
								<KbCheckbox
									schema={{
										type: 'checkbox',
										name: group.groupName,
										options: group.perms.map(
											({_id, name}) => ({
												id: _id,
												value: _id,
												label: t(name || '')
											})
										),
										checkboxSpan: {
											base: 12,
											sm: 6,
											md: 4
										}
									}}
									value={field.value}
									onChange={handleCheckboxChange}
								/>
								<Divider my="md" color="misc.2" />
							</Box>
						))}
					</Stack>
				</Box>
			))}
		</Box>
	);
};
