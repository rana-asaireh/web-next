'use client';

import React from 'react';
import {Box, Checkbox, Divider, Flex, Stack} from '@mantine/core';
import {KbCheckbox} from '@bloovo/web-core/inputs';
import {IPermissionContentProps} from '@settings/_lib/models/permissions.interface';
import {usePermissionContent} from '@settings/_lib/hooks/user-roles/use-permission-content';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbTruncatedText} from '@bloovo/web-core/ui';

export const PermissionContent = ({
	permissions,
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
				<Box key={key}>
					<Stack gap="md">
						{getGroupsForCategory(key).map((group) => (
							<Box key={group.groupName}>
								<Flex
									bg="primary.1"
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
										c={LAYOUT_COLORS.HEADING}
										fw={600}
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
												label: (
													<Box
														w={{
															base: 300,
															sm: 300,
															md: 160,
															lg: 205
														}}
													>
														<KbTruncatedText
															tooltipText={t(
																name || ''
															)}
														>
															{t(name || '')}
														</KbTruncatedText>
													</Box>
												)
											})
										),
										checkboxSpan: {
											base: 12,
											sm: 6,
											md: 4,
											lg: 3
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
