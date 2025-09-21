'use client';

import React from 'react';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {ControllerRenderProps} from 'react-hook-form';
import {
	IPermission,
	IPermissionCategory
} from '@settings/_lib/models/permissions.interface';
import {KbCheckbox} from '@bloovo/web-core/inputs';

interface IPermissionContentProps {
	permissions: IPermissionCategory[];
	activeTab: string;
	groupedPermissions: Record<string, Record<string, IPermission[]>>;
	field: ControllerRenderProps<Record<string, string[]>, 'permissions'>;
	handleCheckboxChange: (
		val: React.SetStateAction<{value: string[]}>
	) => void;
	t: (key: string) => string;
}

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
						([groupName, perms]) => (
							<Box key={groupName}>
								<Flex
									bg="primary.1"
									p="md"
									bdrs="md"
									mb="md"
									h="49.5"
									align="center"
								>
									<Text fw={700}>{t(groupName)}</Text>
								</Flex>
								<KbCheckbox
									schema={{
										type: 'checkbox',
										name: groupName,
										options: perms.map((p) => ({
											id: p._id,
											value: p._id,
											label: t(p.name)
										})),
										checkboxSpan: {base: 12, sm: 6, md: 4}
									}}
									value={field.value}
									onChange={handleCheckboxChange}
								/>
							</Box>
						)
					)}
				</Stack>
			</Box>
		))}
	</Box>
);
