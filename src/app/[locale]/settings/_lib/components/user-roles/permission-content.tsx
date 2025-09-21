'use client';

import React from 'react';
import {Box, Checkbox, Divider, Flex, Stack} from '@mantine/core';
import {IPermissionContentProps} from '@settings/_lib/models/permissions.interface';
import {KbCheckbox} from '@bloovo/web-core/inputs';

export const PermissionContent = ({
	permissions,
	activeTab,
	groupedPermissions,
	field,
	handleCheckboxChange,
	t
}: IPermissionContentProps): React.ReactElement => (
	<Box mt="lg">
		{permissions.map((category) => (
			<Box
				key={category.key}
				style={{
					display: activeTab === category.key ? 'block' : 'none'
				}}
			>
				<Stack gap="md">
					{Object.entries(groupedPermissions[category.key] || {}).map(
						([groupName, perms]) => {
							const groupPermissionIds = perms.map((p) => p._id);
							const selectedPermissions = field.value || [];

							const isAllSelected = groupPermissionIds.every(
								(id) => selectedPermissions.includes(id)
							);

							const handleGroupToggle = () => {
								const currentSelected = new Set(
									selectedPermissions
								);

								if (isAllSelected) {
									groupPermissionIds.forEach((id) =>
										currentSelected.delete(id)
									);
								} else {
									groupPermissionIds.forEach((id) =>
										currentSelected.add(id)
									);
								}
								field.onChange(Array.from(currentSelected));
							};

							return (
								<Box key={groupName}>
									<Flex
										bg="primary.0"
										p="md"
										bdrs="md"
										mb="md"
										h="49.5"
										align="center"
										justify="space-between"
									>
										{/* <Text fw={700}>{t(groupName)}</Text> */}
										<Checkbox
											label={t(groupName)}
											checked={isAllSelected}
											onChange={handleGroupToggle}
										/>
									</Flex>
									<KbCheckbox
										schema={{
											type: 'checkbox',
											name: groupName,
											options: perms.map((p) => ({
												id: p._id,
												value: p._id,
												label: t(p.name || '')
											})),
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
							);
						}
					)}
				</Stack>
			</Box>
		))}
	</Box>
);
