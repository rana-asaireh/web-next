'use client';

import {ReactNode} from 'react';

import {Flex} from '@mantine/core';

import {KbListSecondaryCardActions} from '@bloovo/web-core/ui';

import {IUserRolesCardActionsProps} from '@settings/_lib/models/user-roles.interface';
import {useUserRolesCardActions} from '@settings/_lib/hooks/user-roles/use-user-roles-actions';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';

const UserRolesCardActions = ({
	role,
	deleted,
	fixed,
	onClickEdit,
	isPending
}: IUserRolesCardActionsProps): ReactNode => {
	const {
		t,
		requiredPermissions,
		hasPermission,
		isAllowedUserTypeToPerformAction,
		handleRoleAction,
		getModalTranslations
	} = useUserRolesCardActions({role});

	if (fixed) return null;

	return (
		<Flex justify="center" mt="md">
			<KbListSecondaryCardActions
				requiredPermissions={requiredPermissions}
				item={{
					...role,
					canDeleted: !deleted && !fixed,
					canRestore: deleted && !fixed,
					type: 'Role'
				}}
				allowedUserTypes={[]}
				t={getModalTranslations as ITranslateFunction}
				onClickDeleteButton={({actionType, item: _item}) =>
					handleRoleAction({actionType})
				}
				onClickEditButton={({item: _item}) => onClickEdit(role)}
				isRouteTransitionPending={isPending}
				hasPermission={hasPermission}
				isAllowedUserTypeToPerformAction={
					isAllowedUserTypeToPerformAction
				}
				actionsModalSchema={{
					footer: (props) => (
						<KbModalFooter
							{...props}
							modalSchema={{
								...props.modalSchema,
								submitLabel: t('submit'),
								type: 'danger'
							}}
						/>
					),
					size: 'md'
				}}
			/>
		</Flex>
	);
};

export default UserRolesCardActions;
