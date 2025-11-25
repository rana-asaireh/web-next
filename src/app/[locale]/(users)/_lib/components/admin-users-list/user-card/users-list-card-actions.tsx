import React, {ReactNode} from 'react';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {useTranslations} from 'next-intl';
import {useAdminUsersListCardActions} from '@users/_lib/hooks/users-list/use-admin-users-list-card-actions';
import SubmitAdminUserModal from '@/app/[locale]/(users)/_lib/components/admin-users-list/submit-admin-user-modal/submit-admin-user-modal';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';

const UsersListCardActions = ({
	user
}: {
	user: IAdminUserData & {deleted?: boolean};
}): ReactNode => {
	const t = useTranslations('users_list');
	const {
		requiredPermissions,
		handleUserListAction,
		isEditModalOpen,
		closeEditModal,
		handleClickDeleteOrRestore
	} = useAdminUsersListCardActions({user});

	return (
		<>
			<KbListSecondaryCardActions
				requiredPermissions={requiredPermissions}
				item={{
					...user,
					canDeleted: !user?.deleted,
					canRestore: user?.deleted
				}}
				itemTitle={user.full_name}
				t={t}
				onClickDeleteButton={({actionType}) =>
					handleClickDeleteOrRestore({actionType})
				}
				onClickEditButton={() =>
					handleUserListAction({actionType: 'edit'})
				}
			/>
			{isEditModalOpen && (
				<SubmitAdminUserModal
					opened={isEditModalOpen}
					onClose={closeEditModal}
					userId={user._id}
				/>
			)}
		</>
	);
};

export default UsersListCardActions;
