import React, {ReactNode} from 'react';
import {IUser} from '@users/_lib/models/users-list.interface';
import {KbListSecondaryCardActions} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import {useUsersListCardActions} from '@users/_lib/hooks/users-list/use-users-list-card-actions';
import useLoggedInUserPermissions from '../../../hooks/use-logged-in-user-permissions';

const UsersListCardActions = ({user}: {user: IUser}): ReactNode => {
	const t = useTranslations('users_list');
	const {requiredPermissions, handleUserListAction} = useUsersListCardActions(
		{user}
	);

	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<KbListSecondaryCardActions
			requiredPermissions={requiredPermissions}
			allowedUserTypes={[]}
			item={{
				...user,
				canDeleted: !user?.deleted,
				canRestore: user?.deleted
			}}
			itemTitle={user.full_name}
			t={t}
			onClickDeleteButton={({actionType, item: _item}) =>
				handleUserListAction({actionType})
			}
			onClickEditButton={({item: _item}) =>
				handleUserListAction({actionType: 'edit'})
			}
			hasPermission={hasPermission}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
			actionsModalSchema={{
				footer: (props) => (
					<KbModalFooter
						{...props}
						modalSchema={{
							...props.modalSchema,
							submitLabel: t('submit'),
							closeLabel: t('close'),
							type: 'danger'
						}}
					/>
				),
				size: 'md'
			}}
		/>
	);
};

export default UsersListCardActions;
