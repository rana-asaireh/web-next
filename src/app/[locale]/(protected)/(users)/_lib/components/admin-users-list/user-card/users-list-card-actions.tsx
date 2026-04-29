import React, {ReactNode} from 'react';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {useTranslations} from 'next-intl';
import {useAdminUsersListCardActions} from '@users/_lib/hooks/admin-users-list/use-admin-users-list-card-actions';
import SubmitAdminUserModal from '@users/_lib/components/admin-users-list/submit-admin-user-modal/submit-admin-user-modal';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {IKbListCardItem} from '@bloovo/web-core/ui';

const UsersListCardActions = ({user}: {user: IAdminUserData & {deleted?: boolean}}): ReactNode => {
	const t = useTranslations('users_list');
	const {userLightData} = useCurrentUserContext();
	const {requiredPermissions, handleUserListAction, isEditModalOpen, closeEditModal, handleClickDeleteOrRestore} =
		useAdminUsersListCardActions({user});

	return (
		<>
			<KbListSecondaryCardActions
				requiredPermissions={requiredPermissions}
				item={
					{
						...user,
						canDeleted: !user?.deleted && userLightData?.email !== user.email,
						canRestore: user?.deleted
					} as unknown as IKbListCardItem
				}
				itemTitle={user.full_name}
				t={t}
				onClickDeleteButton={({actionType}) => handleClickDeleteOrRestore({actionType})}
				onClickEditButton={() => handleUserListAction({actionType: 'edit'})}
			/>
			{isEditModalOpen && (
				<SubmitAdminUserModal opened={isEditModalOpen} onClose={closeEditModal} userId={user._id} />
			)}
		</>
	);
};

export default UsersListCardActions;
