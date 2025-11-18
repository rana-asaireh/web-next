import React, {ReactNode} from 'react';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {useTranslations} from 'next-intl';
import {useUsersListCardActions} from '@users/_lib/hooks/users-list/use-users-list-card-actions';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';

const UsersListCardActions = ({
	user
}: {
	user: IAdminUserData & {deleted?: boolean};
}): ReactNode => {
	const t = useTranslations('users_list');
	const {requiredPermissions, handleUserListAction} = useUsersListCardActions(
		{user}
	);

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
			actionsModalSchema={{
				closeLabel: t('close'),
				submitLabel: t('submit'),
				type: 'danger'
			}}
		/>
	);
};

export default UsersListCardActions;
