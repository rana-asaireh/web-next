'use client';

import React from 'react';
import {Box, Divider, Flex, Stack} from '@mantine/core';
import {KbCheckbox} from '@bloovo/web-core/inputs';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {usePermissionContent} from '@settings/_lib/hooks/user-roles/use-permission-content';
import {IPermissionContentProps} from '@settings/_lib/models/permissions.interface';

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
									<KbCheckbox
										schema={{
											type: 'checkbox',
											name: `${group.groupName}-select-all`,
											options: [
												{
													id: `${group.groupName}-all`,
													value: `${group.groupName}-all`,
													label: (
														<Box tt="capitalize">
															<KbTruncatedText
																tooltipText={t(
																	group.groupName ||
																		''
																)}
																tooltipSchema={{
																	style: {
																		textTransform:
																			'capitalize'
																	}
																}}
																textSchema={{
																	fw: 600
																}}
															>
																{t(
																	group.groupName ||
																		''
																)}
															</KbTruncatedText>
														</Box>
													)
												}
											],
											size: 'xs'
										}}
										value={
											group.isAllSelected
												? [`${group.groupName}-all`]
												: []
										}
										onChange={() => group.onToggleGroup()}
									/>
								</Flex>
								<Box px="md">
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
															tt="capitalize"
														>
															<KbTruncatedText
																tooltipText={t(
																	name || ''
																)}
																tooltipSchema={{
																	style: {
																		textTransform:
																			'capitalize'
																	}
																}}
																textSchema={{
																	fz: 'sm'
																}}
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
											},
											size: 'xs'
										}}
										value={field.value}
										onChange={handleCheckboxChange}
									/>
								</Box>
								<Divider my="md" color="misc.2" />
							</Box>
						))}
					</Stack>
				</Box>
			))}
		</Box>
	);
};
