'use client';

import {ROLES_PERMISSIONS} from '@settings/_lib/permissions/roles.permissions';
import {KbProtected} from '@bloovo/web-core/ui';
import {Box, Flex, useMantineTheme} from '@mantine/core';
import {ReactNode} from 'react';
import {IconPencil, IconRestore, IconTrash} from '@tabler/icons-react';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {IUserRolesCardActionsProps} from '@settings/_lib/models/user-roles.interface';
import useLoggedInUserPermissions from '@/app/[locale]/(users)/_lib/hooks/use-logged-in-user-permissions';

const UserRolesCardActions = ({
	role,
	deleted,
	fixed,
	onClickEdit,
	onClickDelete,
	onClickRestore
}: IUserRolesCardActionsProps): ReactNode => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const theme = useMantineTheme();
	if (fixed) return null;

	return (
		<Flex justify="center">
			{!deleted && (
				<KbProtected
					requiredPermissions={ROLES_PERMISSIONS.ROLES_UPDATE()}
					hasPermission={hasPermission}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
					}
				>
					<Box mx="xs">
						<KbCardActionButton
							onClick={() => onClickEdit(role)}
							icon={IconPencil}
							color={theme.colors.misc[6]}
						/>
					</Box>
				</KbProtected>
			)}
			{!deleted && (
				<KbProtected
					requiredPermissions={ROLES_PERMISSIONS.ROLES_DELETE()}
					hasPermission={hasPermission}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
					}
				>
					<Box mx="xs">
						<KbCardActionButton
							onClick={() => onClickDelete(role)}
							icon={IconTrash}
							color={theme.colors.danger[6]}
						/>
					</Box>
				</KbProtected>
			)}
			{deleted && (
				<KbProtected
					requiredPermissions={ROLES_PERMISSIONS.ROLES_CREATE()}
					hasPermission={hasPermission}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
					}
				>
					<Box mx="xs">
						<KbCardActionButton
							onClick={() => onClickRestore(role)}
							icon={IconRestore}
							color={theme.colors.misc[6]}
						/>
					</Box>
				</KbProtected>
			)}
		</Flex>
	);
};

export default UserRolesCardActions;
