import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import AdminUserBasicInfo from '../../admin-user-basic-info/admin-user-basic-info';
import {useTranslations} from 'next-intl';
import {Flex} from '@mantine/core';
import {KbListSecondaryCardActions} from '@/app/[locale]/(core-adapter)/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbListCardItem} from '@bloovo/web-core/ui';

const GrantedUsersCard = ({user}: {user: IAdminUserData}): React.ReactNode => {
	const t = useTranslations('users');
	const tCore = useTranslations('core');

	const item: IKbListCardItem = {
		...user,
		name: user.full_name || user.email,
		translations: {},
		canEdit: true,
		canDeleted: false,
		canRestore: false,
		type: 'User'
	};

	const handleEdit = ({item: _item}: {item: IKbListCardItem}): void => {
		// TODO: Implement edit handler to open delegation edit modal
	};

	const handleDelete = async ({
		actionType: _actionType,
		item: _item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}): Promise<void> => {
		// This handler is required by the interface but won't be called since canDeleted is false
	};

	return (
		<KbListPrimaryCard key={user._id}>
			<Flex justify="space-between">
				<AdminUserBasicInfo user={user} t={t} />
				<KbListSecondaryCardActions
					item={item}
					requiredPermissions={{
						add: [],
						edit: [USER_PERMISSIONS.ADMINS_UPDATE],
						deleteRestore: []
					}}
					allowedUserTypes={[]}
					t={tCore}
					onClickEditButton={handleEdit}
					onClickDeleteButton={handleDelete}
					itemTitle={user.full_name}
				/>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default GrantedUsersCard;
