'use client';

import {ROLES_PERMISSIONS} from '@settings/_lib/permissions/roles.permissions';
import {KbProtected} from '@/app/[locale]/(core-adapter)/_lib/components/kb-protected/kb-protected';
import {Box, Flex} from '@mantine/core';
import {ReactNode} from 'react';
import {IconPencil, IconRestore, IconTrash} from '@tabler/icons-react';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {IUserRolesCardActionsProps} from '@settings/_lib/models/user-roles.interface';

const UserRolesCardActions = ({
	role,
	deleted,
	fixed,
	onClickEdit,
	onClickDelete,
	onClickRestore
}: IUserRolesCardActionsProps): ReactNode => {
	if (fixed) return null;

	return (
		<Flex justify="center" mt="sm">
			{!deleted && (
				<KbProtected {...ROLES_PERMISSIONS.isViewUserRolesUpdatePage()}>
					<Box mx="xs">
						<KbCardActionButton
							onClick={() => onClickEdit(role)}
							icon={IconPencil}
							color="misc"
						/>
					</Box>
				</KbProtected>
			)}
			{!deleted && (
				<KbProtected {...ROLES_PERMISSIONS.isViewUserRolesDeletePage()}>
					<Box mx="xs">
						<KbCardActionButton
							onClick={() => onClickDelete(role)}
							icon={IconTrash}
							color="danger"
						/>
					</Box>
				</KbProtected>
			)}
			{deleted && (
				<KbProtected
					{...ROLES_PERMISSIONS.isViewUserRolesRestorePage()}
				>
					<Box mx="xs">
						<KbCardActionButton
							onClick={() => onClickRestore(role)}
							icon={IconRestore}
							color="misc"
						/>
					</Box>
				</KbProtected>
			)}
		</Flex>
	);
};

export default UserRolesCardActions;
