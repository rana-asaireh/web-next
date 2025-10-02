'use client';

import {ReactNode, useCallback} from 'react';
import {TranslationValues} from 'next-intl';

import {Flex} from '@mantine/core';

import {KbListSecondaryCardActions} from '@bloovo/web-core/ui';

import {createUserRolesCardModalFooterAdapter} from './user-roles-card-modal-footer-adapter';

import {IUserRolesCardActionsProps} from '@settings/_lib/models/user-roles.interface';
import {useUserRolesCardActions} from '@settings/_lib/hooks/user-roles/use-user-roles-card-actions';

const UserRolesCardActions = ({
	role,
	deleted,
	fixed,
	onClickEdit
}: IUserRolesCardActionsProps): ReactNode => {
	const {
		t,
		requiredPermissions,
		hasPermission,
		isAllowedUserTypeToPerformAction,
		handleClickDeleteOrRestore
	} = useUserRolesCardActions({role});

	const tOverride = useCallback(
		(key: string, values?: TranslationValues) => {
			if (key === 'delete_content') {
				return t('delete_content', {roleName: role.name});
			}
			if (key === 'restore_content') {
				return t('restore_content', {roleName: role.name});
			}

			return t(key as never, values);
		},
		[t, role.name]
	);

	const ModalFooterAdapter = createUserRolesCardModalFooterAdapter(
		requiredPermissions.deleteRestore
	);

	if (fixed) return null;

	return (
		<Flex justify="center">
			<KbListSecondaryCardActions
				requiredPermissions={requiredPermissions}
				item={{
					...role,
					canDeleted: !deleted && !fixed,
					canRestore: deleted && !fixed,
					type: 'Role'
				}}
				allowedUserTypes={[]}
				t={tOverride as unknown as typeof t}
				onClickDeleteButton={({actionType, item: _item}) =>
					handleClickDeleteOrRestore({actionType})
				}
				onClickEditButton={({item: _item}) => onClickEdit(role)}
				hasPermission={hasPermission}
				isAllowedUserTypeToPerformAction={
					isAllowedUserTypeToPerformAction
				}
				actionsModalSchema={{
					footer: ModalFooterAdapter
				}}
			/>
		</Flex>
	);
};

export default UserRolesCardActions;
